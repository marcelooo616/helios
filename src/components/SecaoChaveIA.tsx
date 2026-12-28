import { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  ChevronDown,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  PROVEDORES_IA,
  obterInfoProvedor,
  obterStatusChaveIA,
  removerChaveIA,
  salvarChaveIA,
  type ProvedorIA,
  type StatusChaveIA,
} from '../services/chaveIAUsuario';

interface SecaoChaveIAProps {
  aoNotificar?: (tipo: 'sucesso' | 'erro' | 'info', titulo: string, descricao?: string) => void;
}

function formatarDataHoraPtBr(iso: string | null): string | null {
  if (!iso) return null;
  const data = new Date(iso);
  if (Number.isNaN(data.getTime())) return null;
  return data.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * Painel BYOK (Bring Your Own Key) multi-provedor para gerenciamento da chave pessoal de IA.
 * Suporta Google Gemini, Groq, OpenAI, Anthropic e OpenRouter.
 * A chave nunca é armazenada no navegador: é enviada diretamente ao servidor para validação
 * ao vivo e criptografia AES-256-GCM vinculada à conta autenticada.
 */
export function SecaoChaveIA({ aoNotificar }: SecaoChaveIAProps) {
  const [status, setStatus] = useState<StatusChaveIA>({
    configurada: false,
    provider: null,
    keyHint: null,
    atualizadoEm: null,
  });
  const [provedorSelecionado, setProvedorSelecionado] = useState<ProvedorIA>('gemini');
  const [carregandoStatus, setCarregandoStatus] = useState(true);
  const [apiKey, setApiKey] = useState('');
  const [mostrarChave, setMostrarChave] = useState(false);
  const [salvando, setSalvando] = useState(false);
  const [removendo, setRemovendo] = useState(false);
  const [confirmandoRemocao, setConfirmandoRemocao] = useState(false);
  const [erroInline, setErroInline] = useState<string | null>(null);
  const [guiaAberto, setGuiaAberto] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function carregarStatus() {
      setCarregandoStatus(true);
      const res = await obterStatusChaveIA();
      if (!ativo) return;

      if (res.ok) {
        setStatus(res.status);
        if (res.status.provider) {
          setProvedorSelecionado(res.status.provider);
        }
        setErroInline(null);
      } else {
        setErroInline(res.erro);
      }
      setCarregandoStatus(false);
    }

    void carregarStatus();
    return () => {
      ativo = false;
    };
  }, []);

  const infoSelecionado = obterInfoProvedor(provedorSelecionado);
  const infoAtivo = obterInfoProvedor(status.provider);

  const lidarComSalvar = async (e: React.FormEvent) => {
    e.preventDefault();
    const chaveLimpa = apiKey.trim();

    if (!chaveLimpa) {
      setErroInline(`Cole sua chave de API (${infoSelecionado.nome}) antes de salvar.`);
      return;
    }

    setSalvando(true);
    setErroInline(null);
    setConfirmandoRemocao(false);

    try {
      const res = await salvarChaveIA(chaveLimpa, provedorSelecionado);

      if (!res.ok) {
        setErroInline(res.erro);
        aoNotificar?.('erro', `Falha ao validar chave (${infoSelecionado.nome})`, res.erro);
        return;
      }

      // Limpa imediatamente a chave da memória do formulário após persistir com sucesso
      setApiKey('');
      setMostrarChave(false);
      setStatus(res.status);
      setGuiaAberto(false);
      aoNotificar?.(
        'sucesso',
        `Chave ${infoSelecionado.nome} ativada`,
        'Sua chave pessoal foi validada e criptografada com segurança na sua conta.'
      );
    } finally {
      setSalvando(false);
    }
  };

  const lidarComRemover = async () => {
    setRemovendo(true);
    setErroInline(null);

    try {
      const res = await removerChaveIA();

      if (!res.ok) {
        setErroInline(res.erro);
        aoNotificar?.('erro', 'Não foi possível remover a chave', res.erro);
        return;
      }

      setStatus(res.status);
      setConfirmandoRemocao(false);
      aoNotificar?.(
        'info',
        'Chave de IA removida',
        'A chave pessoal foi excluída permanentemente do servidor.'
      );
    } finally {
      setRemovendo(false);
    }
  };

  const dataAtualizacaoFormatada = formatarDataHoraPtBr(status.atualizadoEm);

  return (
    <section
      id="config-chave-ia"
      aria-labelledby="titulo-secao-chave-ia"
      className="galaxy-card space-y-6 p-6"
    >
      {/* Cabeçalho com Título e Badge de Status */}
      <div className="flex flex-col gap-4 border-b border-[var(--line)] pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <p className="galaxy-mono inline-flex items-center gap-1.5 text-[var(--accent)]">
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inteligência Artificial · BYOK Multi-Provedor</span>
          </p>
          <h2
            id="titulo-secao-chave-ia"
            className="galaxy-display text-2xl font-medium text-[var(--ink)]"
          >
            Chave Pessoal de IA (BYOK)
          </h2>
        </div>

        <div className="shrink-0">
          {carregandoStatus ? (
            <span className="galaxy-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--line-2)] bg-[var(--bg-2)]/70 px-3 py-1 text-[10px] text-[var(--ink-3)]">
              <Loader2 className="h-3 w-3 animate-spin text-[var(--accent)]" aria-hidden="true" />
              <span>Verificando...</span>
            </span>
          ) : status.configurada ? (
            <span className="galaxy-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--success)]/45 bg-[var(--success)]/12 px-3 py-1 text-[10px] text-[var(--success)]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{infoAtivo.nome} ativa</span>
            </span>
          ) : (
            <span className="galaxy-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--line-2)] bg-[var(--bg-2)]/70 px-3 py-1 text-[10px] text-[var(--ink-3)]">
              <span>Não configurada</span>
            </span>
          )}
        </div>
      </div>

      {/* Explicação objetiva de segurança */}
      <p className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-2)]">
        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span>
          Escolha seu provedor de IA preferido e cadastre sua chave pessoal. Ela é criptografada no
          servidor com AES-256-GCM vinculada à sua conta, nunca fica salva no navegador e nunca é
          incluída em backups JSON.
        </span>
      </p>

      {/* Metadados da chave ativa (provedor + hint mascarado + última atualização) */}
      {!carregandoStatus && status.configurada && (
        <div className="flex flex-col gap-3 rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/65 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="galaxy-mono text-[10px] text-[var(--ink-3)]">Chave vinculada</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="rounded-[2px] border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2 py-0.5 font-mono text-[10px] text-[var(--accent)]">
                {infoAtivo.nome}
              </span>
              <span className="font-mono text-xs font-medium text-[var(--ink)]">
                {status.keyHint ?? '****'}
              </span>
              {dataAtualizacaoFormatada && (
                <span className="font-mono text-[11px] text-[var(--ink-3)]">
                  Atualizada em {dataAtualizacaoFormatada}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!confirmandoRemocao ? (
              <button
                type="button"
                onClick={() => setConfirmandoRemocao(true)}
                disabled={salvando || removendo}
                className="galaxy-btn-ghost border-[var(--destructive)]/40 px-3.5 py-1.5 text-xs text-[var(--destructive)] disabled:opacity-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remover chave</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={lidarComRemover}
                  disabled={removendo}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--destructive)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {removendo ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{removendo ? 'Removendo...' : 'Confirmar remoção'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmandoRemocao(false)}
                  disabled={removendo}
                  className="galaxy-btn-ghost px-3.5 py-1.5 text-xs"
                >
                  Cancelar
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Seletor de Provedor */}
      <div className="space-y-2">
        <p className="galaxy-mono text-[var(--ink-3)]">Selecione o provedor de IA</p>
        <div
          role="radiogroup"
          aria-label="Provedor de Inteligência Artificial"
          className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROVEDORES_IA.map((prov) => {
            const ativo = provedorSelecionado === prov.id;
            return (
              <button
                key={prov.id}
                type="button"
                role="radio"
                aria-checked={ativo}
                disabled={salvando || removendo}
                onClick={() => {
                  setProvedorSelecionado(prov.id);
                  setErroInline(null);
                }}
                className={`flex flex-col items-start gap-1 rounded-[2px] border px-3.5 py-2.5 text-left transition-colors ${
                  ativo
                    ? 'border-[var(--accent)] bg-[var(--accent)]/12'
                    : 'border-[var(--line)] bg-[var(--bg-2)]/50 hover:border-[var(--line-2)]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={`text-xs font-medium ${
                      ativo ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    {prov.nome}
                  </span>
                  <span className="galaxy-mono text-[9px] text-[var(--ink-3)]">
                    {prov.tagCusto}
                  </span>
                </div>
                <span className="text-[11px] text-[var(--ink-3)]">{prov.subtitulo}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Formulário de cadastro / substituição */}
      <form onSubmit={lidarComSalvar} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="input-chave-ia-byok"
            className="galaxy-mono block text-[var(--ink-3)]"
          >
            {status.configurada
              ? `Substituir chave (${infoSelecionado.nome})`
              : `Chave da API — ${infoSelecionado.nome}`}
          </label>

          <div className="relative">
            <input
              id="input-chave-ia-byok"
              name="ia-api-key-byok"
              type={mostrarChave ? 'text' : 'password'}
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                if (erroInline) setErroInline(null);
              }}
              autoComplete="off"
              spellCheck={false}
              disabled={salvando || removendo}
              placeholder={infoSelecionado.placeholder}
              className="w-full rounded-[2px] border border-[var(--line-2)] bg-[var(--bg-2)]/70 py-2.5 pl-3.5 pr-11 font-mono text-xs text-[var(--ink)] placeholder:font-sans placeholder:text-[var(--ink-3)] focus:border-[var(--accent)] disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setMostrarChave((v) => !v)}
              aria-label={mostrarChave ? 'Ocultar chave digitada' : 'Mostrar chave digitada'}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-[2px] p-1.5 text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
            >
              {mostrarChave ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Alerta inline de erro */}
        {erroInline && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-[2px] border border-[var(--destructive)]/40 bg-[var(--destructive)]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--destructive)]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{erroInline}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--line)] pt-4">
          <button
            type="submit"
            disabled={salvando || removendo || apiKey.trim().length === 0}
            className="galaxy-btn-primary px-5 py-2.5 text-xs disabled:pointer-events-none disabled:opacity-45"
          >
            {salvando ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Validando em {infoSelecionado.nome}...</span>
              </>
            ) : (
              <>
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{status.configurada ? 'Substituir chave' : 'Testar e salvar chave'}</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Guia expansível (Acordeão) dinâmico conforme o provedor escolhido */}
      <div className="overflow-hidden rounded-[2px] border border-[var(--line)] bg-[var(--bg-2)]/45">
        <button
          type="button"
          onClick={() => setGuiaAberto((v) => !v)}
          aria-expanded={guiaAberto}
          className="galaxy-row flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ink)]">
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Como gerar sua chave em {infoSelecionado.nomeConsole}</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-[var(--ink-3)] transition-transform duration-200 ${
              guiaAberto ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {guiaAberto && (
          <div className="space-y-3 border-t border-[var(--line)] px-4 py-4 text-xs leading-relaxed text-[var(--ink-2)]">
            <ol className="list-decimal space-y-2.5 pl-4 marker:font-mono marker:text-[var(--accent)]">
              <li>
                Acesse{' '}
                <a
                  href={infoSelecionado.urlConsole}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-2 transition-colors hover:decoration-[var(--accent)]"
                >
                  <span>{infoSelecionado.nomeConsole}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                .
              </li>
              {infoSelecionado.passosGuia.slice(1).map((passo, idx) => (
                <li key={idx}>{passo}</li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
