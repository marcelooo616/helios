import { Compass, Orbit, Sparkles, Triangle } from 'lucide-react';
import type { AvatarPredefinidoId, UsuarioHelios } from '../types/auth';

interface AvatarUsuarioProps {
  usuario: Pick<UsuarioHelios, 'nome' | 'avatarTipo' | 'avatarValor'>;
  tamanho?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const AVATARES_PREDEFINIDOS: Array<{ id: AvatarPredefinidoId; rotulo: string }> = [
  { id: 'monograma', rotulo: 'Iniciais' },
  { id: 'estrela', rotulo: 'Estrela' },
  { id: 'orbita', rotulo: 'Órbita' },
  { id: 'cometa', rotulo: 'Bússola' },
  { id: 'prisma', rotulo: 'Prisma' },
];

function extrairIniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return 'H';
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
}

const CLASSES_TAMANHO = {
  sm: 'h-7 w-7 text-[11px]',
  md: 'h-10 w-10 text-sm',
  lg: 'h-16 w-16 text-xl',
} as const;

const CLASSES_ICONE = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-7 w-7',
} as const;

/**
 * Avatar reutilizável no padrão Galaxy (suporta imagem DataURL ou presets astronômicos).
 */
export function AvatarUsuario({ usuario, tamanho = 'md', className = '' }: AvatarUsuarioProps) {
  const dim = CLASSES_TAMANHO[tamanho];
  const iconeDim = CLASSES_ICONE[tamanho];

  if (usuario.avatarTipo === 'imagem' && usuario.avatarValor) {
    return (
      <img
        src={usuario.avatarValor}
        alt={`Avatar de ${usuario.nome}`}
        className={`${dim} shrink-0 rounded-full border border-[var(--line-2)] object-cover ${className}`}
      />
    );
  }

  const preset = (usuario.avatarValor || 'monograma') as AvatarPredefinidoId;

  return (
    <span
      aria-hidden="true"
      className={`${dim} inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/45 bg-[var(--accent)]/[0.12] font-mono font-semibold text-[var(--accent)] ${className}`}
    >
      {preset === 'estrela' ? (
        <Sparkles className={iconeDim} />
      ) : preset === 'orbita' ? (
        <Orbit className={iconeDim} />
      ) : preset === 'cometa' ? (
        <Compass className={iconeDim} />
      ) : preset === 'prisma' ? (
        <Triangle className={iconeDim} />
      ) : (
        extrairIniciais(usuario.nome)
      )}
    </span>
  );
}
