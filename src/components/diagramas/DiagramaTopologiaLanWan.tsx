/**
 * Diagrama SVG de Topologia LAN vs. WAN (Matriz, ISP/WAN e Filial/Extranet).
 */
export function DiagramaTopologiaLanWan() {
  return (
    <svg
      viewBox="0 0 680 265"
      className="h-auto w-full"
      role="img"
      aria-label="Topologia corporativa comparando duas redes locais LAN interligadas por uma WAN de provedor ISP"
    >
      <rect width="680" height="265" rx="12" fill="#111114" />

      {/* LAN Matriz */}
      <rect x="20" y="24" width="210" height="215" rx="10" fill="#16161A" stroke="#8B5CF6" strokeOpacity="0.45" />
      <text x="125" y="46" textAnchor="middle" fill="#C4B5FD" fontSize="12" fontWeight="600">
        LAN MATRIZ (Intranet)
      </text>
      <text x="125" y="62" textAnchor="middle" fill="#71717A" fontSize="10" fontFamily="monospace">
        Gestão interna • 1–10 Gbps
      </text>

      <rect x="40" y="84" width="66" height="32" rx="6" fill="#1F1F25" stroke="#3F3F46" />
      <text x="73" y="104" textAnchor="middle" fill="#E4E4E7" fontSize="11">
        Hosts
      </text>
      <rect x="142" y="84" width="68" height="32" rx="6" fill="#1F1F25" stroke="#3F3F46" />
      <text x="176" y="104" textAnchor="middle" fill="#E4E4E7" fontSize="11">
        Servidor
      </text>
      <rect x="78" y="142" width="94" height="30" rx="6" fill="#8B5CF6" fillOpacity="0.18" stroke="#8B5CF6" />
      <text x="125" y="161" textAnchor="middle" fill="#DDD6FE" fontSize="11" fontWeight="600">
        Switch L2
      </text>
      <rect x="82" y="194" width="86" height="30" rx="6" fill="#10B981" fillOpacity="0.18" stroke="#10B981" />
      <text x="125" y="213" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="600">
        Roteador R1
      </text>

      <g stroke="#52525B" strokeWidth="1.5">
        <line x1="73" y1="116" x2="108" y2="142" />
        <line x1="176" y1="116" x2="142" y2="142" />
        <line x1="125" y1="172" x2="125" y2="194" />
      </g>

      {/* WAN / ISP */}
      <ellipse cx="340" cy="145" rx="76" ry="54" fill="#18181B" stroke="#10B981" strokeDasharray="5 4" strokeWidth="1.8" />
      <text x="340" y="138" textAnchor="middle" fill="#34D399" fontSize="13" fontWeight="700">
        WAN / ISP
      </text>
      <text x="340" y="156" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="monospace">
        Longas distâncias
      </text>
      <text x="340" y="170" textAnchor="middle" fill="#71717A" fontSize="10" fontFamily="monospace">
        Múltiplos provedores
      </text>

      {/* Enlaces WAN */}
      <line x1="168" y1="209" x2="268" y2="162" stroke="#10B981" strokeWidth="2" />
      <line x1="412" y1="162" x2="512" y2="209" stroke="#10B981" strokeWidth="2" />

      {/* LAN Filial */}
      <rect x="450" y="24" width="210" height="215" rx="10" fill="#16161A" stroke="#8B5CF6" strokeOpacity="0.45" />
      <text x="555" y="46" textAnchor="middle" fill="#C4B5FD" fontSize="12" fontWeight="600">
        LAN FILIAL / EXTRANET
      </text>
      <text x="555" y="62" textAnchor="middle" fill="#71717A" fontSize="10" fontFamily="monospace">
        Cobre até 100 m (TIA-568)
      </text>

      <rect x="470" y="84" width="68" height="32" rx="6" fill="#1F1F25" stroke="#3F3F46" />
      <text x="504" y="104" textAnchor="middle" fill="#E4E4E7" fontSize="11">
        Estações
      </text>
      <rect x="572" y="84" width="68" height="32" rx="6" fill="#1F1F25" stroke="#3F3F46" />
      <text x="606" y="104" textAnchor="middle" fill="#E4E4E7" fontSize="11">
        Parceiro
      </text>
      <rect x="508" y="142" width="94" height="30" rx="6" fill="#8B5CF6" fillOpacity="0.18" stroke="#8B5CF6" />
      <text x="555" y="161" textAnchor="middle" fill="#DDD6FE" fontSize="11" fontWeight="600">
        Switch L2
      </text>
      <rect x="512" y="194" width="86" height="30" rx="6" fill="#10B981" fillOpacity="0.18" stroke="#10B981" />
      <text x="555" y="213" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="600">
        Roteador R2
      </text>

      <g stroke="#52525B" strokeWidth="1.5">
        <line x1="504" y1="116" x2="538" y2="142" />
        <line x1="606" y1="116" x2="572" y2="142" />
        <line x1="555" y1="172" x2="555" y2="194" />
      </g>
    </svg>
  );
}
