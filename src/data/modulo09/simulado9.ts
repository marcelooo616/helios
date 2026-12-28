import type { CesgranrioQuestion } from '../../types/course';

export const simulado9: CesgranrioQuestion[] = [
  {
    id: 'sim9_1',
    topicTag: 'Endereços MAC vs. IP na Comunicação em Rede',
    sectionId: 'mod9-sec1',
    difficulty: 'Fácil',
    statement:
      'Em uma rede corporativa Ethernet, uma estação envia dados para uma impressora instalada na mesma sala e conectada ao mesmo switch e à mesma VLAN.\n\nNesse cenário de comunicação local, o endereço MAC de destino do quadro Ethernet enviado pela estação pertence:',
    options: [
      {
        letter: 'A',
        text: 'À placa de rede da própria impressora de destino final.',
      },
      {
        letter: 'B',
        text: 'À interface GigabitEthernet mais próxima do roteador local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O MAC do gateway padrão só é usado quando o destino está em outra sub-rede (rede remota).',
      },
      {
        letter: 'C',
        text: 'À porta física do switch onde o cabo da estação está conectado.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Switches L2 encaminham quadros transparentemente sem usar o MAC da porta como destino do tráfego do usuário.',
      },
      {
        letter: 'D',
        text: 'Ao endereço de broadcast global 255.255.255.255 de Camada 3.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '255.255.255.255 é endereço IPv4 de broadcast de Camada 3, e não endereço MAC de destino L2.',
      },
      {
        letter: 'E',
        text: 'Ao servidor DHCP responsável por atribuir endereços na VLAN.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O servidor DHCP atua na concessão de configuração IP e não intermedia quadros locais para a impressora.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Quando origem e destino pertencem ao mesmo segmento de rede local (mesma sub-rede IP), a entrega ocorre diretamente em Camada 2 usando o endereço MAC da interface do próprio host de destino.',
  },
  {
    id: 'sim9_2',
    topicTag: 'Protocolo ARP: Solicitação, Resposta e Encapsulamento',
    sectionId: 'mod9-sec2',
    difficulty: 'Fácil',
    statement:
      'Ao capturar quadros ARP Request na rede local, um técnico observa que o cabeçalho Ethernet foi preenchido com um endereço físico especial para atingir todas as estações.\n\nO endereço MAC de destino do quadro Ethernet e o MAC alvo no payload ARP Request são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '00-00-00-00-00-00 e FF-FF-FF-FF-FF-FF.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os campos: o quadro Ethernet exige broadcast (todos Fs) e o payload traz zeros pois o MAC ainda é desconhecido.',
      },
      {
        letter: 'B',
        text: '33-33-FF-00-00-01 e 00-00-00-00-00-00.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O prefixo 33-33 pertence ao multicast Ethernet do IPv6, e não ao ARP utilizado em IPv4.',
      },
      {
        letter: 'C',
        text: 'FF-FF-FF-FF-FF-FF e 00-00-00-00-00-00.',
      },
      {
        letter: 'D',
        text: 'FF-FF-FF-FF-FF-FF e FF-FF-FF-FF-FF-FF.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Generaliza o valor de broadcast para o campo Target MAC do payload ARP, onde o padrão preenche zeros.',
      },
      {
        letter: 'E',
        text: '01-00-5E-00-00-01 e 00-00-00-00-00-00.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          '01-00-5E-00-00-01 é o MAC multicast IPv4 de todos os nós, mas o ARP Request usa broadcast Ethernet.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O quadro Ethernet de um ARP Request utiliza o destino de broadcast FF-FF-FF-FF-FF-FF para ser inundado na LAN, enquanto o campo Target Hardware Address (MAC alvo) no payload ARP é preenchido com 00-00-00-00-00-00 por ser desconhecido.',
  },
  {
    id: 'sim9_3',
    topicTag: 'Neighbor Discovery (ND) e Mensagens ICMPv6',
    sectionId: 'mod9-sec4',
    difficulty: 'Fácil',
    statement:
      'Um administrador precisa documentar as mensagens ICMPv6 padronizadas pela RFC 4861 utilizadas pelo protocolo Neighbor Discovery (ND) em redes IPv6.\n\nO conjunto que contém **APENAS** mensagens pertencentes ao protocolo Neighbor Discovery é:',
    options: [
      {
        letter: 'A',
        text: 'RS, RA, ARP Request, ARP Reply e Redirect.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'ARP Request e ARP Reply pertencem ao protocolo ARP (IPv4) e não fazem parte do ND em ICMPv6.',
      },
      {
        letter: 'B',
        text: 'NS, NA, Echo Request, Echo Reply e Redirect.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Echo Request (128) e Echo Reply (129) são mensagens de teste do ping ICMPv6, não do protocolo ND.',
      },
      {
        letter: 'C',
        text: 'RS, RA, NS, NA e Time Exceeded.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Time Exceeded é mensagem de erro ICMPv6 usada por traceroute/expiração de Hop Limit, não pelo ND.',
      },
      {
        letter: 'D',
        text: 'NS, NA, Destination Unreachable, RS e RA.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Destination Unreachable reporta erro de entrega ICMPv6, não integrando as cinco mensagens do ND.',
      },
      {
        letter: 'E',
        text: 'RS, RA, NS, NA e Redirect.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A RFC 4861 define exatamente cinco mensagens ICMPv6 para o protocolo Neighbor Discovery: Router Solicitation (RS, 133), Router Advertisement (RA, 134), Neighbor Solicitation (NS, 135), Neighbor Advertisement (NA, 136) e Redirect (137).',
  },
  {
    id: 'sim9_4',
    topicTag: 'Tabela ARP, Comandos de Verificação e Segurança',
    sectionId: 'mod9-sec3',
    difficulty: 'Fácil',
    statement:
      'Ao analisar a saída do comando show ip arp em um roteador Cisco, um analista nota que uma linha apresenta um hífen (-) na coluna Age (min).\n\nEsse hífen indica corretamente que a entrada exibida corresponde:',
    options: [
      {
        letter: 'A',
        text: 'A um host remoto alcançado por rota estática configurada na interface.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A tabela ARP não armazena entradas para hosts remotos, mas apenas para o enlace diretamente conectado.',
      },
      {
        letter: 'B',
        text: 'Ao endereço IP e MAC da própria interface local do roteador Cisco.',
      },
      {
        letter: 'C',
        text: 'A uma resolução ARP que falhou e entrou em estado incompleto no cache.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Falhas de resolução aparecem como Incomplete na coluna Hardware Addr, e não como hífen em Age.',
      },
      {
        letter: 'D',
        text: 'A uma entrada dinâmica recém-aprendida que expirará em exatamente 1 minuto.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Entradas dinâmicas aprendidas começam em 0 minuto e sobem até o limite do arp timeout (240 minutos).',
      },
      {
        letter: 'E',
        text: 'A um registro bloqueado automaticamente pelo recurso Dynamic ARP Inspection.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O DAI descarta pacotes inválidos na porta do switch e não cria linhas com hífen na tabela ARP.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Na saída do comando show ip arp no Cisco IOS, o caractere hífen (-) na coluna Age (min) indica que aquele mapeamento pertence à própria interface local do roteador, não estando sujeito a expiração dinâmica.',
  },
  {
    id: 'sim9_5',
    topicTag: 'Resolução de Endereços IPv6 e Multicast Solicited-Node',
    sectionId: 'mod9-sec5',
    difficulty: 'Fácil',
    statement:
      'Um analista de operações precisa inspecionar o cache de vizinhos IPv6 (Neighbor Cache) em um roteador Cisco IOS e em uma estação Linux moderna (pacote iproute2).\n\nOs comandos adequados para essas duas plataformas são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'show ip arp e arp -n.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Ambos os comandos exibem exclusivamente a tabela ARP do protocolo IPv4, sem listar vizinhos IPv6.',
      },
      {
        letter: 'B',
        text: 'show mac address-table e ip addr show.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Listam respectivamente a tabela CAM de portas do switch e os endereços locais das interfaces Linux.',
      },
      {
        letter: 'C',
        text: 'show ipv6 interface brief e ping6.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Exibem o resumo das interfaces IPv6 e testam conectividade, sem listar o Neighbor Cache.',
      },
      {
        letter: 'D',
        text: 'show ipv6 neighbors e ip -6 neigh show.',
      },
      {
        letter: 'E',
        text: 'show ipv6 neighbors e arp -a.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o comando do Cisco IOS, mas arp -a exibe apenas entradas ARP IPv4 no Linux.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Para consultar o Neighbor Cache IPv6, utiliza-se show ipv6 neighbors no Cisco IOS e ip -6 neigh show no Linux com iproute2 (no Windows, utiliza-se netsh interface ipv6 show neighbors).',
  },
  {
    id: 'sim9_6',
    topicTag: 'Endereços MAC vs. IP na Comunicação em Rede',
    sectionId: 'mod9-sec1',
    difficulty: 'Média',
    statement:
      'Considere a topologia: Host X (IP 192.168.10.2, MAC AA) -> R1 (G0/0: 192.168.10.1, MAC BB; G0/1: 172.16.0.1, MAC CC) -> Servidor Y (IP 172.16.0.9, MAC DD). Não há NAT ativo em R1.\n\nQuando o pacote IPv4 deixa a interface G0/1 de R1 rumo ao Servidor Y, o cabeçalho contém:',
    options: [
      {
        letter: 'A',
        text: 'MAC origem AA, MAC destino DD, IP origem 192.168.10.2 e IP destino 172.16.0.9.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta os endereços IP e o MAC destino, mas mantém o MAC origem AA do Host X em vez do MAC CC de R1 G0/1.',
      },
      {
        letter: 'B',
        text: 'MAC origem CC, MAC destino DD, IP origem 192.168.10.2 e IP destino 172.16.0.9.',
      },
      {
        letter: 'C',
        text: 'MAC origem BB, MAC destino DD, IP origem 172.16.0.1 e IP destino 172.16.0.9.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Usa o MAC BB da interface de entrada de R1 e altera indevidamente o IP de origem como se houvesse NAT.',
      },
      {
        letter: 'D',
        text: 'MAC origem CC, MAC destino DD, IP origem 172.16.0.1 e IP destino 172.16.0.9.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Acerta os endereços MAC do segundo trecho, mas substitui o IP de origem do Host X pelo da interface de R1.',
      },
      {
        letter: 'E',
        text: 'MAC origem AA, MAC destino BB, IP origem 192.168.10.2 e IP destino 172.16.0.9.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Descreve os endereços MAC do primeiro trecho (Host X -> R1 G0/0), e não os do trecho de saída (G0/1 -> Servidor Y).',
      },
    ],
    correctLetter: 'B',
    justification:
      'Ao reencapsular o pacote para o segmento 172.16.0.0/24 na interface G0/1, R1 define o MAC de origem como CC (G0/1) e o MAC de destino como DD (Servidor Y). Sem NAT, os IPs origem (192.168.10.2) e destino (172.16.0.9) não mudam.',
  },
  {
    id: 'sim9_7',
    topicTag: 'Tabela ARP, Comandos de Verificação e Segurança',
    sectionId: 'mod9-sec3',
    difficulty: 'Média',
    statement:
      'Um firewall foi substituído de emergência mantendo o mesmo IP do gateway padrão, mas passando a operar com outra placa de rede (novo MAC).\n\nPara forçar imediatamente a atualização das entradas dinâmicas antigas na estação Windows e no roteador Cisco, os comandos são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'ipconfig /release e clear ip route *.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Libera a concessão DHCP no Windows e limpa a tabela de roteamento IPv4 no Cisco, sem limpar o cache ARP.',
      },
      {
        letter: 'B',
        text: 'arp -a e show ip arp.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Ambos são comandos apenas de leitura/visualização; não removem mapeamentos obsoletos da tabela ARP.',
      },
      {
        letter: 'C',
        text: 'netsh winsock reset e reload.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'São ações desproporcionais de reinicialização que não correspondem à limpeza específica do cache ARP.',
      },
      {
        letter: 'D',
        text: 'arp -s * e clear mac address-table dynamic.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'arp -s adiciona entradas estáticas e clear mac address-table atua na tabela CAM do switch L2.',
      },
      {
        letter: 'E',
        text: 'arp -d * e clear arp-cache.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Para remover entradas dinâmicas antigas da tabela ARP imediatamente e forçar nova resolução, utiliza-se arp -d * no Windows (elevado) e clear arp-cache no modo privilegiado do Cisco IOS.',
  },
  {
    id: 'sim9_8',
    topicTag: 'Protocolo ARP: Solicitação, Resposta e Encapsulamento',
    sectionId: 'mod9-sec2',
    difficulty: 'Média',
    statement:
      'Após reiniciar um segmento local, o comando ping 192.168.5.20 em um roteador Cisco IOS retornou a saída ".!!!!" (um ponto e quatro exclamações).\n\nConsiderando o funcionamento do ARP, o motivo mais provável para a perda do primeiro pacote é que:',
    options: [
      {
        letter: 'A',
        text: 'O roteador descartou o primeiro ICMP para economizar memória RAM da tabela de rotas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O descarte não se relaciona com economia de memória RAM da tabela de roteamento.',
      },
      {
        letter: 'B',
        text: 'O host destino bloqueou o primeiro pacote por exigir handshake TCP de três vias antes do ping.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando ping usa ICMP (sem conexão), não utilizando handshake TCP para iniciar o teste.',
      },
      {
        letter: 'C',
        text: 'O tempo inicial foi consumido pela troca ARP Request/Reply necessária para aprender o MAC destino.',
      },
      {
        letter: 'D',
        text: 'A interface Ethernet entra em modo shutdown após cada teste ICMP e leva 2 segundos para reativar.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Interfaces ativas não entram em shutdown durante transmissões ICMP normais.',
      },
      {
        letter: 'E',
        text: 'O protocolo ARP sempre descarta o primeiro quadro de cada sessão mesmo com o cache já preenchido.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Quando o cache ARP já contém o mapeamento válido, o primeiro pacote ICMP é enviado imediatamente sem timeout.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Com a tabela ARP vazia, o primeiro pacote ICMP Echo Request precisa aguardar a resolução de Camada 2 via ARP Request (broadcast) e ARP Reply (unicast), frequentemente estourando o temporizador do primeiro ping.',
  },
  {
    id: 'sim9_9',
    topicTag: 'Resolução de Endereços IPv6 e Multicast Solicited-Node',
    sectionId: 'mod9-sec5',
    difficulty: 'Média',
    statement:
      'Em uma análise comparativa entre redes IPv4 e IPv6, um engenheiro lista o mapeamento exato de campos e protocolos entre ARP e Neighbor Discovery.\n\nA única correspondência tecnicamente **INCORRETA** entre os dois protocolos é:',
    options: [
      {
        letter: 'A',
        text: 'ARP (RFC 826) no IPv4 corresponde ao Neighbor Discovery (RFC 4861) no IPv6.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Correspondência correta entre as normas oficiais IETF dos dois mecanismos.',
      },
      {
        letter: 'B',
        text: 'EtherType 0x0806 (ARP) no IPv4 corresponde a ICMPv6 em IPv6 (EtherType 0x86DD).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Correspondência verdadeira quanto ao encapsulamento Ethernet dos quadros ARP e IPv6/ICMPv6.',
      },
      {
        letter: 'C',
        text: 'ARP Reply em unicast corresponde a Neighbor Advertisement (tipo 136) em unicast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Correspondência verdadeira: ambos devolvem o MAC resolvido diretamente ao solicitante.',
      },
      {
        letter: 'D',
        text: 'ARP Request em broadcast corresponde a Neighbor Solicitation enviado em broadcast L2.',
      },
      {
        letter: 'E',
        text: 'Tabela ARP (cache IPv4) corresponde ao Neighbor Cache (cache de vizinhos IPv6).',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Correspondência correta entre as estruturas locais de armazenamento de mapeamentos L3-L2.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No IPv6 não existe broadcast em L2 nem em L3. A mensagem Neighbor Solicitation (NS, tipo 135) de resolução de endereço é enviada ao endereço multicast Solicited-Node (FF02::1:FFxx:xxxx / MAC 33:33:FF:xx:xx:xx).',
  },
  {
    id: 'sim9_10',
    topicTag: 'Neighbor Discovery (ND) e Mensagens ICMPv6',
    sectionId: 'mod9-sec4',
    difficulty: 'Média',
    statement:
      'Uma LAN IPv6 possui dois roteadores ativos. Um host envia tráfego pelo primeiro roteador, mas este detecta que o segundo está no mesmo enlace.\n\nComo o segundo roteador oferece um caminho mais curto, ele deve ser usado como próximo salto.\n\nA mensagem ICMPv6 do protocolo ND utilizada para informar esse melhor próximo salto ao host é:',
    options: [
      {
        letter: 'A',
        text: 'Redirect (ICMPv6 tipo 137).',
      },
      {
        letter: 'B',
        text: 'Router Solicitation (ICMPv6 tipo 133).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'RS é enviada pelo host para localizar roteadores disponíveis no enlace, e não para informar melhor salto.',
      },
      {
        letter: 'C',
        text: 'Neighbor Advertisement (ICMPv6 tipo 136).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'NA responde a uma NS informando endereço MAC ou alteração de enlace, sem realizar redirecionamento de rota.',
      },
      {
        letter: 'D',
        text: 'Router Advertisement (ICMPv6 tipo 134).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'RA anuncia prefixos, flags SLAAC/DHCPv6 e o roteador padrão, mas não redireciona fluxos para um destino específico.',
      },
      {
        letter: 'E',
        text: 'Neighbor Solicitation (ICMPv6 tipo 135).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'NS resolve IPv6 em MAC e realiza detecção de endereço duplicado (DAD), não tratando de melhor próximo salto.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A mensagem ICMPv6 Redirect (tipo 137), definida na RFC 4861, é enviada por um roteador a um host para indicar um melhor roteador de próximo salto (next-hop) em direção a um determinado destino IPv6.',
  },
  {
    id: 'sim9_11',
    topicTag: 'Endereços MAC vs. IP na Comunicação em Rede',
    sectionId: 'mod9-sec1',
    difficulty: 'Média',
    statement:
      'Na interface Ethernet de um servidor web em uma LAN IPv4, uma captura mostra cinco sessões simultâneas para clientes em diferentes cidades.\n\nSobre os endereços MAC de destino registrados nesses pacotes de saída do servidor, é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'São todos distintos, pois cada cliente possui um endereço MAC público exclusivo na internet.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Os endereços MAC dos clientes remotos não cruzam roteadores; todos os pacotes remotos vão para o gateway local.',
      },
      {
        letter: 'B',
        text: 'São substituídos pelo endereço de broadcast sempre que há mais de um salto roteado.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Tráfego unicast para clientes remotos usa o MAC unicast do gateway padrão, nunca broadcast.',
      },
      {
        letter: 'C',
        text: 'São iguais ao MAC da interface do gateway padrão (caso haja um único roteador de saída).',
      },
      {
        letter: 'D',
        text: 'São iguais ao MAC do servidor DNS consultado previamente para resolver os nomes.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O MAC do DNS só é usado quando o pacote se destina ao próprio servidor DNS na mesma rede local.',
      },
      {
        letter: 'E',
        text: 'Variam dinamicamente conforme a porta TCP de origem escolhida para cada cliente remoto.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Portas TCP (Camada 4) não alteram o endereço MAC de destino (Camada 2) do próximo salto.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Como todos os cinco clientes estão em redes remotas e há um único gateway padrão local, cada quadro Ethernet de saída do servidor terá o MAC de destino igual ao MAC da interface desse gateway padrão.',
  },
  {
    id: 'sim9_12',
    topicTag: 'Protocolo ARP: Solicitação, Resposta e Encapsulamento',
    sectionId: 'mod9-sec2',
    difficulty: 'Difícil',
    statement:
      'O roteador R1 liga a LAN A (G0/0: 10.1.1.0/24) à LAN B (G0/1: 10.1.2.0/24). O host 10.1.1.10 dispara um ping para 10.1.2.20.\n\nCom todas as tabelas ARP inicialmente vazias, avalie as afirmativas:\n\nI — O host 10.1.1.10 envia ARP Request na LAN A buscando o MAC de 10.1.1.1 (gateway G0/0).\nII — O roteador R1 repassa o ARP Request da LAN A diretamente em broadcast para a LAN B.\nIII — Após receber o pacote em G0/0, R1 envia ARP Request na LAN B buscando o MAC de 10.1.2.20.\nIV — O host 10.1.2.20 responde a R1 com ARP Reply em unicast informando seu endereço MAC.\n\nEstão corretas **APENAS** as afirmativas:',
    options: [
      {
        letter: 'A',
        text: 'I e II.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Roteadores bloqueiam broadcasts L2; portanto II é falsa, além de omitir III e IV que são verdadeiras.',
      },
      {
        letter: 'B',
        text: 'II e III.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Considera verdadeira a propagação de broadcast ARP entre interfaces roteadas (II) e omite I e IV.',
      },
      {
        letter: 'C',
        text: 'I, II e IV.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Aceita a propagação impossível de ARP Request entre sub-redes (II) e ignora o ARP iniciado por R1 na LAN B (III).',
      },
      {
        letter: 'D',
        text: 'I, III e IV.',
      },
      {
        letter: 'E',
        text: 'I, II, III e IV.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Supõe incorretamente que todas as etapas são verdadeiras, mas a etapa II viola a isolação de broadcast pelos roteadores.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O ARP é estritamente local a cada domínio de broadcast: o host A resolve G0/0 na LAN A (I); o roteador não encaminha broadcasts ARP entre interfaces (II é falsa); em seguida R1 inicia um novo ARP Request na LAN B pelo IP 10.1.2.20 (III) e recebe o ARP Reply em unicast (IV).',
  },
  {
    id: 'sim9_13',
    topicTag: 'Neighbor Discovery (ND) e Mensagens ICMPv6',
    sectionId: 'mod9-sec4',
    difficulty: 'Média',
    statement:
      'Durante a implantação de IPv6, um notebook recém-conectado valida se o endereço unicast pretendido já não está em uso na mesma LAN.\n\nNo protocolo Neighbor Discovery, esse procedimento e a mensagem ICMPv6 utilizada correspondem, respectivamente, a:',
    options: [
      {
        letter: 'A',
        text: 'SLAAC e mensagem Router Advertisement (RA, tipo 134).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'SLAAC trata da autoconfiguração do endereço via RA do roteador, não da checagem de duplicidade.',
      },
      {
        letter: 'B',
        text: 'DAD e mensagem Neighbor Solicitation (NS, tipo 135).',
      },
      {
        letter: 'C',
        text: 'NUD e mensagem Router Solicitation (RS, tipo 133).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'NUD verifica acessibilidade de vizinhos já conhecidos e RS procura roteadores no enlace local.',
      },
      {
        letter: 'D',
        text: 'DAD e mensagem Redirect (ICMPv6 tipo 137).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta a sigla DAD, mas Redirect serve apenas para informar um melhor próximo salto em roteamento.',
      },
      {
        letter: 'E',
        text: 'ARP Gratuito e mensagem Neighbor Advertisement (NA, tipo 136).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'ARP Gratuito é técnica de IPv4; no DAD IPv6 o nó inicia sondando o endereço com Neighbor Solicitation (NS).',
      },
    ],
    correctLetter: 'B',
    justification:
      'A Detecção de Endereço Duplicado (DAD — Duplicate Address Detection) faz parte da RFC 4861/4862 e utiliza mensagens Neighbor Solicitation (NS, tipo 135) direcionadas ao endereço Solicited-Node antes de ativar o endereço IPv6 na interface.',
  },
  {
    id: 'sim9_14',
    topicTag: 'Tabela ARP, Comandos de Verificação e Segurança',
    sectionId: 'mod9-sec3',
    difficulty: 'Difícil',
    statement:
      'Em uma auditoria, o analista compara a tabela ARP do roteador, a tabela CAM de um switch L2 e o mecanismo Dynamic ARP Inspection (DAI).\n\nAnalise as afirmações a seguir:\n\nI — A tabela ARP (show ip arp) mapeia endereços IPv4 para endereços MAC do enlace local.\nII — A tabela de endereços MAC do switch (show mac address-table) mapeia endereços IP para portas físicas.\nIII — O DAI valida pacotes ARP em portas não confiáveis usando o banco do DHCP Snooping ou ACLs ARP estáticas.\nIV — Entradas ARP estáticas configuradas manualmente expiram após 14.400 segundos no Cisco IOS.\n\nEstão corretas **APENAS** as afirmações:',
    options: [
      {
        letter: 'A',
        text: 'I e II.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A afirmação II é falsa porque a tabela CAM do switch mapeia MAC para porta e VLAN, não endereços IP.',
      },
      {
        letter: 'B',
        text: 'II e IV.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte as afirmações falsas e verdadeiras: II e IV estão incorretas sobre tabela CAM e entradas estáticas.',
      },
      {
        letter: 'C',
        text: 'I, III e IV.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O prazo de 14.400 s (4 horas) vale para entradas dinâmicas no Cisco IOS; entradas estáticas não expiram.',
      },
      {
        letter: 'D',
        text: 'III e IV.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Omite a afirmação I verdadeira e inclui IV incorreta sobre expiração de entradas ARP estáticas.',
      },
      {
        letter: 'E',
        text: 'I e III.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Estão corretas apenas I e III. A afirmação II é falsa porque show mac address-table mapeia MAC -> porta e VLAN (sem IP); a IV é falsa porque 14.400 s é o arp timeout padrão para entradas dinâmicas, enquanto entradas estáticas não expiram por temporizador.',
  },
  {
    id: 'sim9_15',
    topicTag: 'Resolução de Endereços IPv6 e Multicast Solicited-Node',
    sectionId: 'mod9-sec5',
    difficulty: 'Difícil',
    statement:
      'Um roteador IPv6 precisa resolver o endereço MAC de um host configurado com o endereço unicast global 2001:DB8:ACAD:0050::01FE:89AB.\n\nPelas RFCs 4861 e 2464, o IPv6 Solicited-Node Multicast e o MAC multicast Ethernet de destino da Neighbor Solicitation (NS) são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'FF02::1:FFFE:89AB e 33:33:FF:FE:89:AB.',
      },
      {
        letter: 'B',
        text: 'FF02::1:FF01:89AB e 33:33:FF:01:89:AB.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Captura incorretamente os nibbles 01 em vez dos 24 bits finais exatos FE:89AB do endereço IPv6 alvo.',
      },
      {
        letter: 'C',
        text: 'FF02::1:FFFE:89AB e 33:33:01:FE:89:AB.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Acerta o Solicited-Node IPv6, mas substitui o byte fixo FF pelo byte 01 ao montar o MAC multicast Ethernet.',
      },
      {
        letter: 'D',
        text: 'FF02::1:FFFE:89AB e 01:00:5E:FE:89:AB.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Emprega o prefixo Ethernet multicast IPv4 (01:00:5E) em lugar do prefixo obrigatório para IPv6 (33:33).',
      },
      {
        letter: 'E',
        text: 'FF02::1:FF89:AB00 e 33:33:FF:89:AB:00.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Desloca indevidamente os dígitos hexadecimais finais à esquerda e preenche zeros no octeto menos significativo.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Os últimos 24 bits (6 dígitos hexadecimais) de 2001:DB8:ACAD:0050::01FE:89AB são FE:89AB. Concatenando ao prefixo FF02::1:FF obtém-se FF02::1:FFFE:89AB. Mapeando os últimos 32 bits (FF:FE:89:AB) após 33:33 resulta no MAC 33:33:FF:FE:89:AB.',
  },
];
