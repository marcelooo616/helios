/**
 * Diagrama SVG demonstrando que IP permanece fixo ponta a ponta enquanto MAC muda a cada salto.
 */
export function DiagramaFluxoIpMac() {
  return (
    <svg
      viewBox="0 0 680 280"
      className="h-auto w-full"
      role="img"
      aria-label="Fluxo de pacote IP de PC1 até Servidor atravessando R1 e R2: endereços IP permanecem fixos enquanto endereços MAC mudam a cada salto"
    >
      <rect width="680" height="280" rx="12" fill="#111114" />
      <text x="340" y="26" textAnchor="middle" fill="#A1A1AA" fontSize="12" fontWeight="600">
        COMPORTAMENTO POR SALTO: IP FIXO (CAMADA 3) VS. MAC LOCAL (CAMADA 2)
      </text>

      {/* Dispositivos */}
      <g>
        <rect x="24" y="54" width="112" height="52" rx="8" fill="#18181B" stroke="#3F3F46" />
        <text x="80" y="76" textAnchor="middle" fill="#F4F4F5" fontSize="12" fontWeight="600">
          PC1 (Origem)
        </text>
        <text x="80" y="94" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
          192.168.1.110 | AA
        </text>

        <rect x="210" y="54" width="96" height="52" rx="8" fill="#18181B" stroke="#8B5CF6" />
        <text x="258" y="76" textAnchor="middle" fill="#DDD6FE" fontSize="12" fontWeight="600">
          Roteador R1
        </text>
        <text x="258" y="94" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
          11 ← | → 22
        </text>

        <rect x="374" y="54" width="96" height="52" rx="8" fill="#18181B" stroke="#8B5CF6" />
        <text x="422" y="76" textAnchor="middle" fill="#DDD6FE" fontSize="12" fontWeight="600">
          Roteador R2
        </text>
        <text x="422" y="94" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
          33 ← | → 44
        </text>

        <rect x="536" y="54" width="120" height="52" rx="8" fill="#18181B" stroke="#10B981" />
        <text x="596" y="76" textAnchor="middle" fill="#F4F4F5" fontSize="12" fontWeight="600">
          Servidor Web
        </text>
        <text x="596" y="94" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
          172.16.1.99 | FF
        </text>
      </g>

      {/* Enlaces */}
      <g stroke="#52525B" strokeWidth="2">
        <line x1="136" y1="80" x2="210" y2="80" />
        <line x1="306" y1="80" x2="374" y2="80" />
        <line x1="470" y1="80" x2="536" y2="80" />
      </g>

      {/* Quadros por salto (MAC muda) */}
      <g>
        <rect x="112" y="130" width="126" height="46" rx="7" fill="#8B5CF6" fillOpacity="0.14" stroke="#8B5CF6" strokeOpacity="0.6" />
        <text x="175" y="149" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontWeight="600">
          Salto 1 (MAC L2)
        </text>
        <text x="175" y="166" textAnchor="middle" fill="#F4F4F5" fontSize="11" fontFamily="monospace">
          Orig: AA → Dest: 11
        </text>

        <rect x="277" y="130" width="126" height="46" rx="7" fill="#8B5CF6" fillOpacity="0.14" stroke="#8B5CF6" strokeOpacity="0.6" />
        <text x="340" y="149" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontWeight="600">
          Salto 2 (MAC L2)
        </text>
        <text x="340" y="166" textAnchor="middle" fill="#F4F4F5" fontSize="11" fontFamily="monospace">
          Orig: 22 → Dest: 33
        </text>

        <rect x="442" y="130" width="126" height="46" rx="7" fill="#8B5CF6" fillOpacity="0.14" stroke="#8B5CF6" strokeOpacity="0.6" />
        <text x="505" y="149" textAnchor="middle" fill="#C4B5FD" fontSize="10" fontWeight="600">
          Salto 3 (MAC L2)
        </text>
        <text x="505" y="166" textAnchor="middle" fill="#F4F4F5" fontSize="11" fontFamily="monospace">
          Orig: 44 → Dest: FF
        </text>
      </g>

      {/* Barra contínua de Camada 3 (IP fixo) */}
      <rect x="24" y="204" width="632" height="48" rx="8" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeOpacity="0.65" />
      <text x="340" y="224" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="700">
        CABEÇALHO DE CAMADA 3 (IP) — INALTERADO DE PONTA A PONTA
      </text>
      <text x="340" y="242" textAnchor="middle" fill="#E4E4E7" fontSize="12" fontFamily="monospace">
        IP Origem: 192.168.1.110  →  IP Destino: 172.16.1.99
      </text>
    </svg>
  );
}
