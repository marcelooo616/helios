import { useRef, useState } from 'react';
import { Download, KeyRound, Loader2, Save, Trash2, Upload } from 'lucide-react';
import type {
  AvatarPredefinidoId,
  PreferenciasUsuario,
  ResultadoOperacaoAuth,
  UsuarioHelios,
} from '../types/auth';
import type { TemaGalaxy } from '../hooks/useTemaGalaxy';
import {
  exportarBackupContaSupabase,
  importarBackupContaSupabase,
} from '../services/autenticacao';
import { AVATARES_PREDEFINIDOS, AvatarUsuario } from './AvatarUsuario';
import { SecaoChaveIA } from './SecaoChaveIA';

interface SecaoConfiguracoesContaProps {
  usuario: UsuarioHelios;
  temaAtual: TemaGalaxy;
  aoAtualizarPerfil: (alteracoes: {
    nome?: string;
    cargoAlvo?: string;
    avatarTipo?: 'preset' | 'imagem';
    avatarValor?: string;
    preferencias?: Partial<PreferenciasUsuario>;
  }) => Promise<ResultadoOperacaoAuth>;
  aoAlterarSenha: (senhaAtual: string, novaSenha: string) => Promise<ResultadoOperacaoAuth<null>>;
  aoAlterarTema: (tema: TemaGalaxy) => void;
  aoExcluirConta: () => void | Promise<void>;
  aoNotificar: (tipo: 'sucesso' | 'erro' | 'info', titulo: string, descricao?: string) => void;
  aoImportarBackupSucesso: () => void;
}

/**
 * Painel de Configurações da Conta no Perfil: dados pessoais, avatar, preferências,
 * segurança (alterar senha), backup JSON e exclusão de conta.
 */
export function SecaoConfiguracoesConta({
  usuario,
  temaAtual,
  aoAtualizarPerfil,
  aoAlterarSenha,
  aoAlterarTema,
  aoExcluirConta,
  aoNotificar,
  aoImportarBackupSucesso,
}: SecaoConfiguracoesContaProps) {
  const [nome, setNome] = useState(usuario.nome);
  const [cargoAlvo, setCargoAlvo] = useState(usuario.cargoAlvo);
  const [metaDiaria, setMetaDiaria] = useState(usuario.preferencias.metaDiariaAtividades);
  const [avatarTipo, setAvatarTipo] = useState<'preset' | 'imagem'>(usuario.avatarTipo);
  const [avatarValor, setAvatarValor] = useState(usuario.avatarValor);

  const [senhaAtual, setSenhaAtual] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [confirmarNovaSenha, setConfirmarNovaSenha] = useState('');
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  const [salvandoPerfil, setSalvandoPerfil] = useState(false);
  const [exportando, setExportando] = useState(false);

  const inputFotoRef = useRef<HTMLInputElement | null>(null);
  const inputBackupRef = useRef<HTMLInputElement | null>(null);

  const salvarDadosGerais = async (e: React.FormEvent) => {
    e.preventDefault();
    setSalvandoPerfil(true);
    try {
      const res = await aoAtualizarPerfil({
        nome,
        cargoAlvo,
        avatarTipo,
        avatarValor,
        preferencias: {
          temaPadrao: temaAtual,
          metaDiariaAtividades: Math.max(1, Math.min(15, Number(metaDiaria) || 2)),
        },
      });
      if (!res.ok) {
        aoNotificar('erro', res.erro ?? 'Erro ao salvar perfil.');
        return;
      }
      aoNotificar('sucesso', 'Perfil atualizado', 'Suas informações foram sincronizadas na nuvem.');
    } finally {
      setSalvandoPerfil(false);
    }
  };

  const aoSelecionarFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    if (arquivo.size > 350 * 1024) {
      aoNotificar('erro', 'Imagem muito grande', 'Escolha uma imagem de até 350 KB.');
      return;
    }
    const leitor = new FileReader();
    leitor.onload = () => {
      if (typeof leitor.result === 'string') {
        setAvatarTipo('imagem');
        setAvatarValor(leitor.result);
      }
    };
    leitor.readAsDataURL(arquivo);
  };

  const submeterNovaSenha = async (e: React.FormEvent) => {
    e.preventDefault();
    if (novaSenha !== confirmarNovaSenha) {
      aoNotificar('erro', 'As senhas não conferem.');
      return;
    }
    const res = await aoAlterarSenha(senhaAtual, novaSenha);
    if (!res.ok) {
      aoNotificar('erro', res.erro ?? 'Não foi possível alterar a senha.');
      return;
    }
    setSenhaAtual('');
    setNovaSenha('');
    setConfirmarNovaSenha('');
    aoNotificar('sucesso', 'Senha alterada com sucesso.');
  };

  const baixarBackup = async () => {
    setExportando(true);
    try {
      const json = await exportarBackupContaSupabase(usuario.id);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `helios-backup-${new Date().toISOString().slice(0, 10)}.json`;
      link.click();
      URL.revokeObjectURL(url);
      aoNotificar('sucesso', 'Backup exportado', 'Dados baixados diretamente do banco de dados.');
    } catch {
      aoNotificar('erro', 'Falha ao exportar backup.');
    } finally {
      setExportando(false);
    }
  };

  const restaurarBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = async () => {
      if (typeof leitor.result !== 'string') return;
      const res = await importarBackupContaSupabase(usuario.id, leitor.result);
      if (!res.ok) {
        aoNotificar('erro', res.erro ?? 'Falha ao importar backup.');
        return;
      }
      aoImportarBackupSucesso();
      aoNotificar('sucesso', 'Backup restaurado', 'Seus dados foram gravados no Supabase.');
    };
    leitor.readAsText(arquivo);
    e.target.value = '';
  };

  const inputClasse =
    'w-full rounded-[2px] border border-[var(--line-2)] bg-[var(--bg-2)]/70 px-3.5 py-2 text-sm text-[var(--ink)] focus:border-[var(--accent)]';

  return (
    <div className="space-y-8">
      {/* Chave Pessoal do Google Gemini (BYOK) */}
      <SecaoChaveIA aoNotificar={aoNotificar} />

      {/* Dados Pessoais, Avatar e Preferências */}
      <form onSubmit={salvarDadosGerais} className="galaxy-card space-y-6 p-6">
        <div className="border-b border-[var(--line)] pb-4">
          <p className="galaxy-mono text-[var(--accent)]">Identidade & Preferências</p>
          <h2 className="galaxy-display mt-1 text-2xl font-medium text-[var(--ink)]">
            Dados do Perfil
          </h2>
        </div>

        {/* Seletor de Avatar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <AvatarUsuario
            usuario={{ nome, avatarTipo, avatarValor }}
            tamanho="lg"
          />
          <div className="space-y-2.5">
            <p className="galaxy-mono text-[var(--ink-3)]">Escolha um símbolo ou envie sua foto</p>
            <div className="flex flex-wrap items-center gap-2">
              {AVATARES_PREDEFINIDOS.map((item) => {
                const ativo = avatarTipo === 'preset' && avatarValor === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setAvatarTipo('preset');
                      setAvatarValor(item.id as AvatarPredefinidoId);
                    }}
                    className={`galaxy-mono rounded-full border px-3 py-1 text-[10px] transition-colors ${
                      ativo
                        ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                        : 'border-[var(--line)] text-[var(--ink-2)] hover:border-[var(--line-2)]'
                    }`}
                  >
                    {item.rotulo}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => inputFotoRef.current?.click()}
                className="galaxy-btn-ghost px-3 py-1 text-[11px]"
              >
                <Upload className="h-3 w-3" aria-hidden="true" />
                <span>Enviar foto</span>
              </button>
              <input
                ref={inputFotoRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={aoSelecionarFoto}
                className="hidden"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="galaxy-mono text-[var(--ink-3)]">Nome completo</span>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className={inputClasse}
              required
            />
          </label>

          <label className="block space-y-1.5">
            <span className="galaxy-mono text-[var(--ink-3)]">Cargo / Objetivo de estudo</span>
            <input
              type="text"
              value={cargoAlvo}
              onChange={(e) => setCargoAlvo(e.target.value)}
              className={inputClasse}
            />
          </label>

          <label className="block space-y-1.5">
            <span className="galaxy-mono text-[var(--ink-3)]">
              Meta diária (atividades por dia)
            </span>
            <input
              type="number"
              min={1}
              max={15}
              value={metaDiaria}
              onChange={(e) => setMetaDiaria(Number(e.target.value) || 1)}
              className={`${inputClasse} tabular-nums font-mono`}
            />
          </label>

          <div className="space-y-1.5">
            <span className="galaxy-mono block text-[var(--ink-3)]">Tema preferido</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => aoAlterarTema('dark')}
                className={`flex-1 rounded-full border py-2 text-xs font-medium transition-colors ${
                  temaAtual === 'dark'
                    ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                    : 'border-[var(--line-2)] text-[var(--ink-2)]'
                }`}
              >
                Deep Space (Escuro)
              </button>
              <button
                type="button"
                onClick={() => aoAlterarTema('light')}
                className={`flex-1 rounded-full border py-2 text-xs font-medium transition-colors ${
                  temaAtual === 'light'
                    ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-fg)]'
                    : 'border-[var(--line-2)] text-[var(--ink-2)]'
                }`}
              >
                Pergaminho (Claro)
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-[var(--line)] pt-4">
          <button
            type="submit"
            disabled={salvandoPerfil}
            className="galaxy-btn-primary px-6 py-2.5 text-xs disabled:opacity-60"
          >
            {salvandoPerfil ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{salvandoPerfil ? 'Salvando...' : 'Salvar alterações'}</span>
          </button>
        </div>
      </form>

      {/* Alterar Senha */}
      <form onSubmit={submeterNovaSenha} className="galaxy-card space-y-5 p-6">
        <div className="border-b border-[var(--line)] pb-4">
          <p className="galaxy-mono text-[var(--accent)]">Segurança</p>
          <h2 className="galaxy-display mt-1 text-2xl font-medium text-[var(--ink)]">
            Alterar senha
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block space-y-1.5">
            <span className="galaxy-mono text-[var(--ink-3)]">Senha atual</span>
            <input
              type="password"
              value={senhaAtual}
              onChange={(e) => setSenhaAtual(e.target.value)}
              className={inputClasse}
              required
            />
          </label>
          <label className="block space-y-1.5">
            <span className="galaxy-mono text-[var(--ink-3)]">Nova senha</span>
            <input
              type="password"
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              className={inputClasse}
              required
            />
          </label>
          <label className="block space-y-1.5">
            <span className="galaxy-mono text-[var(--ink-3)]">Confirmar nova senha</span>
            <input
              type="password"
              value={confirmarNovaSenha}
              onChange={(e) => setConfirmarNovaSenha(e.target.value)}
              className={inputClasse}
              required
            />
          </label>
        </div>

        <div className="flex justify-end border-t border-[var(--line)] pt-4">
          <button type="submit" className="galaxy-btn-ghost px-5 py-2 text-xs">
            <KeyRound className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Atualizar senha</span>
          </button>
        </div>
      </form>

      {/* Portabilidade (Backup JSON) e Zona de Perigo */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="galaxy-card space-y-4 p-6">
          <div>
            <p className="galaxy-mono text-[var(--accent)]">Portabilidade</p>
            <h3 className="galaxy-display mt-1 text-xl font-medium text-[var(--ink)]">
              Backup dos seus dados
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
              Exporte seu progresso, simulados, cronograma, favoritos e anotações em JSON para
              restaurar em outro navegador.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={baixarBackup}
              disabled={exportando}
              className="galaxy-btn-ghost px-4 py-2 text-xs disabled:opacity-60"
            >
              {exportando ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{exportando ? 'Exportando...' : 'Exportar JSON'}</span>
            </button>
            <button
              type="button"
              onClick={() => inputBackupRef.current?.click()}
              className="galaxy-btn-ghost px-4 py-2 text-xs"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restaurar JSON</span>
            </button>
            <input
              ref={inputBackupRef}
              type="file"
              accept="application/json"
              onChange={restaurarBackup}
              className="hidden"
            />
          </div>
        </div>

        <div className="galaxy-card border-[var(--destructive)]/35 space-y-4 p-6">
          <div>
            <p className="galaxy-mono text-[var(--destructive)]">Zona crítica</p>
            <h3 className="galaxy-display mt-1 text-xl font-medium text-[var(--ink)]">
              Excluir conta local
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
              Remove permanentemente esta conta e todos os dados isolados deste navegador.
            </p>
          </div>

          {!confirmandoExclusao ? (
            <button
              type="button"
              onClick={() => setConfirmandoExclusao(true)}
              className="galaxy-btn-ghost border-[var(--destructive)]/45 px-4 py-2 text-xs text-[var(--destructive)]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Excluir minha conta</span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={aoExcluirConta}
                className="rounded-full bg-[var(--destructive)] px-4 py-2 text-xs font-medium text-[var(--bg)]"
              >
                Confirmar exclusão definitiva
              </button>
              <button
                type="button"
                onClick={() => setConfirmandoExclusao(false)}
                className="galaxy-btn-ghost px-4 py-2 text-xs"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
