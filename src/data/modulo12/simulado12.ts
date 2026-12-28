import type { CesgranrioQuestion } from '../../types/course';

export const simulado12: CesgranrioQuestion[] = [
  {
    id: 'sim12_1',
    topicTag: 'Transição IPv4 para IPv6, Estrutura e Representação (RFC 5952)',
    sectionId: 'mod12-sec1',
    difficulty: 'Fácil',
    statement:
      'Uma equipe de infraestrutura avalia qual técnica de transição permite que roteadores e estações de trabalho corporativos mantenham compatibilidade nativa simultânea com redes IPv4 legadas e serviços IPv6 durante um longo período de migração.\n\nA estratégia mais amplamente adotada que executa as duas pilhas de protocolos em paralelo no mesmo dispositivo é chamada de:',
    options: [
      {
        letter: 'A',
        text: 'pilha dupla (dual-stack).',
      },
      {
        letter: 'B',
        text: 'tunelamento estático IPv6-em-IPv4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O tunelamento encapsula IPv6 dentro de IPv4 para atravessar redes IPv4-only, sem operar ambas as pilhas nativamente para destinos distintos.',
      },
      {
        letter: 'C',
        text: 'tradução de protocolos NAT64.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'NAT64 converte pacotes entre clientes IPv6-only e servidores IPv4-only, em vez de executar ambas as pilhas no mesmo host.',
      },
      {
        letter: 'D',
        text: 'encapsulamento MPLS exclusivamente.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'MPLS é comutação por rótulos no core de provedores, não a estratégia de transição dual-stack para estações e roteadores.',
      },
      {
        letter: 'E',
        text: 'segmentação CIDR com VLSM fixo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'CIDR/VLSM refere-se ao particionamento de sub-redes IPv4, não à coexistência das pilhas IPv4 e IPv6.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Na abordagem de pilha dupla (dual-stack), os dispositivos e roteadores executam simultaneamente as pilhas IPv4 e IPv6, selecionando a versão adequada conforme o endereço resolvido pelo DNS e a conectividade disponível.',
  },
  {
    id: 'sim12_2',
    topicTag: 'Tipos de Endereços IPv6: Unicast, Multicast e Anycast',
    sectionId: 'mod12-sec2',
    difficulty: 'Fácil',
    statement:
      'Durante testes de diagnóstico local da pilha TCP/IP em um servidor Linux recém-implantado com IPv6, o analista executa um comando ping para verificar se a própria interface de loopback está respondendo corretamente.\n\nO endereço IPv6 comprimido equivalente ao 127.0.0.1 do IPv4 é:',
    options: [
      {
        letter: 'A',
        text: '::/128',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '::/128 é o endereço não especificado (equivalente a 0.0.0.0), usado apenas como origem antes da obtenção de endereço.',
      },
      {
        letter: 'B',
        text: 'fe80::1',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'fe80::1 é um endereço Link-Local comum frequentemente usado como gateway padrão, não o endereço de loopback.',
      },
      {
        letter: 'C',
        text: '::1/128',
      },
      {
        letter: 'D',
        text: 'ff02::1',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'ff02::1 é o endereço multicast de todos os nós no link local, nunca usado como loopback interno.',
      },
      {
        letter: 'E',
        text: 'fc00::1',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'fc00::1 pertence ao bloco ULA (FC00::/7) de endereçamento unicast local exclusivo, e não ao loopback.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O endereço IPv6 de loopback é 0000:0000:0000:0000:0000:0000:0000:0001/128, representado de forma comprimida como ::1/128, cumprindo a mesma função de autoteste local do 127.0.0.1 no IPv4.',
  },
  {
    id: 'sim12_3',
    topicTag: 'Configuração Estática de GUA e LLA no Cisco IOS e em Hosts',
    sectionId: 'mod12-sec3',
    difficulty: 'Fácil',
    statement:
      'Ao documentar a configuração IPv6 de um roteador de borda Cisco IOS, o técnico precisa atribuir estaticamente o endereço global unicast 2001:db8:cafe:10::1 com prefixo /64 na interface GigabitEthernet0/0/1.\n\nO comando exato a ser inserido no modo config-if é:',
    options: [
      {
        letter: 'A',
        text: 'ip address 2001:db8:cafe:10::1/64',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Utiliza ip (voltado a IPv4) em vez da palavra-chave obrigatória ipv6 no Cisco IOS.',
      },
      {
        letter: 'B',
        text: 'ipv6 address 2001:db8:cafe:10::1/64 link-local',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O parâmetro link-local é exclusivo para endereços FE80:: e proíbe prefixo /64 no comando.',
      },
      {
        letter: 'C',
        text: 'ipv6 address 2001:db8:cafe:10::1 255.255.255.0',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'IPv6 não aceita máscara decimal pontuada (estilo IPv4); exige notação de comprimento de prefixo (/64).',
      },
      {
        letter: 'D',
        text: 'ipv6 unicast 2001:db8:cafe:10::1/64',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Sintaxe inexistente no IOS; o comando de atribuição em interface é ipv6 address.',
      },
      {
        letter: 'E',
        text: 'ipv6 address 2001:db8:cafe:10::1/64',
      },
    ],
    correctLetter: 'E',
    justification:
      'Para atribuir estaticamente um GUA em uma interface Cisco IOS, utiliza-se o comando ipv6 address <endereco>/<prefixo> dentro do modo de configuração de interface, seguido de no shutdown caso esteja administrativamente desativada.',
  },
  {
    id: 'sim12_4',
    topicTag: 'Atribuição Dinâmica de GUA e LLA: SLAAC, DHCPv6 e EUI-64',
    sectionId: 'mod12-sec4',
    difficulty: 'Média',
    statement:
      'Um roteador Cisco IOS tem a interface GigabitEthernet0/0/0 configurada com o endereço físico MAC 00-1A-2B-3C-4D-5E e gera automaticamente um endereço Link-Local (LLA) usando o padrão IEEE EUI-64.\n\nA representação comprimida correta segundo a RFC 5952 para esse LLA é:',
    options: [
      {
        letter: 'A',
        text: 'fe80::1a:2bff:fe3c:4d5e',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Insere FFFE corretamente, mas omite a inversão do 7º bit do primeiro octeto (00 deve passar para 02).',
      },
      {
        letter: 'B',
        text: 'fe80::21a:2bff:fe3c:4d5e',
      },
      {
        letter: 'C',
        text: 'fe80::11a:2bff:fe3c:4d5e',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Altera o 8º bit (00 para 01) em vez do 7º bit U/L (00 para 02).',
      },
      {
        letter: 'D',
        text: 'fe80::21a:2bfe:ff3c:4d5e',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Insere FEFF no meio do endereço em vez da sequência hexadecimal fixa FFFE.',
      },
      {
        letter: 'E',
        text: 'fe80::21a:2bff:fe3c:4d5f',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Altera indevidamente o último bit do endereço MAC (5E para 5F) em vez de mexer apenas no primeiro octeto.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Partindo de 00-1A-2B-3C-4D-5E, insere-se FFFE no meio (001A:2BFF:FE3C:4D5E) e inverte-se o 7º bit do primeiro octeto (00 = 00000000 torna-se 02 = 00000010), resultando em 021a:2bff:fe3c:4d5e. Pela RFC 5952, remove-se o zero à esquerda em 021a: fe80::21a:2bff:fe3c:4d5e.',
  },
  {
    id: 'sim12_5',
    topicTag: 'Endereços Multicast IPv6 Bem Conhecidos e Nó Solicitado',
    sectionId: 'mod12-sec5',
    difficulty: 'Fácil',
    statement:
      'Um roteador IPv6 habilitado em uma LAN envia periodicamente mensagens ICMPv6 RA (Router Advertisement) para informar aos dispositivos conectados o prefixo da sub-rede e o gateway padrão disponível.\n\nO endereço multicast IPv6 de destino utilizado pelo roteador nesse anúncio periódico é:',
    options: [
      {
        letter: 'A',
        text: 'FF02::2',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'FF02::2 destina-se apenas aos roteadores (recebe mensagens RS enviadas pelos hosts), não aos anúncios RA.',
      },
      {
        letter: 'B',
        text: 'FF02::1:2',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'FF02::1:2 identifica todos os servidores e relays DHCPv6 no enlace local.',
      },
      {
        letter: 'C',
        text: 'FF02::5',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'FF02::5 é reservado ao grupo multicast de todos os roteadores OSPFv3.',
      },
      {
        letter: 'D',
        text: 'FF02::1',
      },
      {
        letter: 'E',
        text: 'FE80::1',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'FE80::1 é um endereço unicast Link-Local típico de origem do RA, nunca o grupo multicast de destino.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Mensagens RA periódicas enviadas pelos roteadores destinam-se a todos os nós habilitados para IPv6 no enlace local, representados pelo endereço multicast bem conhecido FF02::1 (All-Nodes).',
  },
  {
    id: 'sim12_6',
    topicTag: 'Sub-redes IPv6 Utilizando o ID de Sub-rede',
    sectionId: 'mod12-sec6',
    difficulty: 'Média',
    statement:
      'No planejamento de um campus universitário, o provedor concedeu o bloco 2001:db8:1234::/48. O engenheiro reserva os 16 bits do 4º hexteto para identificar sub-redes /64 distintas em cada bloco acadêmico.\n\nConsiderando o uso de sub-redes sequenciais em hexadecimal, a sub-rede imediatamente posterior a 2001:db8:1234:000f::/64 é:',
    options: [
      {
        letter: 'A',
        text: '2001:db8:1234:10::/64',
      },
      {
        letter: 'B',
        text: '2001:db8:1234:000g::/64',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O sistema hexadecimal aceita apenas dígitos de 0 a 9 e letras de a a f; o símbolo g não existe.',
      },
      {
        letter: 'C',
        text: '2001:db8:1234:11::/64',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Pula indevidamente o valor hexadecimal 0010 (16 em decimal), indo direto para 0011 (17 em decimal).',
      },
      {
        letter: 'D',
        text: '2001:db8:1234:f0::/64',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Incrementa multiplicando por 16 (f0 = 240 em decimal) em vez de somar 1 em hexadecimal (10 = 16 em decimal).',
      },
      {
        letter: 'E',
        text: '2001:db8:1235:0::/64',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Altera o 3º hexteto (parte fixa do prefixo /48 fornecido pelo provedor), saindo do bloco alocado.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Como o ID de sub-rede está em hexadecimal, o valor imediatamente seguinte a 000f (15 em decimal) é 0010 (16 em decimal), que na forma comprimida RFC 5952 escreve-se 2001:db8:1234:10::/64.',
  },
  {
    id: 'sim12_7',
    topicTag: 'Transição IPv4 para IPv6, Estrutura e Representação (RFC 5952)',
    sectionId: 'mod12-sec1',
    difficulty: 'Média',
    statement:
      'Em um exame de auditoria de roteamento, um analista se depara com o endereço IPv6 comprimido 2001:db8:0:0:1:: e precisa expandir exatamente todos os seus 8 hextetos em um relatório técnico.\n\nA forma expandida completa correspondente a esse endereço é:',
    options: [
      {
        letter: 'A',
        text: '2001:0db8:0000:0000:0001:0000:0000:0001',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inventa o dígito 1 no último hexteto; o endereço original termina com :: (todos os últimos hextetos nulos).',
      },
      {
        letter: 'B',
        text: '2001:0db8:0000:0000:0001:0000:0000',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Apresenta apenas 7 hextetos (112 bits), faltando o oitavo hexteto para completar os 128 bits do IPv6.',
      },
      {
        letter: 'C',
        text: '2001:0db8:0000:0001:0000:0000:0000:0000',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Omite um hexteto 0000 antes do 0001 e coloca quatro hextetos nulos depois, deslocando o prefixo.',
      },
      {
        letter: 'D',
        text: '2001:db80:0000:0000:1000:0000:0000:0000',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Preenche com zeros à direita (db80 e 1000) em vez de zeros à esquerda (0db8 e 0001), alterando completamente o endereço.',
      },
      {
        letter: 'E',
        text: '2001:0db8:0000:0000:0001:0000:0000:0000',
      },
    ],
    correctLetter: 'E',
    justification:
      'O endereço 2001:db8:0:0:1:: exibe 5 hextetos explícitos (2001, db8, 0, 0 e 1). Logo, o operador :: no final expande-se para 8 - 5 = 3 hextetos nulos (0000:0000:0000), completando 2001:0db8:0000:0000:0001:0000:0000:0000.',
  },
  {
    id: 'sim12_8',
    topicTag: 'Tipos de Endereços IPv6: Unicast, Multicast e Anycast',
    sectionId: 'mod12-sec2',
    difficulty: 'Difícil',
    statement:
      'Uma empresa global de entrega de conteúdo (CDN) configura o mesmo endereço IPv6 unicast 2001:db8:5000::53 em servidores DNS situados em São Paulo, Lisboa e Tóquio, anunciando o prefixo pelo protocolo de roteamento.\n\nSobre esse recurso do IPv6, analise as afirmativas:\n\nI — Trata-se de um endereço Anycast, que entrega o pacote ao nó topologicamente mais próximo.\nII — O endereço Anycast possui um prefixo próprio exclusivo fora do intervalo unicast (FF80::/10).\nIII — Essa abordagem aumenta a redundância e reduz a latência para consultas DNS dos clientes.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, apenas, pois a duplicação do endereço impede qualquer ganho de redundância.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Se um nó ficar indisponível, o roteamento redireciona automaticamente ao próximo nó ativo, gerando alta redundância.',
      },
      {
        letter: 'B',
        text: 'I e III, apenas, pois Anycast reutiliza endereços unicast normais sem prefixo próprio.',
      },
      {
        letter: 'C',
        text: 'II, apenas, pois FF80::/10 é o bloco oficial reservado exclusivamente para Anycast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Não existe faixa exclusiva para endereços Anycast no IPv6; eles são escolhidos diretamente do espaço unicast.',
      },
      {
        letter: 'D',
        text: 'II e III, apenas, já que esse cenário descreve multicast e não Anycast.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Multicast entrega a todos os membros do grupo simultaneamente; aqui o pacote vai apenas ao nó mais próximo (Anycast).',
      },
      {
        letter: 'E',
        text: 'I, II e III, pois qualquer endereço unicast torna-se multicast quando repetido.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O item II é falso porque Anycast não possui prefixo dedicado FF80::/10.',
      },
    ],
    correctLetter: 'B',
    justification:
      'No IPv6, Anycast é um endereço unicast comum atribuído deliberadamente a múltiplos nós. O protocolo de roteamento encaminha cada pacote ao nó mais próximo, reduzindo latência e oferecendo redundância automática. Não existe um prefixo especial separado para Anycast.',
  },
  {
    id: 'sim12_9',
    topicTag: 'Atribuição Dinâmica de GUA e LLA: SLAAC, DHCPv6 e EUI-64',
    sectionId: 'mod12-sec4',
    difficulty: 'Difícil',
    statement:
      'Um analista investiga por que máquinas Windows em uma sub-rede IPv6 recebem seus endereços GUA com IDs de interface totalmente aleatórios mesmo quando o roteador envia mensagens RA com SLAAC puro (M=0, O=0).\n\nComparando a geração aleatória com o processo EUI-64, todas as afirmativas estão corretas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'A geração aleatória dificulta o rastreamento do endereço MAC físico do usuário na internet.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: proteger a privacidade evitando expor o MAC é o principal motivo do IID aleatório.',
      },
      {
        letter: 'B',
        text: 'O Windows passou a adotar IDs de interface aleatórios por padrão em substituição ao EUI-64.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: desde o Windows Vista, o sistema operacional gera o IID aleatoriamente por padrão.',
      },
      {
        letter: 'C',
        text: 'Mesmo com geração aleatória, o host realiza DAD via ICMPv6 para evitar endereços duplicados.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta: o DAD (Duplicate Address Detection) verifica a unicidade do endereço candidato antes da ativação.',
      },
      {
        letter: 'D',
        text: 'Um MAC iniciado em 02 resulta em 02 no EUI-64, pois o 7º bit só muda quando vale zero.',
      },
      {
        letter: 'E',
        text: 'Roteadores Cisco IOS usam EUI-64 por padrão ao criar um LLA automático em uma interface.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta: interfaces Cisco IOS derivam o LLA automático via EUI-64 a partir do MAC queimado.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No padrão IEEE EUI-64, o 7º bit (bit U/L) do primeiro octeto é sempre **invertido** — muda de 0 para 1 e também de 1 para 0. Assim, um MAC iniciado em 02 (00000010) tem o 7º bit alterado para 0, resultando em 00 (00000000), e não 02.',
  },
  {
    id: 'sim12_10',
    topicTag: 'Endereços Multicast IPv6 Bem Conhecidos e Nó Solicitado',
    sectionId: 'mod12-sec5',
    difficulty: 'Média',
    statement:
      'Um switch gerenciável e um analisador Wireshark monitoram o tráfego Neighbor Solicitation destinado ao endereço IPv6 unicast 2001:db8:10::5a:00ff em uma rede Ethernet.\n\nO endereço multicast de camada 3 (Solicited-Node) e o correspondente endereço MAC multicast Ethernet de destino são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'FF02::1:FF00:FF e 01-00-5E-00-00-FF',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Descarta o byte 5a dos últimos 24 bits e usa o prefixo MAC 01-00-5E- (exclusivo do multicast IPv4).',
      },
      {
        letter: 'B',
        text: 'FF02::1:FF5A:FF e 01-00-5E-5A-00-FF',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Calcula corretamente o Solicited-Node em L3, mas aplica o prefixo Ethernet errado (01-00-5E- em vez de 33-33-).',
      },
      {
        letter: 'C',
        text: 'FF02::1:FF5A:FF e 33-33-FF-5A-00-FF',
      },
      {
        letter: 'D',
        text: 'FF02::1:FF05:A00F e 33-33-FF-05-A0-0F',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Desloca os dígitos hexadecimais em um nibble ao extrair os 24 bits finais (que são 5a00ff, e não 05a00f).',
      },
      {
        letter: 'E',
        text: 'FF02::2:FF5A:FF e 33-33-FF-5A-00-FF',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca o prefixo FF02::1:FF00:0/104 por FF02::2:FF00:0/104, associando incorretamente ao grupo de roteadores.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Em 2001:db8:10::5a:00ff, os últimos 24 bits (6 dígitos hex) são 5a00ff. Anexando ao prefixo FF02::1:FF00:0/104 obtém-se FF02::1:FF5A:FF (comprimido). O mapeamento Ethernet concatena 33-33- aos últimos 32 bits (FF5A:00FF), gerando 33-33-FF-5A-00-FF.',
  },
  {
    id: 'sim12_11',
    topicTag: 'Configuração Estática de GUA e LLA no Cisco IOS e em Hosts',
    sectionId: 'mod12-sec3',
    difficulty: 'Média',
    statement:
      'Durante uma verificação pós-manutenção em um roteador Cisco IOS, o administrador executa o comando show ipv6 interface gigabitethernet 0/0/0 e observa os grupos multicast associados à interface.\n\nAlém dos endereços de nó solicitado derivados do LLA e do GUA, a presença simultânea de FF02::1 e FF02::2 na saída confirma que:',
    options: [
      {
        letter: 'A',
        text: 'o roteamento IPv6 unicast global (ipv6 unicast-routing) está ativo.',
      },
      {
        letter: 'B',
        text: 'a interface foi configurada obrigatoriamente com DHCPv6 stateful.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A associação a FF02::2 ocorre pelo roteamento IPv6 global ativo, não exigindo servidor DHCPv6 stateful.',
      },
      {
        letter: 'C',
        text: 'o protocolo OSPFv3 já formou adjacência completa com o roteador vizinho.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'OSPFv3 adiciona os grupos FF02::5 e FF02::6; FF02::2 indica apenas que o dispositivo opera como roteador IPv6.',
      },
      {
        letter: 'D',
        text: 'a interface opera apenas em modo switch de camada 2 (switchport).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Interfaces L2 não ingressam em grupos multicast IPv6 de camada 3 nem no grupo de roteadores FF02::2.',
      },
      {
        letter: 'E',
        text: 'os endereços GUA foram desativados e apenas o tráfego local é aceito.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A interface mantém seu GUA ativo e encaminha tráfego roteado; FF02::1 e FF02::2 apenas indicam os grupos de controle.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Todo nó IPv6 ingressa em FF02::1 (todos os nós). Já o ingresso automático em FF02::2 (todos os roteadores) ocorre especificamente quando o comando global ipv6 unicast-routing está habilitado no roteador Cisco IOS.',
  },
  {
    id: 'sim12_12',
    topicTag: 'Sub-redes IPv6 Utilizando o ID de Sub-rede',
    sectionId: 'mod12-sec6',
    difficulty: 'Fácil',
    statement:
      'Um analista recebe um bloco IPv6 com prefixo /60 para segmentar uma pequena filial em sub-redes padronizadas de comprimento /64.\n\nConsiderando o número de bits disponíveis no campo ID de sub-rede, a quantidade de sub-redes /64 que podem ser formadas é:',
    options: [
      {
        letter: 'A',
        text: '4 sub-redes',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Confunde a quantidade de bits (4 bits) com o total de sub-redes (2^4 = 16).',
      },
      {
        letter: 'B',
        text: '8 sub-redes',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '8 equivale a 2^3 (prefixo /61 -> /64), um bit a menos que o intervalo disponível.',
      },
      {
        letter: 'C',
        text: '14 sub-redes',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Subtrai indevidamente 2 endereços (prática de hosts IPv4), o que não se aplica a sub-redes IPv6.',
      },
      {
        letter: 'D',
        text: '256 sub-redes',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '256 equivale a 8 bits (prefixo /56 -> /64), e não aos 4 bits entre /60 e /64.',
      },
      {
        letter: 'E',
        text: '16 sub-redes',
      },
    ],
    correctLetter: 'E',
    justification:
      'Entre /60 e /64 existem exatamente 64 - 60 = 4 bits (um único dígito hexadecimal ou nibble, variando de 0 a f), possibilitando 2^4 = 16 sub-redes /64.',
  },
  {
    id: 'sim12_13',
    topicTag: 'Tipos de Endereços IPv6: Unicast, Multicast e Anycast',
    sectionId: 'mod12-sec2',
    difficulty: 'Média',
    statement:
      'Em um ambiente de laboratório de segurança, um pesquisador observa que o endereço de origem de um pacote ICMPv6 enviado por um host recém-conectado é :: (todos os zeros) antes mesmo da atribuição do seu endereço definitivo.\n\nO uso do endereço não especificado ::/128 como origem ocorre porque o host:',
    options: [
      {
        letter: 'A',
        text: 'está tentando enviar um pacote de broadcast para todos os nós da internet.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Não existe broadcast no IPv6, e ::/128 jamais é encaminhado pelos roteadores para a internet.',
      },
      {
        letter: 'B',
        text: 'desabilitou permanentemente o protocolo IPv6 na interface Ethernet local.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Se o IPv6 estivesse desabilitado, o host sequer enviaria pacotes ICMPv6 na rede.',
      },
      {
        letter: 'C',
        text: 'ainda não possui um endereço IPv6 válido confirmado e está executando DAD ou RS.',
      },
      {
        letter: 'D',
        text: 'está usando um endereço multicast temporário para mascarar sua origem.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '::/128 é um endereço unicast especial não especificado, e não um endereço multicast (FF00::/8).',
      },
      {
        letter: 'E',
        text: 'foi configurado estaticamente com o endereço de loopback da pilha local.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O endereço de loopback é ::1/128 (não ::/128) e nunca trafega em quadros externos pelo enlace físico.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O endereço não especificado ::/128 indica a ausência de um endereço IPv6 configurado/validado na interface. Ele é usado exclusivamente como endereço de origem (nunca destino) em mensagens iniciais como DAD e RS, desempenhando papel equivalente a 0.0.0.0 no IPv4.',
  },
  {
    id: 'sim12_14',
    topicTag: 'Atribuição Dinâmica de GUA e LLA: SLAAC, DHCPv6 e EUI-64',
    sectionId: 'mod12-sec4',
    difficulty: 'Média',
    statement:
      'Um administrador precisa configurar um roteador de filial para informar às estações que devem obter tanto seus endereços IPv6 globais quanto as informações de servidor DNS diretamente junto a um servidor DHCPv6 centralizado, mantendo controle de todas as concessões ativas.\n\nA combinação de flags no anúncio RA (Router Advertisement) e o método correspondente são:',
    options: [
      {
        letter: 'A',
        text: 'M=0 e O=0 — método SLAAC somente, sem consulta DHCPv6.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Com M=0 e O=0, o host não contata nenhum servidor DHCPv6 e gera o endereço sozinho via SLAAC.',
      },
      {
        letter: 'B',
        text: 'M=0 e O=1 — método SLAAC com DHCPv6 stateless.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'No modo stateless (M=0, O=1), o servidor DHCPv6 fornece apenas DNS/domínio e não controla concessões de GUA.',
      },
      {
        letter: 'C',
        text: 'M=0 e O=1 — método DHCPv6 stateful completo.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Para indicar DHCPv6 stateful, a flag M (Managed Address Configuration) precisa estar obrigatoriamente em 1.',
      },
      {
        letter: 'D',
        text: 'M=1 — método DHCPv6 stateful com concessões.',
      },
      {
        letter: 'E',
        text: 'M=1 e O=0 — desativação do ICMPv6 na sub-rede.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'As flags M e O são transmitidas justamente dentro da mensagem ICMPv6 RA e não desabilitam o protocolo.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Quando a flag M (Managed) está definida como 1 na mensagem RA, o roteador instrui os clientes a utilizarem o método DHCPv6 Stateful, no qual o servidor DHCPv6 entrega e mantém o registro de estado de todos os endereços IPv6 concedidos e opções adicionais.',
  },
  {
    id: 'sim12_15',
    topicTag: 'Sub-redes IPv6 Utilizando o ID de Sub-rede',
    sectionId: 'mod12-sec6',
    difficulty: 'Difícil',
    statement:
      'Durante a revisão de uma tabela de endereçamento corporativa, o arquiteto analisa quatro prefixos IPv6 planejados para distribuir sub-redes /64:\n\nI — Um bloco /56 permite alocar 256 sub-redes /64 alinhadas em 2 dígitos hexadecimais.\nII — Um bloco /52 permite alocar 4.096 sub-redes /64 alinhadas em 3 dígitos hexadecimais.\nIII — Um bloco /62 oferece 4 sub-redes /64, mas não está alinhado a limite de nibble.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I e II, apenas, pois /62 também respeita o limite de nibble hexadecimal.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '62 não é múltiplo de 4 (62 / 4 = 15,5 nibbles); portanto, o limite de /62 cai no meio de um dígito hexadecimal.',
      },
      {
        letter: 'B',
        text: 'I, II e III, pois todas atendem exatamente à fórmula 2^(64 - prefixo).',
      },
      {
        letter: 'C',
        text: 'I e III, apenas, porque /52 oferece 16 sub-redes e não 4.096 sub-redes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Confunde /52 (12 bits -> 4.096 sub-redes) com /60 (4 bits -> 16 sub-redes).',
      },
      {
        letter: 'D',
        text: 'II e III, apenas, porque /56 oferece 128 sub-redes em vez de 256.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Em /56 restam 8 bits até /64 (2^8 = 256 sub-redes); 128 seria 2^7 (/57).',
      },
      {
        letter: 'E',
        text: 'I, apenas, pois prefixos acima de /56 são proibidos para divisão em /64.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Não existe tal proibição; /58, /60 e /62 podem ser normalmente subdivididos em sub-redes /64.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Aplicando 2^(64 - prefixo): em /56 temos 8 bits = 2 nibbles = 256 sub-redes; em /52 temos 12 bits = 3 nibbles = 4.096 sub-redes; e em /62 temos 2 bits = 4 sub-redes, porém 62 não é múltiplo de 4 (fica fora do limite de nibble). Logo, as três afirmativas estão corretas.',
  },
];
