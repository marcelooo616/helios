/**
 * Diagrama SVG comparativo entre Modelo OSI (7 camadas) e Modelo TCP/IP (4 camadas).
 */
export function DiagramaOsiTcpIp() {
  const camadasOsi = [
    { num: '7', nome: 'Aplicação', cor: '#8B5CF6' },
    { num: '6', nome: 'Apresentação', cor: '#8B5CF6' },
    { num: '5', nome: 'Sessão', cor: '#8B5CF6' },
    { num: '4', nome: 'Transporte', cor: '#A78BFA' },
    { num: '3', nome: 'Rede', cor: '#10B981' },
    { num: '2', nome: 'Enlace de Dados', cor: '#34D399' },
    { num: '1', nome: 'Física', cor: '#34D399' },
  ];

  const camadasTcp = [
    { nome: 'Aplicação', sub: 'HTTP, DNS, DHCP, SSH', y: 46, h: 122, cor: '#8B5CF6' },
    { nome: 'Transporte', sub: 'TCP, UDP', y: 178, h: 36, cor: '#A78BFA' },
    { nome: 'Internet', sub: 'IPv4, IPv6, ICMP', y: 222, h: 36, cor: '#10B981' },
    { nome: 'Acesso à Rede', sub: 'Ethernet, Wi-Fi, Bits', y: 266, h: 78, cor: '#34D399' },
  ];

  return (
    <svg
      viewBox="0 0 680 366"
      className="h-auto w-full"
      role="img"
      aria-label="Comparação entre as 7 camadas do Modelo OSI e as 4 camadas do Modelo TCP/IP"
    >
      <rect width="680" height="366" rx="12" fill="#111114" />
      <text x="155" y="28" textAnchor="middle" fill="#A1A1AA" fontSize="12" fontWeight="600">
        MODELO OSI (7 CAMADAS)
      </text>
      <text x="515" y="28" textAnchor="middle" fill="#A1A1AA" fontSize="12" fontWeight="600">
        MODELO TCP/IP (4 CAMADAS)
      </text>

      {camadasOsi.map((c, idx) => {
        const y = 46 + idx * 44;
        return (
          <g key={c.num}>
            <rect
              x="28"
              y={y}
              width="254"
              height="36"
              rx="7"
              fill="#18181B"
              stroke={c.cor}
              strokeOpacity="0.45"
            />
            <rect x="34" y={y + 6} width="26" height="24" rx="5" fill={c.cor} fillOpacity="0.18" />
            <text
              x="47"
              y={y + 22}
              textAnchor="middle"
              fill={c.cor}
              fontSize="12"
              fontFamily="monospace"
              fontWeight="700"
            >
              {c.num}
            </text>
            <text x="72" y={y + 22} fill="#F4F4F5" fontSize="13" fontWeight="500">
              {c.nome}
            </text>
          </g>
        );
      })}

      {/* Conexões de mapeamento */}
      <g stroke="#52525B" strokeWidth="1.5" fill="none">
        <path d="M286 64 C325 64 325 107 368 107" />
        <path d="M286 108 L368 107" />
        <path d="M286 152 C325 152 325 107 368 107" />
        <path d="M286 196 L368 196" stroke="#A78BFA" />
        <path d="M286 240 L368 240" stroke="#10B981" />
        <path d="M286 284 C325 284 325 305 368 305" stroke="#34D399" />
        <path d="M286 328 C325 328 325 305 368 305" stroke="#34D399" />
      </g>

      {camadasTcp.map((c) => (
        <g key={c.nome}>
          <rect
            x="374"
            y={c.y}
            width="278"
            height={c.h}
            rx="8"
            fill="#18181B"
            stroke={c.cor}
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          <text
            x="513"
            y={c.y + c.h / 2 - 2}
            textAnchor="middle"
            fill="#F4F4F5"
            fontSize="13"
            fontWeight="600"
          >
            {c.nome}
          </text>
          <text
            x="513"
            y={c.y + c.h / 2 + 15}
            textAnchor="middle"
            fill="#A1A1AA"
            fontSize="11"
            fontFamily="monospace"
          >
            {c.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}
