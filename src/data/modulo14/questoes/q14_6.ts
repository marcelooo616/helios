import type { CesgranrioQuestion } from '../../../types/course';

export const questoes14_6: CesgranrioQuestion[] = [
  {
    id: 'q14_6_1',
    topicTag: 'Controle de Fluxo, MSS, Congestionamento e Operação UDP',
    sectionId: 'mod14-sec6',
    difficulty: 'Fácil',
    statement:
      'Ao configurar parâmetros de desempenho TCP em uma rede local Ethernet com MTU padrão de 1.500 bytes, o analista calcula a quantidade máxima de dados da camada de aplicação (MSS) que pode ser transportada em um único segmento sobre IPv4 sem opções.\n\nDescontando os cabeçalhos padrão das camadas 3 e 4, o valor clássico do MSS obtido é:',
    options: [
      {
        letter: 'A',
        text: '1.500 bytes, pois a MTU já exclui os cabeçalhos IP e TCP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A MTU de 1.500 bytes inclui os cabeçalhos IP e TCP; é preciso subtraí-los para obter o MSS.',
      },
      {
        letter: 'B',
        text: '1.480 bytes, subtraindo apenas os 20 bytes do cabeçalho IPv4.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Faltou subtrair os 20 bytes do cabeçalho TCP padrão (1500 - 20 - 20 = 1460).',
      },
      {
        letter: 'C',
        text: '1.472 bytes, subtraindo 20 bytes do IPv4 e 8 bytes do transporte.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '8 bytes corresponde ao cabeçalho UDP; o TCP tem cabeçalho padrão de 20 bytes.',
      },
      {
        letter: 'D',
        text: '1.460 bytes, subtraindo 20 bytes do IPv4 e 20 bytes do TCP.',
      },
      {
        letter: 'E',
        text: '1.440 bytes, subtraindo 40 bytes do cabeçalho IPv4 e 20 bytes do TCP.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '40 bytes é o tamanho do cabeçalho fixo do IPv6 (que gera MSS 1440), não do IPv4 padrão (20 bytes).',
      },
    ],
    correctLetter: 'D',
    justification:
      'Em Ethernet padrão (MTU = 1.500 bytes), o MSS para TCP sobre IPv4 sem opções é calculado como 1.500 - 20 (IPv4) - 20 (TCP) = 1.460 bytes de payload de aplicação.',
  },
  {
    id: 'q14_6_2',
    topicTag: 'Controle de Fluxo, MSS, Congestionamento e Operação UDP',
    sectionId: 'mod14-sec6',
    difficulty: 'Média',
    statement:
      'Durante uma transferência de arquivos entre um servidor de alta capacidade e uma estação cliente com pouca memória livre, o protocolo TCP utiliza o campo Window Size (Tamanho da Janela) no cabeçalho dos segmentos de confirmação.\n\nA finalidade principal do campo Window Size anunciado pelo receptor é:',
    options: [
      {
        letter: 'A',
        text: 'Definir o número máximo de roteadores que o pacote pode atravessar.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O limite de saltos em roteadores é controlado pelo campo TTL (IPv4) ou Hop Limit (IPv6).',
      },
      {
        letter: 'B',
        text: 'Informar quantos bytes o receptor aceita receber para exercer controle de fluxo.',
      },
      {
        letter: 'C',
        text: 'Indicar o tamanho exato em bytes do cabeçalho TCP com opções habilitadas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O tamanho do cabeçalho TCP é informado no campo Header Length (Data Offset), de 4 bits.',
      },
      {
        letter: 'D',
        text: 'Selecionar a porta efêmera usada pelo cliente na abertura da sessão.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A porta efêmera é registrada no campo Porta de Origem e não tem relação com a janela deslizante.',
      },
      {
        letter: 'E',
        text: 'Verificar se os bits do segmento sofreram corrupção no meio físico.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A verificação de integridade de bits é realizada pelo campo Checksum, não pelo Window Size.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O campo Window Size implementa o controle de fluxo fim a fim (janela deslizante), permitindo que o receptor informe quantos bytes livres possui no buffer antes de precisar confirmar o recebimento.',
  },
  {
    id: 'q14_6_3',
    topicTag: 'Controle de Fluxo, MSS, Congestionamento e Operação UDP',
    sectionId: 'mod14-sec6',
    difficulty: 'Difícil',
    statement:
      'Um analista de operações compara o funcionamento do controle de fluxo e do controle de congestionamento no TCP, bem como a operação simultânea de clientes em um servidor DNS sobre UDP.\n\nSobre esses mecanismos da Camada de Transporte, assinale a afirmação **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'O servidor UDP exige um Three-Way Handshake prévio para separar consultas de clientes simultâneos.',
      },
      {
        letter: 'B',
        text: 'O controle de fluxo TCP protege o buffer do receptor por meio do campo Window Size.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação tecnicamente correta sobre o controle de fluxo; o enunciado solicita a incorreta.',
      },
      {
        letter: 'C',
        text: 'O controle de congestionamento TCP reduz a taxa de envio ao detectar timeouts ou perdas na rede.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação tecnicamente correta sobre a reação do TCP ao congestionamento em enlaces intermediários.',
      },
      {
        letter: 'D',
        text: 'Clientes UDP utilizam portas de origem efêmeras distintas para diferenciar respostas do mesmo servidor.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta: o servidor UDP inverte IP e porta recebidos para responder a cada cliente.',
      },
      {
        letter: 'E',
        text: 'No mecanismo de janela deslizante, o remetente pode enviar vários segmentos antes de receber um ACK.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta: a janela deslizante evita esperar um ACK a cada segmento individual enviado.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O protocolo UDP é sem conexão e jamais realiza Three-Way Handshake. Um servidor UDP distingue múltiplos clientes simultâneos pelo endereço IP de origem e pela porta de origem efêmera presentes em cada datagrama recebido.',
  },
];
