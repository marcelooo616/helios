import type { CesgranrioQuestion } from '../../../types/course';

export const questoes14_4: CesgranrioQuestion[] = [
  {
    id: 'q14_4_1',
    topicTag: 'Processo de Comunicação TCP: Handshake, Flags e Encerramento',
    sectionId: 'mod14-sec4',
    difficulty: 'Fácil',
    statement:
      'Antes de iniciar a transferência de dados de uma aplicação web, o protocolo TCP estabelece uma sessão formal entre cliente e servidor por meio do Three-Way Handshake.\n\nA sequência correta de flags TCP trocadas nas três etapas do estabelecimento de conexão é:',
    options: [
      {
        letter: 'A',
        text: 'FIN (cliente -> servidor), ACK (servidor -> cliente) e FIN (cliente -> servidor).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A flag FIN pertence ao encerramento da sessão TCP, e não ao estabelecimento inicial.',
      },
      {
        letter: 'B',
        text: 'SYN (cliente -> servidor), SYN (servidor -> cliente) e RST (cliente -> servidor).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'A segunda etapa exige SYN e ACK combinados, e a flag RST encerra abruptamente a conexão.',
      },
      {
        letter: 'C',
        text: 'ACK (cliente -> servidor), SYN-ACK (servidor -> cliente) e SYN (cliente -> servidor).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte a primeira e a terceira etapas: a conexão deve ser iniciada com SYN e finalizada com ACK.',
      },
      {
        letter: 'D',
        text: 'PSH (cliente -> servidor), PSH-ACK (servidor -> cliente) e ACK (cliente -> servidor).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A flag PSH solicita entrega imediata ao buffer da aplicação, não sendo usada para abrir sessões.',
      },
      {
        letter: 'E',
        text: 'SYN (cliente -> servidor), SYN-ACK (servidor -> cliente) e ACK (cliente -> servidor).',
      },
    ],
    correctLetter: 'E',
    justification:
      'No Three-Way Handshake do TCP, o cliente envia SYN, o servidor confirma e sincroniza com SYN-ACK e o cliente conclui o estabelecimento enviando ACK.',
  },
  {
    id: 'q14_4_2',
    topicTag: 'Processo de Comunicação TCP: Handshake, Flags e Encerramento',
    sectionId: 'mod14-sec4',
    difficulty: 'Média',
    statement:
      'Ao analisar uma captura de pacotes durante um incidente de acesso remoto, o analista identifica que o servidor enviou um segmento TCP com a flag RST ativada logo após receber uma solicitação SYN do cliente na porta 23.\n\nNo cabeçalho TCP, o papel específico da flag RST e sua diferença em relação à flag FIN são:',
    options: [
      {
        letter: 'A',
        text: 'RST inicia a sincronização de números de sequência, enquanto FIN solicita entrega imediata.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Quem sincroniza números de sequência é SYN e quem pede entrega imediata é PSH.',
      },
      {
        letter: 'B',
        text: 'RST encerra a conexão abruptamente por erro ou recusa, enquanto FIN encerra de forma ordenada.',
      },
      {
        letter: 'C',
        text: 'RST confirma segmentos recebidos fora de ordem, enquanto FIN descarta o buffer local.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Confirmações fora de ordem são tratadas por ACK/SACK, não pela flag RST.',
      },
      {
        letter: 'D',
        text: 'RST reduz o tamanho da janela de recepção para zero, enquanto FIN amplia o MSS.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Controle de fluxo e MSS não são controlados pelas flags RST ou FIN.',
      },
      {
        letter: 'E',
        text: 'RST marca dados urgentes no payload do segmento, enquanto FIN finaliza o handshake.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Dados urgentes são sinalizados pela flag URG, e FIN encerra a sessão em vez de iniciar o handshake.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A flag RST (Reset) interrompe ou recusa abruptamente uma conexão TCP (como ao tentar acessar uma porta fechada), enquanto a flag FIN (Finish) executa o encerramento gracioso e ordenado dos fluxos.',
  },
  {
    id: 'q14_4_3',
    topicTag: 'Processo de Comunicação TCP: Handshake, Flags e Encerramento',
    sectionId: 'mod14-sec4',
    difficulty: 'Média',
    statement:
      'Em uma sessão TCP já estabelecida entre um cliente corporativo e um servidor de arquivos, o cliente conclui o envio de seus dados e inicia o encerramento gracioso da comunicação.\n\nO encerramento completo e ordenado de uma sessão TCP exige normalmente uma troca de quatro mensagens (FIN, ACK, FIN, ACK) porque:',
    options: [
      {
        letter: 'A',
        text: 'Cada segmento FIN precisa ser retransmitido duas vezes por exigência do IP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O protocolo IP não impõe retransmissão duplicada de segmentos TCP de encerramento.',
      },
      {
        letter: 'B',
        text: 'O servidor só consegue enviar o seu ACK após reiniciar o número de porta efêmera.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'As portas de origem e destino permanecem inalteradas durante todo o encerramento da sessão.',
      },
      {
        letter: 'C',
        text: 'O TCP exige que o cliente abra uma segunda sessão UDP paralela para confirmar o FIN.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O encerramento ocorre integralmente dentro da própria sessão TCP, sem envolver UDP.',
      },
      {
        letter: 'D',
        text: 'A comunicação TCP é full-duplex, exigindo o encerramento independente de cada direção.',
      },
      {
        letter: 'E',
        text: 'O cabeçalho TCP não permite enviar a flag ACK junto com qualquer outra flag de controle.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A flag ACK pode ser combinada com outras flags (como SYN-ACK e FIN-ACK); o motivo das 4 vias é o modo full-duplex.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Como o TCP opera em modo full-duplex (dois canais de dados independentes), cada lado precisa sinalizar com FIN que encerrou sua transmissão e receber o ACK correspondente da outra ponta.',
  },
];
