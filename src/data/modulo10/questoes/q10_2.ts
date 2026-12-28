import type { CesgranrioQuestion } from '../../../types/course';

export const questoes10_2: CesgranrioQuestion[] = [
  {
    id: 'q10_2_1',
    topicTag: 'Configuração de Interfaces IPv4 e IPv6 no Roteador',
    sectionId: 'mod10-sec2',
    difficulty: 'Fácil',
    statement:
      'Um técnico conectou o cabo Ethernet na interface GigabitEthernet0/0/0 de um roteador Cisco recém-instalado e atribuiu o endereço 192.168.10.1 255.255.255.0.\n\nPara que a interface deixe o estado padrão administratively down e passe a operar, é obrigatório executar:',
    options: [
      {
        letter: 'A',
        text: 'description Link to LAN dentro do modo de interface.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O comando description é boa prática de documentação, mas não ativa administrativamente uma interface desligada.',
      },
      {
        letter: 'B',
        text: 'enable interface gigabitethernet 0/0/0 no modo privilegiado.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Não existe o comando enable interface no Cisco IOS; a ativação ocorre no modo config-if.',
      },
      {
        letter: 'C',
        text: 'no shutdown dentro do modo de configuração da interface.',
      },
      {
        letter: 'D',
        text: 'shutdown dentro do modo de configuração global do roteador.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando shutdown desabilita administrativamente a interface e só é aceito no modo config-if.',
      },
      {
        letter: 'E',
        text: 'ipv6 unicast-routing dentro do modo de configuração da interface.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Esse comando habilita o roteamento IPv6 no modo global e não remove o estado administratively down de portas.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Interfaces de roteadores Cisco vêm administrativamente desligadas por padrão. O comando no shutdown no modo config-if ativa a porta, permitindo que ela suba caso haja enlace físico válido.',
  },
  {
    id: 'q10_2_2',
    topicTag: 'Configuração de Interfaces IPv4 e IPv6 no Roteador',
    sectionId: 'mod10-sec2',
    difficulty: 'Média',
    statement:
      'Um analista precisa configurar a interface G0/0/1 do R1 em dual-stack: rede 209.165.200.224/30 (IPv4) e endereço 2001:db8:feed:224::1/64 (IPv6).\n\nO par correto de comandos no modo config-if é:',
    options: [
      {
        letter: 'A',
        text: 'ip address 209.165.200.225 255.255.255.248 e ipv6 address 2001:db8:feed:224::1/64.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A máscara 255.255.255.248 corresponde a /29 (8 endereços), e não ao prefixo /30 solicitado (255.255.255.252).',
      },
      {
        letter: 'B',
        text: 'ip address 209.165.200.224 255.255.255.252 e ipv6 address 2001:db8:feed:224::1/64.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '209.165.200.224 é o endereço de rede da sub-rede /30 e não pode ser atribuído como endereço de interface.',
      },
      {
        letter: 'C',
        text: 'ip address 209.165.200.225 255.255.255.252 e ip address 2001:db8:feed:224::1/64.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Para endereços IPv6 no Cisco IOS, o comando correto é ipv6 address, e não ip address.',
      },
      {
        letter: 'D',
        text: 'ip address 209.165.200.227 255.255.255.252 e ipv6 address 2001:db8:feed:224::1/64.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '209.165.200.227 é o endereço de broadcast da sub-rede /30; os únicos hosts válidos são .225 e .226.',
      },
      {
        letter: 'E',
        text: 'ip address 209.165.200.225 255.255.255.252 e ipv6 address 2001:db8:feed:224::1/64.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Na rede 209.165.200.224/30 (máscara 255.255.255.252), o primeiro endereço útil é 209.165.200.225 (sendo .226 o segundo e .227 o broadcast). Em IPv6, usa-se ipv6 address seguido do prefixo /64.',
  },
  {
    id: 'q10_2_3',
    topicTag: 'Configuração de Interfaces IPv4 e IPv6 no Roteador',
    sectionId: 'mod10-sec2',
    difficulty: 'Difícil',
    statement:
      'Durante a ativação remota da interface GigabitEthernet0/0/0 de um roteador ISR 4321, o terminal exibiu as seguintes mensagens syslog:\n\n%LINK-3-UPDOWN: Interface GigabitEthernet0/0/0, changed state to up\n%LINEPROTO-5-UPDOWN: Line protocol on Interface GigabitEthernet0/0/0, changed state to up\n\nConsiderando o comportamento padrão do Cisco IOS em roteadores e switches Catalyst, assinale a alternativa **INCORRETA**:',
    options: [
      {
        letter: 'A',
        text: 'A mensagem LINK-3-UPDOWN reflete a mudança de estado físico da interface na Camada 1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação verdadeira (pode confundir quem troca L1 por L2); o enunciado solicita a alternativa incorreta.',
      },
      {
        letter: 'B',
        text: 'Ambas as mensagens comprovam que o endereço IPv4 configurado está na mesma sub-rede do vizinho.',
      },
      {
        letter: 'C',
        text: 'A mensagem LINEPROTO-5-UPDOWN refere-se ao protocolo de linha operando na Camada 2.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação verdadeira sobre a subida do protocolo de enlace na Camada 2; o comando pede a exceção incorreta.',
      },
      {
        letter: 'D',
        text: 'Portas de acesso L2 em switches Catalyst vêm ativas por padrão, ao contrário dos roteadores.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação verdadeira sobre o estado padrão Catalyst versus roteadores; não deve ser marcada como incorreta.',
      },
      {
        letter: 'E',
        text: 'O comando description documenta o enlace conectado sem alterar o encaminhamento de pacotes.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação verdadeira sobre o papel documental de description; a questão busca a afirmativa incorreta.',
      },
    ],
    correctLetter: 'B',
    justification:
      'As mensagens LINK-3-UPDOWN e LINEPROTO-5-UPDOWN indicam exclusivamente que as Camadas 1 (física) e 2 (enlace) subiram. Elas não validam se os endereços IPv4 de Camada 3 estão corretos ou na mesma sub-rede do dispositivo vizinho.',
  },
];
