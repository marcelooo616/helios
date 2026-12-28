import type { LessonSection } from '../../types/course';
import { questoes3_3 } from './questoes/q3_3';

export const secao3_3: LessonSection = {
  id: 'mod3-sec3',
  numero: '3.3',
  titulo: 'Organizações de Padrões Abertos',
  tempoLeituraMin: 5,
  palavrasChave: [
    'padroes abertos',
    'interoperabilidade',
    'isoc',
    'iab',
    'ietf',
    'rfcs',
    'irtf',
    'icann',
    'iana',
    'ieee',
    '802.11',
    'tia',
    'eia',
    'itu',
  ],
  resumoCurto:
    'Papel dos padrões abertos para interoperabilidade e competências de ISOC, IAB, IETF, IRTF, ICANN/IANA, IEEE, TIA/EIA e ITU.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Padrões abertos garantem interoperabilidade (equipamentos de marcas diferentes funcionando juntos) e estimulam a concorrência.',
    },
    {
      tipo: 'tabela',
      legenda: 'Principais organizações de padrões abertos e suas atribuições',
      cabecalhos: ['Organização', 'Foco Principal'],
      linhas: [
        [
          'Internet Society (ISOC)',
          'Promove o desenvolvimento aberto e a evolução global da Internet.',
        ],
        [
          'IAB',
          'Comitê responsável pelo gerenciamento e arquitetura geral dos padrões da Internet.',
        ],
        [
          'IETF',
          'Desenvolve e atualiza protocolos da Internet e TCP/IP por meio dos documentos RFCs.',
        ],
        ['IRTF', 'Focado em pesquisa e desenvolvimento de padrões de longo prazo.'],
        [
          'ICANN / IANA',
          'Coordenam a alocação de endereços IP, nomes de domínio (DNS) e identificadores/portas (IANA opera sob a ICANN).',
        ],
        [
          'IEEE',
          'Padrões implementados em hardware na camada de acesso à rede, como Wi-Fi (802.11).',
        ],
        [
          'TIA / EIA',
          'Padrões de telecomunicações, VoIP, satélite e conectores físicos (ex.: RJ-45).',
        ],
        [
          'ITU',
          'Uma das mais antigas organizações; padrões para IPTV, banda larga e compactação de vídeo.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Cesgranrio adora trocar as atribuições entre IETF (RFCs e protocolos TCP/IP), ICANN/IANA (alocação de IPs e domínios) e IEEE (padrões 802.x como Ethernet e Wi-Fi).',
    },
  ],
  practiceQuestions: questoes3_3,
};
