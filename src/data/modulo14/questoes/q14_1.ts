import type { CesgranrioQuestion } from '../../../types/course';

export const questoes14_1: CesgranrioQuestion[] = [
  {
    id: 'q14_1_1',
    topicTag: 'Papel da Camada de Transporte e Multiplexação',
    sectionId: 'mod14-sec1',
    difficulty: 'Fácil',
    statement:
      'Em uma estação de trabalho conectada a uma rede corporativa, um analista mantém abertas simultaneamente três abas de navegador, uma sessão SSH com um roteador e um cliente de e-mail, todos trafegando pela mesma interface Ethernet.\n\nA camada responsável por rastrear cada conversa de forma individual e entregar os dados recebidos à aplicação correta no host de destino é a Camada de:',
    options: [
      {
        letter: 'A',
        text: 'Rede, por meio do roteamento de pacotes entre sub-redes distintas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A Camada de Rede entrega pacotes host a host usando endereços IP, sem distinguir aplicações.',
      },
      {
        letter: 'B',
        text: 'Transporte, por meio de números de porta e multiplexação de fluxos.',
      },
      {
        letter: 'C',
        text: 'Enlace de Dados, por meio da tabela de endereços MAC do switch.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A Camada de Enlace opera quadro a quadro no segmento local usando endereços MAC.',
      },
      {
        letter: 'D',
        text: 'Física, por meio da modulação dos sinais elétricos no cabo UTP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A Camada Física transmite apenas bits brutos no meio físico, sem noção de aplicações.',
      },
      {
        letter: 'E',
        text: 'Acesso à Rede, por meio do encapsulamento de quadros Ethernet.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O encapsulamento Ethernet atua no enlace local, não no rastreamento lógico de aplicações.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A Camada de Transporte (Camada 4) estabelece comunicação lógica processo a processo entre hosts, utilizando números de porta para rastrear conversas individuais e multiplexar diferentes aplicações no mesmo enlace.',
  },
  {
    id: 'q14_1_2',
    topicTag: 'Papel da Camada de Transporte e Multiplexação',
    sectionId: 'mod14-sec1',
    difficulty: 'Média',
    statement:
      'Durante o download de um arquivo extenso de backup pela intranet, outros usuários na mesma estação continuam realizando consultas DNS e chamadas VoIP sem que o enlace fique bloqueado até o fim da transferência do arquivo.\n\nEsse compartilhamento simultâneo do meio de comunicação entre diferentes fluxos de dados é viabilizado diretamente pela combinação de:',
    options: [
      {
        letter: 'A',
        text: 'Endereçamento físico MAC e tabela ARP no roteador de borda.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'MAC e ARP resolvem endereçamento local na Camada 2 e não segmentam nem intercalam fluxos de aplicação.',
      },
      {
        letter: 'B',
        text: 'Fragmentação obrigatória na Camada Física e criptografia simétrica.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A Camada Física não realiza fragmentação de dados e a criptografia não viabiliza multiplexação.',
      },
      {
        letter: 'C',
        text: 'Roteamento estático no protocolo IP e envio em bloco contínuo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O envio em bloco contínuo sem divisão monopolizaria o enlace em vez de permitir intercalação.',
      },
      {
        letter: 'D',
        text: 'Segmentação dos dados em blocos menores e multiplexação de conversas.',
      },
      {
        letter: 'E',
        text: 'Confirmação de entrega na Camada 3 e controle de acesso ao meio.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O protocolo IP (Camada 3) é de melhor esforço e não executa confirmação de entrega.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Ao segmentar grandes volumes de dados em blocos menores, a Camada de Transporte permite intercalar (multiplexar) segmentos de múltiplas conversas no mesmo enlace físico, além de reduzir o custo de retransmissão em caso de erro.',
  },
  {
    id: 'q14_1_3',
    topicTag: 'Papel da Camada de Transporte e Multiplexação',
    sectionId: 'mod14-sec1',
    difficulty: 'Média',
    statement:
      'Ao comparar as responsabilidades das camadas do modelo TCP/IP durante uma aula de revisão para a equipe de operações, um engenheiro de redes listou diversas atribuições da Camada de Transporte.\n\nTodas as atribuições a seguir pertencem à Camada de Transporte, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Selecionar o melhor caminho entre redes distintas usando tabelas de roteamento.',
      },
      {
        letter: 'B',
        text: 'Dividir os dados recebidos da aplicação em segmentos gerenciáveis.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A segmentação de dados de aplicação é uma responsabilidade clássica da Camada de Transporte.',
      },
      {
        letter: 'C',
        text: 'Remontar os segmentos recebidos no host de destino antes de entregá-los.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A remontagem dos segmentos no destino faz parte das funções essenciais da Camada 4.',
      },
      {
        letter: 'D',
        text: 'Adicionar informações de cabeçalho que identifiquem a aplicação destino.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A adição de cabeçalhos com números de porta é responsabilidade direta da Camada de Transporte.',
      },
      {
        letter: 'E',
        text: 'Manter o rastreamento independente de múltiplas conversas simultâneas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O rastreamento individual de conversas é exatamente uma das atribuições da Camada 4.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A seleção do melhor caminho entre redes distintas com base em tabelas de roteamento é função exclusiva da Camada de Rede (Camada 3 / protocolo IP), e não da Camada de Transporte.',
  },
];
