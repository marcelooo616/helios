import type { LessonSection } from '../../types/course';

export const secao1_4: LessonSection = {
  id: 'mod1-sec4',
  numero: '1.4',
  titulo: 'Tipos Comuns de Redes',
  tempoLeituraMin: 6,
  palavrasChave: [
    'lan',
    'wan',
    'tia-568',
    'intranet',
    'extranet',
    'internet',
    'ietf',
    'icann',
    'iab',
    'isp',
  ],
  resumoCurto:
    'Diferenças entre LAN e WAN, escopo de acesso entre Intranet, Extranet e Internet, e órgãos de governança.',
  blocos: [
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'LAN vs. WAN',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'LAN (Local Area Network)',
          texto:
            'Cobre uma área geográfica pequena (escritório, prédio, campus), limitada tipicamente a 100 metros por segmento de cabo par trançado segundo a norma TIA-568. É administrada por uma única organização e oferece altas velocidades (100 Mbps, 1 Gbps, 10 Gbps).',
        },
        {
          rotulo: 'WAN (Wide Area Network)',
          texto:
            'Interconecta várias LANs separadas geograficamente (cidades, estados, países). É administrada por um ou mais provedores de serviço (ISPs) e historicamente opera com velocidades mais baixas e maior latência que uma LAN.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Internet, Intranet e Extranet',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo de acesso e finalidade entre Intranet, Extranet e Internet',
      cabecalhos: ['Rede', 'Quem acessa', 'Característica Principal'],
      linhas: [
        [
          'Intranet',
          'Apenas colaboradores internos autorizados.',
          'Coleção privada de LANs/WANs dentro da organização.',
        ],
        [
          'Extranet',
          'Parceiros externos autorizados (fornecedores, clientes, terceirizados).',
          'Acesso controlado e seguro a recursos específicos da rede interna.',
        ],
        [
          'Internet',
          'Público geral (domínio público).',
          'Rede global de LANs e WANs interconectadas; não pertence a nenhuma entidade única.',
        ],
      ],
    },
    {
      tipo: 'diagrama',
      diagramaId: 'topologia-lan-wan',
      titulo: 'Topologia LAN vs. WAN (Intranet, WAN/ISP e Extranet)',
      legenda:
        'A LAN opera sob gestão interna com altas taxas de transferência; a WAN interliga unidades geograficamente distantes por meio de provedores de serviço (ISPs).',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Órgãos de Governança da Internet',
      texto:
        'A padronização e coordenação global envolvem entidades como IETF (padrões técnicos e RFCs), ICANN (nomes de domínio e endereços IP) e IAB (arquitetura da Internet).',
    },
  ],
  practiceQuestions: [],
};
