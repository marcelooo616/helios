import type { LessonSection } from '../../types/course';
import { questoes7_4 } from './questoes/q7_4';

export const secao7_4: LessonSection = {
  id: 'mod7-sec4',
  numero: '7.4',
  titulo: 'Métodos de Encaminhamento e Buffering de Memória',
  tempoLeituraMin: 6,
  palavrasChave: [
    'store-and-forward',
    'cut-through',
    'fast-forward',
    'fragment-free',
    'latencia',
    'crc',
    'fcs',
    'buffer por porta',
    'memoria compartilhada',
  ],
  resumoCurto:
    'Comparativo entre store-and-forward e cut-through (fast-forward e fragment-free), relação entre latência e detecção de erros, e buffering por porta vs. memória compartilhada.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Além de consultar a tabela MAC para definir a porta de saída, o switch precisa decidir em que momento do recebimento começará a retransmitir o quadro e como armazenará os quadros na memória enquanto aguardam liberação do enlace de saída. Essas escolhas determinam o equilíbrio entre latência, integridade de dados e tolerância a rajadas de tráfego.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Store-and-Forward vs. Cut-Through',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Os switches Ethernet utilizam dois métodos clássicos de encaminhamento de quadros: store-and-forward (armazena e encaminha) e cut-through (comutação direta). O método cut-through ainda se subdivide em duas variantes: fast-forward e fragment-free.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo técnico dos métodos de encaminhamento em switches',
      cabecalhos: ['Método', 'Bytes Lidos antes de Encaminhar', 'Verificação de CRC/FCS', 'Latência', 'Descarte de Runts (< 64 B)'],
      linhas: [
        [
          'Store-and-Forward (Padrão)',
          'Quadro inteiro (até o FCS)',
          'Sim — descarta qualquer quadro corrompido',
          'Maior (varia conforme o tamanho do quadro)',
          'Sim (e também descarta erros de FCS)',
        ],
        [
          'Cut-Through: Fast-Forward',
          'Apenas MAC de destino (6 bytes após Preâmbulo/SFD)',
          'Não — pode propagar quadros com erros',
          'Mínima (menor latência possível)',
          'Não — pode propagar fragmentos de colisão',
        ],
        [
          'Cut-Through: Fragment-Free',
          'Primeiros 64 bytes do quadro',
          'Não — não valida o FCS final',
          'Baixa (intermediária entre fast-forward e store-and-forward)',
          'Sim — descarta fragmentos de colisão (< 64 bytes)',
        ],
      ],
    },
    {
      tipo: 'lista',
      titulo: 'Características práticas e cenários de uso',
      itens: [
        {
          rotulo: 'Store-and-Forward',
          texto:
            'Método padrão (default) na maioria dos switches corporativos, incluindo Cisco Catalyst. Armazena o quadro inteiro no buffer, recalcula o CRC para conferir com o FCS e só encaminha quadros válidos. Também é indispensável quando as portas de entrada e saída operam em velocidades diferentes (ex.: 1 Gbps para 10 Gbps).',
        },
        {
          rotulo: 'Fast-Forward',
          texto:
            'Oferece o menor atraso possível porque inicia a transmissão assim que lê o endereço MAC de destino. Indicado apenas para ambientes de altíssimo desempenho com links de altíssima confiabilidade, como HPC e determinados data centers de baixa latência.',
        },
        {
          rotulo: 'Fragment-Free',
          texto:
            'Aguarda a chegada dos 64 primeiros bytes antes de encaminhar, pois historicamente a maioria das colisões e erros de rede ocorre dentro desse intervalo inicial. Ainda assim, erros ocorridos após o byte 64 não são detectados.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Buffering de Memória: Por Porta vs. Compartilhada',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Antes de serem transmitidos pela porta de saída, os quadros podem precisar esperar temporariamente em um buffer de memória — por exemplo, quando várias portas enviam tráfego simultaneamente para um mesmo servidor. Existem duas arquiteturas principais de alocação desse buffer:',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre as arquiteturas de buffer em switches',
      cabecalhos: ['Característica', 'Memória Baseada em Porta', 'Memória Compartilhada'],
      linhas: [
        [
          'Organização das filas',
          'Filas separadas e fixas vinculadas a cada porta física.',
          'Pool único de memória compartilhado dinamicamente por todas as portas.',
        ],
        [
          'Alocação de espaço',
          'Estática por porta; memória ociosa de uma porta não pode ser emprestada a outra.',
          'Dinâmica conforme a demanda momentânea de tráfego e tamanho dos quadros.',
        ],
        [
          'Risco de descarte por congestionamento',
          'Maior risco: se uma fila específica encher (head-of-line blocking), quadros são descartados mesmo havendo buffer livre em outras portas.',
          'Menor risco: absorve melhor rajadas assimétricas e quadros grandes entre portas de velocidades distintas.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Ao especificar switches para data centers ou ambientes com tráfego assimétrico (como múltiplos clientes gravando simultaneamente em um servidor NAS), priorize equipamentos com buffer de memória compartilhada generoso. Ele absorve microbursts de tráfego sem provocar descartes prematuros de quadros.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção à distinção exata entre as variantes de cut-through: fast-forward lê somente o MAC de destino e entrega a menor latência; fragment-free lê exatamente os primeiros 64 bytes para descartar fragmentos de colisão, mas NÃO calcula o CRC/FCS. Somente o store-and-forward armazena o quadro inteiro e verifica o FCS.',
    },
  ],
  practiceQuestions: questoes7_4,
};
