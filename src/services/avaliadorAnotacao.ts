import { supabase } from '../lib/supabase';
import type { ContentBlock } from '../types/course';
import type { FeedbackIAAnotacao } from '../types/auth';

/**
 * Extrai um resumo textual limpo dos blocos didáticos da seção para contextualizar a IA.
 */
export function extrairConteudoTextualSecao(resumoCurto: string, blocos: ContentBlock[]): string {
  const partes: string[] = [resumoCurto];

  for (const bloco of blocos) {
    switch (bloco.tipo) {
      case 'subtitulo':
        partes.push(`\n## ${bloco.texto}`);
        break;
      case 'paragrafo':
        partes.push(bloco.texto);
        break;
      case 'lista':
        if (bloco.titulo) partes.push(bloco.titulo);
        for (const item of bloco.itens) {
          partes.push(`- ${item.rotulo ? `${item.rotulo}: ` : ''}${item.texto}`);
        }
        break;
      case 'tabela':
        partes.push(bloco.cabecalhos.join(' | '));
        for (const linha of bloco.linhas) {
          partes.push(linha.join(' | '));
        }
        break;
      case 'codigo':
        partes.push(`${bloco.titulo ?? 'CLI'}:\n${bloco.codigo}`);
        break;
      case 'callout':
        partes.push(`[${bloco.titulo}] ${bloco.texto}`);
        break;
      case 'diagrama':
        partes.push(`[Diagrama: ${bloco.titulo}] ${bloco.legenda}`);
        break;
    }
  }

  return partes.join('\n').trim();
}

export interface ResultadoAvaliacaoIA {
  ok: boolean;
  feedback?: FeedbackIAAnotacao;
  erro?: string;
  codigo?: string;
}

/**
 * Chama a Vercel Serverless Function `/api/avaliar-anotacao` autenticada com a sessão do usuário.
 */
export async function solicitarAvaliacaoGemini(params: {
  tituloSecao: string;
  conteudoSecao: string;
  anotacaoUsuario: string;
}): Promise<ResultadoAvaliacaoIA> {
  const { data: sessao } = await supabase.auth.getSession();
  const accessToken = sessao.session?.access_token;

  if (!accessToken) {
    return {
      ok: false,
      codigo: 'NAO_AUTENTICADO',
      erro: 'Sessão expirada ou ausente. Faça login novamente.',
    };
  }

  try {
    const resp = await fetch('/api/avaliar-anotacao', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(params),
    });

    const dados = (await resp.json().catch(() => ({}))) as Partial<FeedbackIAAnotacao> & {
      erro?: string;
      codigo?: string;
    };

    if (!resp.ok) {
      return {
        ok: false,
        codigo: dados.codigo,
        erro:
          dados.erro ??
          (resp.status === 429
            ? 'Limite temporário de avaliações atingido. Aguarde alguns segundos.'
            : 'Não foi possível avaliar sua anotação agora.'),
      };
    }

    if (typeof dados.nota !== 'number' || typeof dados.resumoGeral !== 'string') {
      return { ok: false, erro: 'Resposta inesperada do servidor de avaliação.' };
    }

    return {
      ok: true,
      feedback: {
        nota: dados.nota,
        resumoGeral: dados.resumoGeral,
        pontosFortes: Array.isArray(dados.pontosFortes) ? dados.pontosFortes : [],
        lacunasTecnicas: Array.isArray(dados.lacunasTecnicas) ? dados.lacunasTecnicas : [],
        ajustesEscrita: Array.isArray(dados.ajustesEscrita) ? dados.ajustesEscrita : [],
        dicaProva: dados.dicaProva ?? '',
        avaliadoEmIso: dados.avaliadoEmIso ?? new Date().toISOString(),
      },
    };
  } catch {
    return {
      ok: false,
      erro: 'Erro de conexão ao contatar o avaliador. Verifique sua internet e tente novamente.',
    };
  }
}
