import type { CesgranrioQuestion } from '../../../types/course';

export const questoes10_4: CesgranrioQuestion[] = [
  {
    id: 'q10_4_1',
    topicTag: 'Tabelas de Roteamento IPv4 e IPv6',
    sectionId: 'mod10-sec4',
    difficulty: 'Fácil',
    statement:
      'Ao executar show ip route após ativar a interface G0/0/0 com o endereço 192.168.10.1/24, o analista visualizou duas entradas iniciadas pelas letras C e L.\n\nO significado correto desses dois códigos na tabela de roteamento IPv4 é:',
    options: [
      {
        letter: 'A',
        text: 'C identifica rota dinâmica de nuvem e L identifica enlace de loopback remoto.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'C significa Connected (diretamente conectada) e L significa Local (endereço exato da própria interface).',
      },
      {
        letter: 'B',
        text: 'C identifica o IP específico /32 da porta e L identifica a sub-rede inteira /24.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os papéis: C representa a sub-rede inteira (/24) e L representa o endereço específico da interface (/32).',
      },
      {
        letter: 'C',
        text: 'C identifica a sub-rede conectada (/24) e L identifica o endereço local da porta (/32).',
      },
      {
        letter: 'D',
        text: 'C identifica rota estática configurada e L identifica rota aprendida por OSPF.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Rota estática usa o código S e OSPF usa o código O; C e L são inseridas automaticamente ao subir a interface.',
      },
      {
        letter: 'E',
        text: 'C identifica rota candidata a padrão e L identifica rota de backup sem uso.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A rota candidata a padrão é sinalizada pelo asterisco (*), não pelo código C; L não é rota de backup.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Quando uma interface IPv4 entra em up/up, o Cisco IOS cria automaticamente uma rota C (Connected) para a sub-rede inteira (ex.: 192.168.10.0/24) e uma rota L (Local) para o endereço exato da interface (/32).',
  },
  {
    id: 'q10_4_2',
    topicTag: 'Tabelas de Roteamento IPv4 e IPv6',
    sectionId: 'mod10-sec4',
    difficulty: 'Média',
    statement:
      'No roteador R1, com as interfaces G0/0/0 e G0/0/1 ativas em dual-stack, a saída de show ipv6 route exibiu as entradas locais das interfaces e a entrada FF00::/8.\n\nOs comprimentos de prefixo usados nas rotas L (Local) em IPv4 e IPv6 são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '/24 no IPv4 e /64 no IPv6, indicando as sub-redes das LANs.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os prefixos /24 e /64 correspondem às rotas C (Connected) de sub-rede, e não às rotas locais de host (L).',
      },
      {
        letter: 'B',
        text: '/32 no IPv4 e /128 no IPv6, apontando para o endereço exato da porta.',
      },
      {
        letter: 'C',
        text: '/30 no IPv4 e /64 no IPv6, representando enlaces ponto a ponto.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '/30 é usado na sub-rede WAN IPv4 de R1 para R2; rotas locais sempre fixam todos os bits do endereço.',
      },
      {
        letter: 'D',
        text: '/32 no IPv4 e /64 no IPv6, combinando rota de host e prefixo de LAN.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta /32 no IPv4, mas no IPv6 todos os 128 bits são fixados (/128), não apenas /64.',
      },
      {
        letter: 'E',
        text: '/128 no IPv4 e /32 no IPv6, conforme o padrão RFC de roteamento.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Troca os tamanhos dos protocolos: IPv4 possui 32 bits (/32) e IPv6 possui 128 bits (/128).',
      },
    ],
    correctLetter: 'B',
    justification:
      'Rotas locais (L) representam o endereço específico atribuído à interface do próprio roteador, portanto utilizam máscara completa: /32 no IPv4 (32 bits) e /128 no IPv6 (128 bits).',
  },
  {
    id: 'q10_4_3',
    topicTag: 'Tabelas de Roteamento IPv4 e IPv6',
    sectionId: 'mod10-sec4',
    difficulty: 'Difícil',
    statement:
      'O roteador R1 recebeu 192.168.10.1 255.255.255.0 na interface G0/0/0, mas a sub-rede 192.168.10.0/24 não aparece em show ip route.\n\nConsiderando as regras do Cisco IOS, a causa direta e a verificação inicial correta são:',
    options: [
      {
        letter: 'A',
        text: 'Falta ativar o protocolo OSPF, devendo-se verificar imediatamente show ip ospf.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Rotas diretamente conectadas (C e L) não dependem de protocolos dinâmicos como OSPF para entrar na tabela.',
      },
      {
        letter: 'B',
        text: 'Falta digitar copy running-config startup-config, verificado via show version.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'A configuração na RAM entra em vigor imediatamente; salvar na NVRAM não é requisito para inserir rotas C.',
      },
      {
        letter: 'C',
        text: 'Falta configurar ip default-gateway no roteador, verificado via show arp.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'ip default-gateway é usado em switches L2 e hosts, não sendo necessário para popular rotas conectadas em roteadores.',
      },
      {
        letter: 'D',
        text: 'A interface não está em up/up, devendo-se verificar show ip interface brief.',
      },
      {
        letter: 'E',
        text: 'Falta o comando description na porta, verificado via show startup-config.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'description apenas documenta o enlace; sua ausência nunca impede o roteador de inserir as rotas C e L.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O Cisco IOS só insere automaticamente as rotas C (Connected) e L (Local) na tabela de roteamento quando a interface está com endereço configurado e no estado operacional up/up. O comando show ip interface brief revela rapidamente se está em administratively down/down ou down/down.',
  },
];
