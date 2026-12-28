import type { LessonSection } from '../../types/course';
import { questoes2_6 } from './questoes/q2_6';

export const secao2_6: LessonSection = {
  id: 'mod2-sec6',
  numero: '2.6',
  titulo: 'Portas, Meios Físicos e Endereçamento IP',
  tempoLeituraMin: 5,
  palavrasChave: [
    'meio fisico',
    'ipv4',
    'ipv6',
    '32 bits',
    '128 bits',
    'mascara de sub-rede',
    'gateway padrao',
    'default gateway',
  ],
  resumoCurto:
    'Critérios de escolha do meio físico, comparativo técnico entre IPv4 e IPv6, máscara de sub-rede e gateway padrão.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A escolha do meio físico (par trançado de cobre, fibra óptica, coaxial ou wireless) depende de quatro critérios técnicos: distância máxima do sinal, ambiente de instalação, velocidade/volume de dados e custo.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'IPv4 vs. IPv6',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo estrutural entre endereçamento IPv4 e IPv6',
      cabecalhos: ['Característica', 'IPv4', 'IPv6'],
      linhas: [
        ['Tamanho', '32 bits', '128 bits'],
        [
          'Notação',
          'Decimal pontuada (4 octetos de 0 a 255)',
          'Hexadecimal (grupos de 4 dígitos separados por dois pontos :)',
        ],
        ['Case-sensitive', 'Não se aplica', 'Não diferencia maiúsculas de minúsculas'],
        [
          'Componentes no Host',
          'Endereço IP + Máscara de Sub-rede + Gateway Padrão',
          'Endereço IPv6 + Prefixo + Gateway Padrão',
        ],
      ],
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Máscara de Sub-rede',
          texto: 'Define qual parte do endereço identifica a rede e qual parte identifica o host.',
        },
        {
          rotulo: 'Gateway Padrão (Default Gateway)',
          texto:
            'É o endereço IP do roteador usado pelo host para alcançar redes remotas (incluindo a Internet).',
        },
      ],
    },
  ],
  practiceQuestions: questoes2_6,
};
