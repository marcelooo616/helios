import type { CesgranrioQuestion } from '../../../types/course';

export const questoes13_2: CesgranrioQuestion[] = [
  {
    id: 'q13_2_1',
    topicTag: 'Mensagens de Destino Inalcançável e Tempo Excedido',
    sectionId: 'mod13-sec2',
    difficulty: 'Fácil',
    statement:
      'Ao analisar uma falha de acesso a um serviço UDP em uma rede IPv4, o analista identifica o recebimento de uma mensagem ICMP Destination Unreachable (Type 3) enviada pelo servidor de destino.\n\nO código (Code) ICMPv4 que indica especificamente que a porta de destino está inalcançável é:',
    options: [
      {
        letter: 'A',
        text: 'Código 0 (Net Unreachable — rede inalcançável).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O código 0 sinaliza ausência de rota para a rede de destino, e não falha de porta no host.',
      },
      {
        letter: 'B',
        text: 'Código 1 (Host Unreachable — host inalcançável).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O código 1 reporta que a rede é conhecida, porém o host final não responde ou está inacessível.',
      },
      {
        letter: 'C',
        text: 'Código 3 (Port Unreachable — porta inalcançável).',
      },
      {
        letter: 'D',
        text: 'Código 2 (Protocol Unreachable — protocolo inalcançável).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O código 2 indica que o host não suporta o protocolo de camada superior indicado no cabeçalho IP.',
      },
      {
        letter: 'E',
        text: 'Código 4 (Fragmentation Needed — fragmentação necessária).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O código 4 ocorre quando o pacote excede o MTU do link e possui o bit DF (Don’t Fragment) ativado.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No ICMPv4 Type 3 (RFC 792), os códigos 0, 1, 2 e 3 correspondem respectivamente a rede, host, protocolo e porta inalcançáveis. Portanto, porta inalcançável é Type 3, Code 3.',
  },
  {
    id: 'q13_2_2',
    topicTag: 'Mensagens de Destino Inalcançável e Tempo Excedido',
    sectionId: 'mod13-sec2',
    difficulty: 'Média',
    statement:
      'Um roteador IPv4 recebe um pacote com TTL igual a 1 destinado a uma sub-rede acessível através de um próximo salto externo.\n\nConsiderando o comportamento padrão definido para prevenção de loops de roteamento, o roteador irá:',
    options: [
      {
        letter: 'A',
        text: 'Encaminhar o pacote com TTL igual a 0 e enviar aviso apenas se falhar.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Um roteador não encaminha pacotes após o TTL atingir zero; o descarte e a notificação são imediatos.',
      },
      {
        letter: 'B',
        text: 'Incrementar o TTL em 1 unidade para garantir que o pacote chegue ao destino.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O campo TTL é sempre decrementado em 1 a cada roteador atravessado, nunca incrementado em trânsito.',
      },
      {
        letter: 'C',
        text: 'Manter o TTL igual a 1 e devolver uma mensagem Echo Reply para a origem.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Echo Reply responde a Echo Request, enquanto TTL expirado exige descarte e envio de Time Exceeded.',
      },
      {
        letter: 'D',
        text: 'Descartar o pacote e notificar a origem com Destination Unreachable código 0.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Embora descarte o pacote, a mensagem gerada para TTL expirado é Time Exceeded (Type 11, Code 0), não Type 3.',
      },
      {
        letter: 'E',
        text: 'Descartar o pacote e enviar ICMPv4 Time Exceeded (Type 11, Code 0) à origem.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Ao receber um pacote que precisa ser roteado e cujo TTL chega a 0 após o decremento de 1 unidade, o roteador o descarta para evitar loops infinitos e retorna ICMPv4 Time Exceeded (Type 11, Code 0) ao endereço de origem.',
  },
  {
    id: 'q13_2_3',
    topicTag: 'Mensagens de Destino Inalcançável e Tempo Excedido',
    sectionId: 'mod13-sec2',
    difficulty: 'Difícil',
    statement:
      'Em um ambiente corporativo IPv6, o analista compara três ocorrências registradas em uma captura Wireshark:\n\n1. Roteador descarta pacote cujo campo Hop Limit atingiu zero em trânsito.\n2. Firewall bloqueia explicitamente comunicação por regra administrativa.\n3. Host de destino não possui aplicação ouvindo na porta UDP solicitada.\n\nOs pares Tipo/Código ICMPv6 (RFC 4443) correspondentes, na ordem 1, 2 e 3, são:',
    options: [
      {
        letter: 'A',
        text: '1: Type 11 Code 0; 2: Type 3 Code 1; 3: Type 3 Code 3.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Aplica incorretamente a numeração do ICMPv4 (Type 11 e Type 3 para destino inalcançável) em um cenário IPv6.',
      },
      {
        letter: 'B',
        text: '1: Type 3 Code 0; 2: Type 1 Code 1; 3: Type 1 Code 4.',
      },
      {
        letter: 'C',
        text: '1: Type 3 Code 0; 2: Type 1 Code 0; 3: Type 1 Code 3.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Em ICMPv6 Type 1, código 0 é ausência de rota e código 3 é endereço inalcançável, não bloqueio administrativo e porta.',
      },
      {
        letter: 'D',
        text: '1: Type 3 Code 1; 2: Type 1 Code 2; 3: Type 1 Code 4.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Type 3 Code 1 indica tempo excedido na remontagem de fragmento, e Type 1 Code 2 indica além do escopo de origem.',
      },
      {
        letter: 'E',
        text: '1: Type 1 Code 0; 2: Type 3 Code 1; 3: Type 1 Code 4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca os tipos 1 e 3 entre as ocorrências 1 e 2; no ICMPv6, Time Exceeded é Type 3 e Destination Unreachable é Type 1.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Na RFC 4443 (ICMPv6), Time Exceeded em trânsito é Type 3 Code 0; Destination Unreachable é Type 1, sendo Code 1 para comunicação proibida administrativamente e Code 4 para porta inalcançável.',
  },
];
