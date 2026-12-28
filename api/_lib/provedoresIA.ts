export type ProvedorIA = 'gemini' | 'groq' | 'openai' | 'anthropic' | 'openrouter';

export const PROVEDORES_VALIDOS: readonly ProvedorIA[] = [
  'gemini',
  'groq',
  'openai',
  'anthropic',
  'openrouter',
] as const;

export const NOME_PROVEDOR: Record<ProvedorIA, string> = {
  gemini: 'Google Gemini',
  groq: 'Groq',
  openai: 'OpenAI (ChatGPT)',
  anthropic: 'Anthropic (Claude)',
  openrouter: 'OpenRouter',
};

export function ehProvedorValido(valor: unknown): valor is ProvedorIA {
  return typeof valor === 'string' && (PROVEDORES_VALIDOS as readonly string[]).includes(valor);
}

const TIMEOUT_VALIDACAO_MS = 8000;
const MODELOS_GEMINI = [
  'gemini-3.0-flash',
  'gemini-3-flash-preview',
  'gemini-2.5-flash-lite',
  'gemini-2.5-flash',
];
const MODELOS_GROQ = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];
const MODELOS_OPENAI = ['gpt-4o-mini', 'gpt-4.1-mini'];
const MODELOS_ANTHROPIC = ['claude-3-5-haiku-latest', 'claude-3-haiku-20240307'];
const MODELOS_OPENROUTER = ['openrouter/auto', 'openai/gpt-4o-mini', 'google/gemini-2.5-flash'];

export type ResultadoValidacaoChave =
  | { ok: true }
  | { ok: false; status: 400 | 502; codigo: string; erro: string };

export type ResultadoChamadaIA =
  | { ok: true; textoBruto: string }
  | { ok: false; status: number; codigo: string; erro: string };

/**
 * Testa ao vivo se a chave informada é aceita pelo provedor escolhido.
 */
export async function validarChaveNoProvedor(
  provider: ProvedorIA,
  apiKey: string
): Promise<ResultadoValidacaoChave> {
  const nome = NOME_PROVEDOR[provider];

  try {
    let url = '';
    let headers: Record<string, string> = {};

    switch (provider) {
      case 'gemini':
        url = 'https://generativelanguage.googleapis.com/v1beta/models';
        headers = { 'x-goog-api-key': apiKey };
        break;
      case 'groq':
        url = 'https://api.groq.com/openai/v1/models';
        headers = { Authorization: `Bearer ${apiKey}` };
        break;
      case 'openai':
        url = 'https://api.openai.com/v1/models';
        headers = { Authorization: `Bearer ${apiKey}` };
        break;
      case 'anthropic':
        url = 'https://api.anthropic.com/v1/models';
        headers = {
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        };
        break;
      case 'openrouter':
        url = 'https://openrouter.ai/api/v1/key';
        headers = { Authorization: `Bearer ${apiKey}` };
        break;
    }

    const resposta = await fetch(url, {
      method: 'GET',
      headers,
      signal: AbortSignal.timeout(TIMEOUT_VALIDACAO_MS),
    });

    if (resposta.ok) {
      return { ok: true };
    }

    if (resposta.status === 400 || resposta.status === 401 || resposta.status === 403) {
      return {
        ok: false,
        status: 400,
        codigo: 'CHAVE_INVALIDA',
        erro: `Chave da API (${nome}) inválida ou sem permissão. Verifique no console do provedor.`,
      };
    }

    return {
      ok: false,
      status: 502,
      codigo: 'ERRO_VALIDACAO_EXTERNA',
      erro: `Não foi possível validar a chave junto ao provedor ${nome} agora. Tente novamente.`,
    };
  } catch {
    return {
      ok: false,
      status: 502,
      codigo: 'ERRO_VALIDACAO_EXTERNA',
      erro: `Não foi possível validar a chave junto ao provedor ${nome} agora. Tente novamente.`,
    };
  }
}

function indicaChaveGeminiInvalida(status: number, mensagemGoogle: string): boolean {
  if (status === 401 || status === 403) return true;
  if (status === 400) {
    const lower = mensagemGoogle.toLowerCase();
    return (
      lower.includes('api key not valid') ||
      lower.includes('api_key_invalid') ||
      lower.includes('invalid api key') ||
      lower.includes('api key expired')
    );
  }
  return false;
}

async function descobrirModeloFlashDisponivel(apiKey: string): Promise<string | null> {
  try {
    const resp = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
      headers: { 'x-goog-api-key': apiKey },
    });
    if (!resp.ok) return null;
    const data = (await resp.json()) as {
      models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
    };
    const candidatos = (data.models ?? [])
      .filter((m) => m.supportedGenerationMethods?.includes('generateContent') && m.name)
      .map((m) => m.name!.replace(/^models\//, ''));
    return (
      candidatos.find((n) => n.includes('flash') && !n.includes('image') && !n.includes('audio')) ??
      candidatos[0] ??
      null
    );
  } catch {
    return null;
  }
}

async function chamarGemini(
  apiKey: string,
  systemPrompt: string,
  userPrompt: string
): Promise<ResultadoChamadaIA> {
  const promptCompleto = `${systemPrompt}\n\n${userPrompt}`;
  const filaModelos = [...MODELOS_GEMINI];
  let descobriuDinamico = false;
  let ultimoStatus = 502;
  let ultimoMotivo = 'O serviço do Google Gemini retornou um erro ao analisar sua anotação.';

  for (let idx = 0; idx < filaModelos.length; idx++) {
    const modelo = filaModelos[idx];
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`;

    const resposta = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: promptCompleto }] }],
        generationConfig: {
          temperature: 0.3,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (resposta.status === 429) {
      return {
        ok: false,
        status: 429,
        codigo: 'LIMITE_REQUISICOES',
        erro: 'Limite temporário de requisições do Google Gemini atingido. Aguarde alguns segundos e tente novamente.',
      };
    }

    if (!resposta.ok) {
      const erroJson = (await resposta.json().catch(() => null)) as {
        error?: { message?: string };
      } | null;
      const msgGoogle = erroJson?.error?.message ?? `HTTP ${resposta.status}`;
      ultimoStatus = resposta.status;

      if (indicaChaveGeminiInvalida(resposta.status, msgGoogle)) {
        return {
          ok: false,
          status: 401,
          codigo: 'CHAVE_IA_INVALIDA',
          erro: 'Sua chave do Google Gemini foi rejeitada ou revogada. Atualize-a em Perfil > Configurações.',
        };
      }

      ultimoMotivo = `Google Gemini (${modelo}) retornou HTTP ${resposta.status}.`;
      if (resposta.status === 404 || resposta.status === 503 || resposta.status === 500) {
        if (idx === filaModelos.length - 1 && !descobriuDinamico) {
          descobriuDinamico = true;
          const dinamico = await descobrirModeloFlashDisponivel(apiKey);
          if (dinamico && !filaModelos.includes(dinamico)) {
            filaModelos.push(dinamico);
          }
        }
        continue;
      }
      break;
    }

    const dados = (await resposta.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const textoBruto = dados.candidates?.[0]?.content?.parts?.[0]?.text;
    if (textoBruto) {
      return { ok: true, textoBruto };
    }
    ultimoMotivo = 'Resposta vazia recebida do Google Gemini.';
  }

  return {
    ok: false,
    status: ultimoStatus >= 400 && ultimoStatus < 600 ? ultimoStatus : 502,
    codigo: 'ERRO_PROVEDOR',
    erro: ultimoMotivo,
  };
}

async function chamarCompativelOpenAI(
  provider: 'groq' | 'openai' | 'openrouter',
  endpoint: string,
  modelos: readonly string[],
  apiKey: string,
  systemPrompt: string,
  userPrompt: string,
  headersExtras?: Record<string, string>
): Promise<ResultadoChamadaIA> {
  const nome = NOME_PROVEDOR[provider];
  let ultimoStatus = 502;
  let ultimoMotivo = `O provedor ${nome} retornou um erro ao analisar sua anotação.`;

  for (const modelo of modelos) {
    const resposta = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        ...(headersExtras ?? {}),
      },
      body: JSON.stringify({
        model: modelo,
        temperature: 0.3,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (resposta.status === 429) {
      return {
        ok: false,
        status: 429,
        codigo: 'LIMITE_REQUISICOES',
        erro: `Limite de requisições ou saldo do provedor ${nome} atingido. Verifique sua cota e tente novamente.`,
      };
    }

    if (resposta.status === 401 || resposta.status === 403) {
      return {
        ok: false,
        status: 401,
        codigo: 'CHAVE_IA_INVALIDA',
        erro: `Sua chave do provedor ${nome} foi rejeitada ou revogada. Atualize-a em Perfil > Configurações.`,
      };
    }

    if (!resposta.ok) {
      ultimoStatus = resposta.status;
      ultimoMotivo = `${nome} (${modelo}) retornou HTTP ${resposta.status}.`;
      if (resposta.status === 404 || resposta.status === 500 || resposta.status === 503) {
        continue;
      }
      break;
    }

    const dados = (await resposta.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const textoBruto = dados.choices?.[0]?.message?.content;
    if (textoBruto) {
      return { ok: true, textoBruto };
    }
    ultimoMotivo = `Resposta vazia recebida de ${nome}.`;
  }

  return {
    ok: false,
    status: ultimoStatus >= 400 && ultimoStatus < 600 ? ultimoStatus : 502,
    codigo: 'ERRO_PROVEDOR',
    erro: ultimoMotivo,
  };
}

async function chamarAnthropic(
  apiKey: string,
  systemPrompt: string,
  userPrompt: string
): Promise<ResultadoChamadaIA> {
  let ultimoStatus = 502;
  let ultimoMotivo = 'O provedor Anthropic (Claude) retornou um erro ao analisar sua anotação.';

  for (const modelo of MODELOS_ANTHROPIC) {
    const resposta = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: modelo,
        max_tokens: 1024,
        temperature: 0.3,
        system: systemPrompt,
        messages: [{ role: 'user', content: userPrompt }],
      }),
    });

    if (resposta.status === 429) {
      return {
        ok: false,
        status: 429,
        codigo: 'LIMITE_REQUISICOES',
        erro: 'Limite de requisições ou créditos da Anthropic (Claude) atingido. Tente novamente mais tarde.',
      };
    }

    if (resposta.status === 401 || resposta.status === 403) {
      return {
        ok: false,
        status: 401,
        codigo: 'CHAVE_IA_INVALIDA',
        erro: 'Sua chave da Anthropic (Claude) foi rejeitada ou revogada. Atualize-a em Perfil > Configurações.',
      };
    }

    if (!resposta.ok) {
      ultimoStatus = resposta.status;
      ultimoMotivo = `Anthropic (${modelo}) retornou HTTP ${resposta.status}.`;
      if (resposta.status === 404 || resposta.status === 500 || resposta.status === 503) {
        continue;
      }
      break;
    }

    const dados = (await resposta.json()) as {
      content?: Array<{ type?: string; text?: string }>;
    };
    const textoBruto = dados.content?.find((b) => b.type === 'text')?.text;
    if (textoBruto) {
      return { ok: true, textoBruto };
    }
    ultimoMotivo = 'Resposta vazia recebida da Anthropic (Claude).';
  }

  return {
    ok: false,
    status: ultimoStatus >= 400 && ultimoStatus < 600 ? ultimoStatus : 502,
    codigo: 'ERRO_PROVEDOR',
    erro: ultimoMotivo,
  };
}

/**
 * Executa a avaliação de anotação usando o provedor configurado pelo usuário.
 */
export async function chamarModeloAvaliacao(
  provider: ProvedorIA,
  apiKey: string,
  systemPrompt: string,
  userPrompt: string
): Promise<ResultadoChamadaIA> {
  switch (provider) {
    case 'gemini':
      return chamarGemini(apiKey, systemPrompt, userPrompt);
    case 'groq':
      return chamarCompativelOpenAI(
        'groq',
        'https://api.groq.com/openai/v1/chat/completions',
        MODELOS_GROQ,
        apiKey,
        systemPrompt,
        userPrompt
      );
    case 'openai':
      return chamarCompativelOpenAI(
        'openai',
        'https://api.openai.com/v1/chat/completions',
        MODELOS_OPENAI,
        apiKey,
        systemPrompt,
        userPrompt
      );
    case 'openrouter':
      return chamarCompativelOpenAI(
        'openrouter',
        'https://openrouter.ai/api/v1/chat/completions',
        MODELOS_OPENROUTER,
        apiKey,
        systemPrompt,
        userPrompt,
        {
          'HTTP-Referer': 'https://helios-study.vercel.app',
          'X-Title': 'Helios Plataforma de Estudos',
        }
      );
    case 'anthropic':
      return chamarAnthropic(apiKey, systemPrompt, userPrompt);
  }
}
