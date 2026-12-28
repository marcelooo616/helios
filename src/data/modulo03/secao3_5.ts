import type { LessonSection } from '../../types/course';
import { questoes3_5 } from './questoes/q3_5';

export const secao3_5: LessonSection = {
  id: 'mod3-sec5',
  numero: '3.5',
  titulo: 'Encapsulamento, Desencapsulamento e PDUs',
  tempoLeituraMin: 5,
  palavrasChave: [
    'segmentacao',
    'multiplexacao',
    'encapsulamento',
    'desencapsulamento',
    'pdu',
    'dados',
    'segmento',
    'pacote',
    'quadro',
    'bits',
    'trailer',
  ],
  resumoCurto:
    'Segmentação e multiplexação, fluxo de encapsulamento e desencapsulamento e nomes das PDUs por camada.',
  blocos: [
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Segmentação e Multiplexação',
          texto:
            'Dividir os dados em segmentos permite que múltiplos fluxos de aplicações diferentes compartilhem o mesmo meio simultaneamente (multiplexação), aumentando a eficiência da banda. O protocolo TCP rotula cada segmento para que sejam remontados na ordem correta no destino.',
        },
        {
          rotulo: 'Encapsulamento (de cima para baixo)',
          texto:
            'Na origem, cada camada adiciona seu próprio cabeçalho (e trailer, no enlace) aos dados recebidos da camada superior.',
        },
        {
          rotulo: 'Desencapsulamento (de baixo para cima)',
          texto:
            'No destino, cada camada remove seu cabeçalho correspondente e entrega o conteúdo à camada acima até chegar à aplicação.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Nomes das PDUs (Protocol Data Units) por Camada',
    },
    {
      tipo: 'lista',
      itens: [
        { rotulo: 'Aplicação', texto: 'Dados' },
        { rotulo: 'Transporte', texto: 'Segmento' },
        { rotulo: 'Rede / Internet', texto: 'Pacote' },
        { rotulo: 'Enlace de Dados', texto: 'Quadro (possui cabeçalho e trailer)' },
        { rotulo: 'Física', texto: 'Bits' },
      ],
    },
    {
      tipo: 'diagrama',
      diagramaId: 'encapsulamento-pdus',
      titulo: 'Encapsulamento e Nomes das PDUs por Camada',
      legenda:
        'Na origem, cada camada adiciona seu cabeçalho (e o trailer FCS no Enlace) de cima para baixo: Dados → Segmento → Pacote → Quadro → Bits.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A sequência Dados → Segmento → Pacote → Quadro → Bits é uma das questões mais recorrentes em provas de redes da Cesgranrio.',
    },
  ],
  practiceQuestions: questoes3_5,
};
