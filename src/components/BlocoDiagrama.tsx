import { Network } from 'lucide-react';
import type { DiagramaId } from '../types/course';
import { DiagramaEncapsulamento } from './diagramas/DiagramaEncapsulamento';
import { DiagramaFluxoIpMac } from './diagramas/DiagramaFluxoIpMac';
import { DiagramaOsiTcpIp } from './diagramas/DiagramaOsiTcpIp';
import { DiagramaTopologiaLanWan } from './diagramas/DiagramaTopologiaLanWan';

interface BlocoDiagramaProps {
  diagramaId: DiagramaId;
  titulo: string;
  legenda: string;
}

/**
 * Container editorial para renderizar diagramas técnicos SVG no modo escuro da plataforma.
 */
export function BlocoDiagrama({ diagramaId, titulo, legenda }: BlocoDiagramaProps) {
  const renderizarSvg = () => {
    switch (diagramaId) {
      case 'osi-vs-tcpip':
        return <DiagramaOsiTcpIp />;
      case 'encapsulamento-pdus':
        return <DiagramaEncapsulamento />;
      case 'topologia-lan-wan':
        return <DiagramaTopologiaLanWan />;
      case 'fluxo-ip-mac':
        return <DiagramaFluxoIpMac />;
    }
  };

  return (
    <figure className="not-prose my-7 overflow-hidden rounded-xl border border-zinc-800 bg-[#111114]">
      <div className="flex items-center gap-2 border-b border-zinc-800/80 bg-[#16161A] px-4 py-2.5">
        <Network className="h-4 w-4 text-violet-400" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-tight text-zinc-200">{titulo}</span>
      </div>
      <div className="p-3 sm:p-4">{renderizarSvg()}</div>
      <figcaption className="border-t border-zinc-800/80 bg-[#0D0D10] px-4 py-2.5 text-xs leading-relaxed text-zinc-400">
        {legenda}
      </figcaption>
    </figure>
  );
}
