import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Settings, User } from 'lucide-react';
import type { UsuarioHelios } from '../types/auth';
import { AvatarUsuario } from './AvatarUsuario';

interface MenuUsuarioHeaderProps {
  usuario: UsuarioHelios;
  aoAbrirPerfil: () => void;
  aoAbrirConfiguracoes: () => void;
  aoSair: () => void;
}

/**
 * Dropdown minimalista do usuário autenticado na barra superior Galaxy.
 */
export function MenuUsuarioHeader({
  usuario,
  aoAbrirPerfil,
  aoAbrirConfiguracoes,
  aoSair,
}: MenuUsuarioHeaderProps) {
  const [aberto, setAberto] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!aberto) return;
    const aoClicarFora = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setAberto(false);
      }
    };
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAberto(false);
    };
    document.addEventListener('mousedown', aoClicarFora);
    window.addEventListener('keydown', aoTeclar);
    return () => {
      document.removeEventListener('mousedown', aoClicarFora);
      window.removeEventListener('keydown', aoTeclar);
    };
  }, [aberto]);

  const primeiroNome = usuario.nome.split(' ')[0] || usuario.nome;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2 rounded-full border border-[var(--line-2)] bg-[var(--surface)] py-1 pr-2.5 pl-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
      >
        <AvatarUsuario usuario={usuario} tamanho="sm" />
        <span className="hidden max-w-[110px] truncate sm:inline">{primeiroNome}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--ink-3)] transition-transform duration-200 ${
            aberto ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {aberto && (
        <div
          role="menu"
          className="galaxy-fade-up absolute right-0 mt-2 w-60 rounded-[2px] border border-[var(--line-2)] bg-[var(--surface-2)] shadow-[var(--shadow)] backdrop-blur-xl"
        >
          <div className="border-b border-[var(--line)] px-4 py-3">
            <p className="truncate text-xs font-medium text-[var(--ink)]">{usuario.nome}</p>
            <p className="truncate font-mono text-[10px] text-[var(--ink-3)]">{usuario.email}</p>
          </div>

          <div className="p-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setAberto(false);
                aoAbrirPerfil();
              }}
              className="galaxy-row flex w-full items-center gap-2.5 rounded-[2px] px-3 py-2 text-left text-xs text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              <User className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Meu Perfil e Desempenho</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setAberto(false);
                aoAbrirConfiguracoes();
              }}
              className="galaxy-row flex w-full items-center gap-2.5 rounded-[2px] px-3 py-2 text-left text-xs text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              <Settings className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Configurações da Conta</span>
            </button>
          </div>

          <div className="border-t border-[var(--line)] p-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setAberto(false);
                aoSair();
              }}
              className="galaxy-row flex w-full items-center gap-2.5 rounded-[2px] px-3 py-2 text-left text-xs text-[var(--destructive)]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sair da conta</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
