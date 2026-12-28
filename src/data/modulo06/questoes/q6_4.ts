import type { CesgranrioQuestion } from '../../../types/course';

export const questoes6_4: CesgranrioQuestion[] = [
  {
    id: 'q6_4_1',
    topicTag: 'Formato e Campos do Quadro de Enlace de Dados',
    sectionId: 'mod6-sec4',
    difficulty: 'Média',
    statement:
      'Um analista de suporte está analisando a captura de tráfego na camada de enlace e precisa explicar a estrutura básica compartilhada por diferentes protocolos de camada 2 ao encapsular um pacote da camada 3.\n\nAs três partes estruturais principais de um quadro (frame) de enlace de dados são:',
    options: [
      {
        letter: 'A',
        text: 'Preâmbulo físico, endereço IPv4 de destino e porta TCP de origem.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Mistura um campo físico com informações das camadas 3 (IP) e 4 (TCP), em vez das três partes estruturais do quadro.',
      },
      {
        letter: 'B',
        text: 'Segmento TCP, cabeçalho IP e sequência de bits brutos de rádio.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Descreve elementos de transporte, rede e camada física, não a divisão estrutural do quadro de camada 2.',
      },
      {
        letter: 'C',
        text: 'Cabeçalho, área de dados (payload) e trailer de detecção de erros.',
      },
      {
        letter: 'D',
        text: 'Cabeçalho lógico, tabela ARP e campo de roteamento dinâmico.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Tabela ARP e roteamento são estruturas internas de nós de rede, não partes que compõem um quadro transmitido.',
      },
      {
        letter: 'E',
        text: 'Campo de tipo, tabela MAC do switch e confirmação de sessão.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O campo tipo integra o cabeçalho, mas tabela MAC reside no switch e confirmação de sessão não compõe o quadro L2.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Embora cada protocolo L2 defina campos específicos, todo quadro de enlace de dados segue a estrutura geral dividida em cabeçalho (endereçamento e controle), dados (pacote L3 encapsulado) e trailer (detecção de erros).',
  },
  {
    id: 'q6_4_2',
    topicTag: 'Formato e Campos do Quadro de Enlace de Dados',
    sectionId: 'mod6-sec4',
    difficulty: 'Fácil',
    statement:
      'Ao receber um quadro pela interface Ethernet, o dispositivo precisa verificar rapidamente se algum bit foi corrompido durante o tráfego pelo cabo de rede antes de encaminhar o pacote IP à camada superior.\n\nO campo genérico do quadro de camada 2 responsável por essa verificação fica localizado no:',
    options: [
      {
        letter: 'A',
        text: 'Trailer, contendo o mecanismo de detecção de erros do quadro.',
      },
      {
        letter: 'B',
        text: 'Campo de tipo, que indica qual protocolo L3 está encapsulado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O campo de tipo identifica o protocolo da camada 3 (como IPv4 ou IPv6), não realiza detecção de erros.',
      },
      {
        letter: 'C',
        text: 'Campo de endereçamento, que registra a origem e o destino local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O campo de endereçamento identifica as interfaces L2 de origem e destino, não verifica corrupção de bits.',
      },
      {
        letter: 'D',
        text: 'Campo de controle, que regula o controle de fluxo entre portas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O controle de fluxo evita sobrecarga no receptor, mas a checagem de integridade do quadro reside no trailer.',
      },
      {
        letter: 'E',
        text: 'Payload, que transporta somente os dados brutos da aplicação.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O payload carrega o pacote da camada superior encapsulado; o cálculo de detecção de erros é adicionado no trailer.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A camada de enlace insere um trailer ao final do quadro contendo o mecanismo de detecção de erros (como o FCS). Se o quadro chegar corrompido, ele é descartado pela interface receptora.',
  },
  {
    id: 'q6_4_3',
    topicTag: 'Formato e Campos do Quadro de Enlace de Dados',
    sectionId: 'mod6-sec4',
    difficulty: 'Média',
    statement:
      'Um roteador recebe um quadro encapsulado em enlace local contendo um pacote da camada de rede. Para processar corretamente o quadro, a NIC consulta o campo genérico chamado Tipo (Type) no cabeçalho.\n\nA finalidade específica desse campo Tipo é:',
    options: [
      {
        letter: 'A',
        text: 'Delimitar o encerramento exato da sequência de bits do quadro no meio.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Delimitar o encerramento do quadro é papel do campo delimitador de fim de quadro, e não do campo Tipo.',
      },
      {
        letter: 'B',
        text: 'Evitar que um transmissor rápido sobrecarregue o buffer do receptor.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Essa descrição corresponde ao controle de fluxo, associado ao campo de controle do quadro.',
      },
      {
        letter: 'C',
        text: 'Substituir o endereço MAC de destino quando o enlace for ponto a ponto.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O campo Tipo não substitui endereçamento físico; ele identifica o protocolo de camada superior encapsulado.',
      },
      {
        letter: 'D',
        text: 'Identificar qual protocolo de camada 3 está encapsulado na área de dados.',
      },
      {
        letter: 'E',
        text: 'Informar o número da sala e do rack onde o switch intermediário está.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Localização física pertence à documentação da topologia física, nunca a um campo de cabeçalho de quadro.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O campo Tipo (Type) no cabeçalho do quadro de camada 2 identifica qual protocolo de camada 3 (por exemplo, IPv4 ou IPv6) está encapsulado na área de dados, permitindo que o receptor o entregue ao processo correto.',
  },
];
