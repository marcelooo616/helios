import { useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import type { ModoAutenticacao, ResultadoOperacaoAuth } from '../types/auth';
import {
  calcularForcaSenha,
  enviarEmailRecuperacaoSenha,
} from '../services/autenticacao';

interface TelaAutenticacaoProps {
  modoInicial?: ModoAutenticacao;
  avisoRedirecionamento?: string | null;
  aoEntrar: (params: {
    email: string;
    senha: string;
    manterConectado: boolean;
  }) => Promise<ResultadoOperacaoAuth>;
  aoCadastrar: (params: {
    nome: string;
    email: string;
    senha: string;
    cargoAlvo?: string;
    manterConectado?: boolean;
  }) => Promise<ResultadoOperacaoAuth>;
  aoVoltarHome: () => void;
  aoSucessoAuth: (mensagem: string) => void;
}

/**
 * Fluxo unificado de Login, Cadastro e Recuperação de Senha no padrão Galaxy.
 */
export function TelaAutenticacao({
  modoInicial = 'login',
  avisoRedirecionamento,
  aoEntrar,
  aoCadastrar,
  aoVoltarHome,
  aoSucessoAuth,
}: TelaAutenticacaoProps) {
  const [modo, setModo] = useState<ModoAutenticacao>(modoInicial);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cargoAlvo, setCargoAlvo] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [manterConectado, setManterConectado] = useState(true);
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [emailRecuperacaoEnviado, setEmailRecuperacaoEnviado] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const forca = calcularForcaSenha(senha);

  const trocarModo = (novoModo: ModoAutenticacao) => {
    setModo(novoModo);
    setErro(null);
    setSenha('');
    setConfirmarSenha('');
    setEmailRecuperacaoEnviado(false);
  };

  const submeter = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);
    setCarregando(true);

    try {
      if (modo === 'login') {
        const res = await aoEntrar({ email, senha, manterConectado });
        if (!res.ok) {
          setErro(res.erro ?? 'Não foi possível entrar.');
          return;
        }
        aoSucessoAuth(`Bem-vindo de volta, ${res.dados?.nome.split(' ')[0] ?? 'estudante'}.`);
        return;
      }

      if (modo === 'cadastro') {
        if (senha !== confirmarSenha) {
          setErro('As senhas informadas não conferem.');
          return;
        }
        const res = await aoCadastrar({
          nome,
          email,
          senha,
          cargoAlvo,
          manterConectado: true,
        });
        if (!res.ok) {
          setErro(res.erro ?? 'Não foi possível criar sua conta.');
          return;
        }
        aoSucessoAuth('Conta criada com sucesso. Seu progresso já está protegido.');
        return;
      }

      // Fluxo de recuperação de senha via Supabase Auth (resetPasswordForEmail)
      const resRec = await enviarEmailRecuperacaoSenha(email);
      if (!resRec.ok) {
        setErro(resRec.erro ?? 'Não foi possível enviar o e-mail de recuperação.');
        return;
      }
      setEmailRecuperacaoEnviado(true);
    } finally {
      setCarregando(false);
    }
  };

  const inputClasse =
    'w-full rounded-[2px] border border-[var(--line-2)] bg-[var(--bg-2)]/70 px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-3)] transition-colors focus:border-[var(--accent)]';

  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] w-full items-center justify-center px-5 py-10 sm:px-8">
      <div className="galaxy-fade-up w-full max-w-[440px] space-y-6">
        <button
          type="button"
          onClick={aoVoltarHome}
          className="galaxy-mono inline-flex items-center gap-2 text-[var(--ink-3)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Voltar para a Home</span>
        </button>

        {avisoRedirecionamento && (
          <div className="galaxy-card border-[var(--accent)]/40 px-4 py-3 text-xs text-[var(--ink-2)]">
            {avisoRedirecionamento}
          </div>
        )}

        <div className="galaxy-card p-7 sm:p-8">
          <div className="galaxy-plate mb-5">
            <span className="rn text-base">
              {modo === 'login' ? 'I' : modo === 'cadastro' ? 'II' : 'III'}
            </span>
            <span className="rule" />
            <span className="galaxy-mono text-[var(--ink-3)]">
              {modo === 'login'
                ? 'Acesso à conta'
                : modo === 'cadastro'
                  ? 'Nova conta Helios'
                  : 'Recuperação'}
            </span>
          </div>

          <h1 className="galaxy-display text-3xl font-light leading-tight text-[var(--ink)] sm:text-4xl">
            {modo === 'login' ? (
              <>
                Entre na sua <em className="font-normal text-[var(--accent)]">órbita.</em>
              </>
            ) : modo === 'cadastro' ? (
              <>
                Crie sua conta <em className="font-normal text-[var(--accent)]">Helios.</em>
              </>
            ) : (
              <>
                Redefinir <em className="font-normal text-[var(--accent)]">senha.</em>
              </>
            )}
          </h1>

          <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
            {modo === 'login'
              ? 'Acesse seus cursos, cronograma, anotações e Raio-X sincronizados na nuvem.'
              : modo === 'cadastro'
                ? 'Seu progresso, simulados e anotações ficam salvos com segurança na sua conta.'
                : emailRecuperacaoEnviado
                  ? 'Enviamos um link de redefinição para o seu e-mail. Verifique sua caixa de entrada e spam.'
                  : 'Informe seu e-mail cadastrado para receber o link seguro de redefinição de senha.'}
          </p>

          <form onSubmit={submeter} className="mt-6 space-y-4">
            {modo === 'cadastro' && (
              <label className="block space-y-1.5">
                <span className="galaxy-mono text-[var(--ink-3)]">Nome completo</span>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Seu nome"
                  autoComplete="name"
                  className={inputClasse}
                  required
                />
              </label>
            )}

            <label className="block space-y-1.5">
              <span className="galaxy-mono text-[var(--ink-3)]">E-mail</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                autoComplete="email"
                disabled={modo === 'recuperacao' && emailRecuperacaoEnviado}
                className={`${inputClasse} disabled:opacity-60`}
                required
              />
            </label>

            {modo === 'cadastro' && (
              <label className="block space-y-1.5">
                <span className="galaxy-mono text-[var(--ink-3)]">
                  Objetivo / Concurso (opcional)
                </span>
                <input
                  type="text"
                  value={cargoAlvo}
                  onChange={(e) => setCargoAlvo(e.target.value)}
                  placeholder="Ex.: Petrobras — Ênfase 5"
                  className={inputClasse}
                />
              </label>
            )}

            {modo !== 'recuperacao' && (
              <div className="space-y-1.5">
                <span className="galaxy-mono block text-[var(--ink-3)]">Senha</span>
                <div className="relative">
                  <input
                    type={mostrarSenha ? 'text' : 'password'}
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    autoComplete={modo === 'login' ? 'current-password' : 'new-password'}
                    className={`${inputClasse} pr-10`}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setMostrarSenha((v) => !v)}
                    aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-[var(--ink-3)] hover:text-[var(--ink)]"
                  >
                    {mostrarSenha ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {modo === 'cadastro' && senha.length > 0 && (
                  <div className="space-y-1 pt-1">
                    <div className="grid grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((n) => (
                        <span
                          key={n}
                          className={`h-1 rounded-full transition-colors ${
                            n <= forca.nivel
                              ? forca.nivel >= 3
                                ? 'bg-[var(--success)]'
                                : 'bg-[var(--warning)]'
                              : 'bg-[var(--line)]'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="galaxy-mono text-[9px] text-[var(--ink-3)]">
                      Força da senha: <span className="text-[var(--ink-2)]">{forca.rotulo}</span>
                    </p>
                  </div>
                )}
              </div>
            )}

            {modo === 'cadastro' && (
              <label className="block space-y-1.5">
                <span className="galaxy-mono text-[var(--ink-3)]">Confirmar senha</span>
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  value={confirmarSenha}
                  onChange={(e) => setConfirmarSenha(e.target.value)}
                  placeholder="Repita a senha"
                  autoComplete="new-password"
                  className={inputClasse}
                  required
                />
              </label>
            )}

            {modo === 'login' && (
              <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                <label className="inline-flex cursor-pointer items-center gap-2 text-[var(--ink-2)]">
                  <input
                    type="checkbox"
                    checked={manterConectado}
                    onChange={(e) => setManterConectado(e.target.checked)}
                    className="h-3.5 w-3.5 accent-[var(--accent)]"
                  />
                  <span>Manter conectado</span>
                </label>

                <button
                  type="button"
                  onClick={() => trocarModo('recuperacao')}
                  className="text-[var(--ink-3)] transition-colors hover:text-[var(--accent)]"
                >
                  Esqueci minha senha
                </button>
              </div>
            )}

            {erro && (
              <p
                role="alert"
                className="rounded-[2px] border border-[var(--destructive)]/40 bg-[var(--destructive)]/[0.08] px-3 py-2 text-xs text-[var(--destructive)]"
              >
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="galaxy-btn-primary group mt-2 w-full py-3 text-xs disabled:opacity-60"
            >
              {carregando ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : modo === 'recuperacao' ? (
                <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>
                {modo === 'login'
                  ? 'Entrar na plataforma'
                  : modo === 'cadastro'
                    ? 'Criar conta e continuar'
                    : emailRecuperacaoEnviado
                      ? 'Reenviar link de recuperação'
                      : 'Enviar link de recuperação'}
              </span>
              {!carregando && (
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-[var(--line)] pt-5 text-center text-xs text-[var(--ink-2)]">
            {modo === 'login' ? (
              <>
                Ainda não tem conta?{' '}
                <button
                  type="button"
                  onClick={() => trocarModo('cadastro')}
                  className="font-medium text-[var(--accent)] hover:underline"
                >
                  Criar conta gratuita
                </button>
              </>
            ) : (
              <>
                Já possui conta?{' '}
                <button
                  type="button"
                  onClick={() => trocarModo('login')}
                  className="font-medium text-[var(--accent)] hover:underline"
                >
                  Fazer login
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
