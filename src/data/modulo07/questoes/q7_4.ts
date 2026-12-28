import type { CesgranrioQuestion } from '../../../types/course';

export const questoes7_4: CesgranrioQuestion[] = [
  {
    id: 'q7_4_1',
    topicTag: 'Métodos de Encaminhamento e Buffering de Memória',
    sectionId: 'mod7-sec4',
    difficulty: 'Média',
    statement:
      'Um arquiteto de redes avalia métodos de encaminhamento para um switch corporativo de camada de acesso onde a integridade dos dados e a prevenção da propagação de quadros corrompidos são prioritárias.\n\nO método padrão da maioria dos switches modernos que atende plenamente a esse requisito é:',
    options: [
      {
        letter: 'A',
        text: 'Fast-forward, que inicia o envio logo após ler o MAC de destino e valida o FCS ao final.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O fast-forward realmente inicia após ler o MAC de destino, mas não realiza validação de FCS/CRC.',
      },
      {
        letter: 'B',
        text: 'Fragment-free, que armazena todo o quadro e descarta qualquer erro de CRC antes de enviar.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O fragment-free lê apenas os 64 primeiros bytes e não valida o CRC completo; quem faz isso é o store-and-forward.',
      },
      {
        letter: 'C',
        text: 'Store-and-forward, que recebe o quadro inteiro e valida o CRC antes de encaminhar.',
      },
      {
        letter: 'D',
        text: 'Cut-through puro, que calcula o CRC em tempo real e cancela o quadro antes do último byte.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Não existe cancelamento retroativo de bytes já transmitidos no meio físico em cut-through; ele propaga quadros com erro.',
      },
      {
        letter: 'E',
        text: 'Fast-forward, que aguarda exatamente 64 bytes para eliminar todos os erros de camada 2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A leitura dos 64 primeiros bytes pertence ao fragment-free, e ainda assim não elimina erros ocorridos após o byte 64.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O método store-and-forward (padrão em switches Catalyst e na maioria dos fabricantes) armazena o quadro inteiro, recalcula o CRC comparando-o com o FCS e descarta quadros corrompidos antes de encaminhá-los.',
  },
  {
    id: 'q7_4_2',
    topicTag: 'Métodos de Encaminhamento e Buffering de Memória',
    sectionId: 'mod7-sec4',
    difficulty: 'Média',
    statement:
      'Em um ambiente de computação de alto desempenho com switches configurados para comutação cut-through, o operador compara as variantes fast-forward e fragment-free.\n\nA diferença técnica precisa entre essas duas variantes é que o:',
    options: [
      {
        letter: 'A',
        text: 'Fast-forward valida o campo FCS inteiro, enquanto o fragment-free não valida.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Nenhuma das duas variantes de cut-through valida o campo FCS completo ao final do quadro.',
      },
      {
        letter: 'B',
        text: 'Fragment-free lê os primeiros 64 bytes para descartar fragmentos de colisão, ao contrário do fast-forward.',
      },
      {
        letter: 'C',
        text: 'Fragment-free apresenta latência menor que o fast-forward por ignorar o MAC de destino.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O fast-forward tem a menor latência possível; o fragment-free aguarda 64 bytes e possui latência ligeiramente superior.',
      },
      {
        letter: 'D',
        text: 'Fast-forward lê os primeiros 64 bytes, enquanto o fragment-free lê apenas 6 bytes de destino.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte a quantidade de bytes lidos por cada variante: fast-forward lê o MAC de destino (6 bytes) e fragment-free lê 64 bytes.',
      },
      {
        letter: 'E',
        text: 'Fragment-free aguarda os primeiros 1.518 bytes antes de decidir o encaminhamento do quadro.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O valor de 1.518 bytes é o tamanho máximo de um quadro Ethernet padrão, não o limite de leitura do fragment-free (64 bytes).',
      },
    ],
    correctLetter: 'B',
    justification:
      'No modo cut-through, fast-forward encaminha assim que lê o endereço MAC de destino (menor latência), enquanto fragment-free aguarda os primeiros 64 bytes para filtrar fragmentos de colisão (runts), sem validar o FCS.',
  },
  {
    id: 'q7_4_3',
    topicTag: 'Métodos de Encaminhamento e Buffering de Memória',
    sectionId: 'mod7-sec4',
    difficulty: 'Difícil',
    statement:
      'Um data center opera com tráfego fortemente assimétrico, no qual dez servidores de aplicação enviam rajadas simultâneas de quadros grandes para um único enlace de armazenamento.\n\nSobre as arquiteturas de buffering de memória em switches nesse cenário, é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'O buffer por porta aloca memória dinamicamente de portas ociosas para evitar bloqueios.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A alocação dinâmica a partir de um pool comum é característica da memória compartilhada, não do buffer baseado em porta.',
      },
      {
        letter: 'B',
        text: 'O buffer por porta elimina qualquer risco de descarte quando uma fila específica atinge sua capacidade.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'No buffer por porta há maior risco de descarte justamente porque cada porta só dispõe de sua fila fixa dedicada.',
      },
      {
        letter: 'C',
        text: 'A memória compartilhada reserva exatamente a mesma cota estática e isolada para cada interface.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Descreve a arquitetura baseada em porta; na memória compartilhada o espaço é dinâmico e dividido conforme a demanda.',
      },
      {
        letter: 'D',
        text: 'A memória compartilhada reduz descartes ao permitir uso dinâmico do buffer livre por portas congestionadas.',
      },
      {
        letter: 'E',
        text: 'O buffer de memória é dispensável em switches que encaminham quadros entre portas de 1 Gbps e 10 Gbps.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Diferenças de velocidade entre portas de entrada e saída tornam o buffering ainda mais necessário para reter quadros.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Na arquitetura de memória compartilhada, todas as portas acessam um pool comum alocado dinamicamente, permitindo que uma porta congestionada aproveite memória ociosa de outras interfaces e reduzindo descartes em rajadas assimétricas.',
  },
];
