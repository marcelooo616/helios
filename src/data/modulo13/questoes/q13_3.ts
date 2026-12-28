import type { CesgranrioQuestion } from '../../../types/course';

export const questoes13_3: CesgranrioQuestion[] = [
  {
    id: 'q13_3_1',
    topicTag: 'ICMPv6 e Protocolo de Descoberta de Vizinhos (NDP)',
    sectionId: 'mod13-sec3',
    difficulty: 'Fácil',
    statement:
      'Ao ser conectado a uma rede local IPv6 configurada com autoconfiguração dinâmica (SLAAC), um novo host precisa descobrir imediatamente o gateway padrão e o prefixo da sub-rede sem aguardar o anúncio periódico do roteador.\n\nA mensagem ICMPv6 enviada pelo host e o respectivo endereço multicast de destino são:',
    options: [
      {
        letter: 'A',
        text: 'Router Advertisement (RA) enviada para o endereço multicast ff02::2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O RA é enviado pelo roteador aos hosts (ff02::1), e não pelo host ao entrar na rede.',
      },
      {
        letter: 'B',
        text: 'Neighbor Solicitation (NS) enviada para o endereço multicast ff02::1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O NS resolve endereços MAC de vizinhos ou executa DAD, não solicitando prefixo e gateway ao roteador.',
      },
      {
        letter: 'C',
        text: 'Router Solicitation (RS) enviada para o endereço multicast ff02::1.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Acerta o tipo de mensagem (RS), mas ff02::1 é o grupo de todos os nós, enquanto RS destina-se aos roteadores.',
      },
      {
        letter: 'D',
        text: 'Router Solicitation (RS) enviada para o endereço multicast ff02::2.',
      },
      {
        letter: 'E',
        text: 'Neighbor Advertisement (NA) enviada para o endereço de broadcast global.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Não existe broadcast em IPv6, e NA responde a consultas de vizinhos em vez de solicitar configuração ao roteador.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No NDP (RFC 4861), um host que acaba de ingressar na rede envia uma mensagem Router Solicitation (RS, Type 133) ao grupo multicast de todos os roteadores (ff02::2) para receber um RA imediatamente.',
  },
  {
    id: 'q13_3_2',
    topicTag: 'ICMPv6 e Protocolo de Descoberta de Vizinhos (NDP)',
    sectionId: 'mod13-sec3',
    difficulty: 'Média',
    statement:
      'Um administrador precisa documentar o papel exato das mensagens periódicas Router Advertisement (RA) emitidas a cada 200 segundos por um roteador IPv6 na rede local.\n\nTodas as informações abaixo podem ser fornecidas ou sinalizadas em um RA, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'O endereço MAC do servidor remoto localizado em outra rede externa.',
      },
      {
        letter: 'B',
        text: 'O endereço link-local do roteador utilizado pelos hosts como gateway.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O enunciado pede a exceção; o endereço link-local do roteador é de fato anunciado no RA como gateway padrão.',
      },
      {
        letter: 'C',
        text: 'O prefixo da rede IPv6 e o comprimento do prefixo do segmento local.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O enunciado pede a exceção; prefixo e comprimento de prefixo são campos padrão usados no SLAAC.',
      },
      {
        letter: 'D',
        text: 'Parâmetros auxiliares de configuração como DNS e nome de domínio.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O enunciado pede a exceção; opções do RA permitem anunciar servidores DNS e sufixo de domínio.',
      },
      {
        letter: 'E',
        text: 'A indicação sobre o uso de autoconfiguração SLAAC ou serviço DHCPv6.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O enunciado pede a exceção; os flags do RA orientam os hosts entre SLAAC e DHCPv6.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O RA anuncia parâmetros locais de camada 3 (gateway padrão via link-local, prefixo, comprimento, DNS/domínio e flags SLAAC/DHCPv6). Ele nunca informa endereços MAC de servidores em redes remotas, pois endereços de camada 2 têm escopo restrito ao enlace local.',
  },
  {
    id: 'q13_3_3',
    topicTag: 'ICMPv6 e Protocolo de Descoberta de Vizinhos (NDP)',
    sectionId: 'mod13-sec3',
    difficulty: 'Difícil',
    statement:
      'Antes de ativar definitivamente o endereço IPv6 unicast recém-gerado em uma estação de trabalho, o sistema operacional executa o procedimento de Detecção de Endereço Duplicado (DAD) previsto no NDP.\n\nSobre o comportamento das mensagens ICMPv6 durante o DAD e na resolução de endereços, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'No DAD, o host consulta o roteador via RS e recebe um RA confirmando unicidade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O par RS/RA destina-se à descoberta de roteadores e prefixos, não à verificação de duplicidade de endereço.',
      },
      {
        letter: 'B',
        text: 'Na resolução de endereço MAC, o host usa ARP em broadcast para substituir o NS.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O IPv6 não utiliza ARP nem broadcast; o par NS/NA é quem substitui o ARP usando multicast de nó solicitado.',
      },
      {
        letter: 'C',
        text: 'No DAD, o host envia um NS com o endereço pretendido e um NA denuncia conflito.',
      },
      {
        letter: 'D',
        text: 'O procedimento DAD é obrigatório apenas para endereços link-local, nunca para GUA.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O DAD é recomendado tanto para endereços link-local quanto para endereços globais unicast (GUA) antes do uso.',
      },
      {
        letter: 'E',
        text: 'Na detecção de conflito, o roteador bloqueia a porta com ICMPv6 Redirect 137.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A mensagem Redirect (Type 137) informa um próximo salto mais eficiente ao host, sem bloquear portas por conflito.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Durante o DAD, a estação envia um Neighbor Solicitation (NS, Type 135) indicando o endereço IPv6 pretendido como alvo (com origem ::). Caso outro nó já utilize esse endereço, ele responde com um Neighbor Advertisement (NA, Type 136) acusando a duplicidade.',
  },
];
