import { useState } from 'react';
import { Layers, Network, Shield, Terminal } from 'lucide-react';
import type { CorDestaqueCurso } from '../types/course';

interface CapaCursoProps {
  src?: string;
  alt: string;
  accentColor?: CorDestaqueCurso;
  alturaClasse?: string;
  children?: React.ReactNode;
}

const GRADIENTE_FALLBACK: Record<CorDestaqueCurso, string> = {
  violet: 'from-violet-950/60 via-[#14131D] to-[#09090B]',
  emerald: 'from-emerald-950/60 via-[#0E1614] to-[#09090B]',
  sky: 'from-sky-950/60 via-[#0E141C] to-[#09090B]',
  amber: 'from-amber-950/50 via-[#181510] to-[#09090B]',
};

/**
 * Banner/capa visual com carregamento suave, overlay escuro para contraste
 * e fallback vetorial automático caso a imagem não carregue.
 */
export function CapaCurso({
  src,
  alt,
  accentColor = 'violet',
  alturaClasse = 'h-44',
  children,
}: CapaCursoProps) {
  const [erroImagem, setErroImagem] = useState(false);
  const [carregada, setCarregada] = useState(false);

  const IconeFallback =
    accentColor === 'emerald'
      ? Terminal
      : accentColor === 'sky'
        ? Layers
        : accentColor === 'amber'
          ? Shield
          : Network;

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br ${GRADIENTE_FALLBACK[accentColor]} ${alturaClasse}`}
    >
      {src && !erroImagem ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setCarregada(true)}
          onError={() => setErroImagem(true)}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            carregada ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-end pr-8 opacity-30">
          <IconeFallback className="h-24 w-24 text-zinc-400" aria-hidden="true" />
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent"
        aria-hidden="true"
      />

      {children && <div className="absolute inset-0 flex flex-col justify-between p-4">{children}</div>}
    </div>
  );
}
