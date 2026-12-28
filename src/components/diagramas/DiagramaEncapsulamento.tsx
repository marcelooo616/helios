/**
 * Diagrama SVG ilustrando o Encapsulamento passo a passo e as PDUs por camada.
 */
export function DiagramaEncapsulamento() {
  return (
    <svg
      viewBox="0 0 680 315"
      className="h-auto w-full"
      role="img"
      aria-label="Fluxo de encapsulamento de cima para baixo: Dados, Segmento, Pacote, Quadro com cabeçalho e trailer, e Bits"
    >
      <rect width="680" height="315" rx="12" fill="#111114" />
      <text x="340" y="26" textAnchor="middle" fill="#A1A1AA" fontSize="12" fontWeight="600">
        ENCAPSULAMENTO (ORIGEM → DE CIMA PARA BAIXO) E NOMES DAS PDUs
      </text>

      {/* Linha 1: Dados */}
      <text x="28" y="69" fill="#A1A1AA" fontSize="11" fontFamily="monospace">
        Aplicação
      </text>
      <rect x="260" y="48" width="170" height="32" rx="6" fill="#27272A" stroke="#52525B" />
      <text x="345" y="68" textAnchor="middle" fill="#F4F4F5" fontSize="12" fontWeight="600">
        Dados (HTTP / App)
      </text>
      <text x="585" y="68" textAnchor="end" fill="#A78BFA" fontSize="11" fontFamily="monospace">
        PDU: Dados
      </text>

      {/* Linha 2: Segmento */}
      <text x="28" y="121" fill="#A1A1AA" fontSize="11" fontFamily="monospace">
        Transporte
      </text>
      <rect x="200" y="100" width="60" height="32" rx="6" fill="#8B5CF6" fillOpacity="0.25" stroke="#8B5CF6" />
      <text x="230" y="120" textAnchor="middle" fill="#DDD6FE" fontSize="11" fontWeight="600">
        TCP
      </text>
      <rect x="264" y="100" width="166" height="32" rx="6" fill="#27272A" stroke="#52525B" />
      <text x="347" y="120" textAnchor="middle" fill="#D4D4D8" fontSize="12">
        Dados
      </text>
      <text x="585" y="120" textAnchor="end" fill="#A78BFA" fontSize="11" fontFamily="monospace">
        PDU: Segmento
      </text>

      {/* Linha 3: Pacote */}
      <text x="28" y="173" fill="#A1A1AA" fontSize="11" fontFamily="monospace">
        Rede / IP
      </text>
      <rect x="145" y="152" width="52" height="32" rx="6" fill="#10B981" fillOpacity="0.22" stroke="#10B981" />
      <text x="171" y="172" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="600">
        IP
      </text>
      <rect x="201" y="152" width="59" height="32" rx="6" fill="#8B5CF6" fillOpacity="0.18" stroke="#8B5CF6" />
      <text x="230" y="172" textAnchor="middle" fill="#DDD6FE" fontSize="11">
        TCP
      </text>
      <rect x="264" y="152" width="166" height="32" rx="6" fill="#27272A" stroke="#52525B" />
      <text x="347" y="172" textAnchor="middle" fill="#D4D4D8" fontSize="12">
        Dados
      </text>
      <text x="585" y="172" textAnchor="end" fill="#34D399" fontSize="11" fontFamily="monospace">
        PDU: Pacote
      </text>

      {/* Linha 4: Quadro */}
      <text x="28" y="225" fill="#A1A1AA" fontSize="11" fontFamily="monospace">
        Enlace (L2)
      </text>
      <rect x="96" y="204" width="46" height="32" rx="6" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" />
      <text x="119" y="224" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="600">
        ETH
      </text>
      <rect x="146" y="204" width="51" height="32" rx="6" fill="#10B981" fillOpacity="0.18" stroke="#10B981" />
      <text x="171" y="224" textAnchor="middle" fill="#A7F3D0" fontSize="11">
        IP
      </text>
      <rect x="201" y="204" width="59" height="32" rx="6" fill="#8B5CF6" fillOpacity="0.18" stroke="#8B5CF6" />
      <text x="230" y="224" textAnchor="middle" fill="#DDD6FE" fontSize="11">
        TCP
      </text>
      <rect x="264" y="204" width="166" height="32" rx="6" fill="#27272A" stroke="#52525B" />
      <text x="347" y="224" textAnchor="middle" fill="#D4D4D8" fontSize="12">
        Dados
      </text>
      <rect x="434" y="204" width="52" height="32" rx="6" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" />
      <text x="460" y="224" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="600">
        FCS
      </text>
      <text x="585" y="224" textAnchor="end" fill="#FBBF24" fontSize="11" fontFamily="monospace">
        PDU: Quadro
      </text>

      {/* Linha 5: Bits */}
      <text x="28" y="278" fill="#A1A1AA" fontSize="11" fontFamily="monospace">
        Física (L1)
      </text>
      <rect x="96" y="256" width="390" height="32" rx="6" fill="#18181B" stroke="#3F3F46" strokeDasharray="4 4" />
      <text x="291" y="276" textAnchor="middle" fill="#34D399" fontSize="12" fontFamily="monospace" letterSpacing="2">
        10110010 01001101 11100010 00101101
      </text>
      <text x="585" y="276" textAnchor="end" fill="#34D399" fontSize="11" fontFamily="monospace">
        PDU: Bits
      </text>
    </svg>
  );
}
