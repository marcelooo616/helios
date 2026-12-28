import type { LessonSection } from '../../types/course';
import { questoes4_3 } from './questoes/q4_3';

export const secao4_3: LessonSection = {
  id: 'mod4-sec3',
  numero: '4.3',
  titulo: 'Cabeamento de Cobre (UTP, STP e Coaxial)',
  tempoLeituraMin: 6,
  palavrasChave: [
    'cobre',
    'utp',
    'stp',
    'coaxial',
    'rj-45',
    'emi',
    'rfi',
    'crosstalk',
    'diafonia',
    'atenuacao',
    'aterramento',
    'cancelamento',
  ],
  resumoCurto:
    'Características, limitações físicas e métodos de mitigação de interferências em cabos UTP, STP e coaxial.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O cobre é o meio mais utilizado em redes locais pelo custo-benefício, facilidade de instalação e baixa resistência à corrente elétrica. Suas principais limitações são atenuação por distância, interferência eletromagnética/radiofrequência (EMI/RFI) e diafonia (crosstalk / linha cruzada).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Tipos de Cabos de Cobre',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'UTP (Par Trançado Não Blindado)',
          texto:
            'Mais comum em LANs, possui 4 pares com código de cores e conector RJ-45. Sem blindagem física, mitiga interferências usando duas técnicas: cancelamento e variação de torções.',
        },
        {
          rotulo: 'UTP — Cancelamento',
          texto:
            'Os dois fios do mesmo circuito geram campos eletromagnéticos opostos que se anulam.',
        },
        {
          rotulo: 'UTP — Variação de torções',
          texto:
            'Cada par tem uma quantidade diferente de voltas por distância para reduzir o crosstalk.',
        },
        {
          rotulo: 'STP (Par Trançado Blindado)',
          texto:
            'Possui blindagem metálica geral e individual por par, oferecendo maior proteção contra ruídos. É mais caro, mais difícil de instalar e exige conectores blindados e aterramento adequado (sem aterramento, a blindagem age como antena e piora a interferência).',
        },
        {
          rotulo: 'Cabo Coaxial',
          texto:
            'Usado em conexões de antenas wireless e internet a cabo. Composto por condutor interno de cobre, isolador plástico, malha/folha metálica (que atua como segundo fio do circuito e blindagem) e capa externa.',
        },
      ],
    },
  ],
  practiceQuestions: questoes4_3,
};
