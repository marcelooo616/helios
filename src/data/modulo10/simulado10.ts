import type { CesgranrioQuestion } from '../../types/course';

export const simulado10: CesgranrioQuestion[] = [
  {
    id: 'sim10_1',
    topicTag: 'Configurações Iniciais e Proteção de Acesso do Roteador',
    sectionId: 'mod10-sec1',
    difficulty: 'Fácil',
    statement:
      'Ao preparar um roteador Cisco recém-entregue para entrar em operação em uma unidade remota, o analista inicia a configuração pelo prompt Router>.\n\nA sequência correta de comandos para acessar o modo de configuração global e definir o nome do roteador como R-FILIAL é:',
    options: [
      {
        letter: 'A',
        text: 'configure terminal, depois enable e name R-FILIAL.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'configure terminal exige estar primeiro no modo EXEC privilegiado (via enable); além disso, o comando é hostname.',
      },
      {
        letter: 'B',
        text: 'enable, depois configure terminal e description R-FILIAL.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'description documenta interfaces específicas no modo config-if e não altera o nome global do equipamento.',
      },
      {
        letter: 'C',
        text: 'login, depois configure terminal e set host R-FILIAL.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'set host não é um comando válido no Cisco IOS e login serve para habilitar autenticação em linhas.',
      },
      {
        letter: 'D',
        text: 'enable, depois configure terminal e hostname R-FILIAL.',
      },
      {
        letter: 'E',
        text: 'enable, depois hostname R-FILIAL e configure terminal.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'hostname só é aceito dentro do modo de configuração global, após executar configure terminal.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A transição correta no Cisco IOS parte de Router> com enable (para Router#), depois configure terminal (para Router(config)#) e então hostname R-FILIAL.',
  },
  {
    id: 'sim10_2',
    topicTag: 'Configuração de Interfaces IPv4 e IPv6 no Roteador',
    sectionId: 'mod10-sec2',
    difficulty: 'Fácil',
    statement:
      'Em um roteador Cisco responsável por interligar a LAN administrativa ao núcleo, o analista precisa documentar a interface GigabitEthernet0/0/0 com o texto Enlace para LAN Admin.\n\nO comando adequado e o modo CLI onde ele deve ser inserido são:',
    options: [
      {
        letter: 'A',
        text: 'description Enlace para LAN Admin no modo config-if.',
      },
      {
        letter: 'B',
        text: 'banner motd Enlace para LAN Admin no modo config-if.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'banner motd exibe aviso legal pré-login no modo global e não documenta interfaces individuais.',
      },
      {
        letter: 'C',
        text: 'hostname Enlace para LAN Admin no modo config global.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'hostname define apenas o nome do roteador inteiro (sem espaços), não a descrição de uma interface.',
      },
      {
        letter: 'D',
        text: 'description Enlace para LAN Admin no modo EXEC privilegiado.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O comando description só é reconhecido dentro do modo de configuração de interface (config-if).',
      },
      {
        letter: 'E',
        text: 'label Enlace para LAN Admin dentro do modo config-line.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'label não é o comando do Cisco IOS para documentar interfaces e config-line aplica-se a console e VTY.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O comando description <texto> é executado no modo de configuração da interface (config-if) e registra a finalidade operacional daquele enlace em saídas como show interfaces e show running-config.',
  },
  {
    id: 'sim10_3',
    topicTag: 'Verificação de Interfaces e Estados Operacionais',
    sectionId: 'mod10-sec3',
    difficulty: 'Média',
    statement:
      'Após conectar o cabo na porta G0/0/0 de um roteador Cisco, show ip interface brief exibiu Status como administratively down e Protocol como down.\n\nEsse resultado indica que a interface está:',
    options: [
      {
        letter: 'A',
        text: 'Ativa administrativamente, mas com erro de negociação duplex no cabo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Falha física ou de cabo produz down/down, enquanto administratively down aponta desativação por comando.',
      },
      {
        letter: 'B',
        text: 'Operando na Camada 1, mas aguardando encapsulamento válido na Camada 2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esse diagnóstico corresponde ao estado up/down, e não a administratively down/down.',
      },
      {
        letter: 'C',
        text: 'Com o endereço IPv4 duplicado na rede local, bloqueado pelo protocolo ARP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Conflito de IP não coloca a interface do roteador no estado administratively down.',
      },
      {
        letter: 'D',
        text: 'Pronta para rotear pacotes IPv6, porém bloqueada apenas para tráfego IPv4.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O desligamento administrativo afeta toda a porta física, impedindo tanto IPv4 quanto IPv6.',
      },
      {
        letter: 'E',
        text: 'Desligada por configuração (shutdown), necessitando do comando no shutdown.',
      },
    ],
    correctLetter: 'E',
    justification:
      'administratively down/down significa que a interface está administrativamente desligada (estado padrão de fábrica ou após shutdown). É necessário executar no shutdown no modo config-if.',
  },
  {
    id: 'sim10_4',
    topicTag: 'Tabelas de Roteamento IPv4 e IPv6',
    sectionId: 'mod10-sec4',
    difficulty: 'Fácil',
    statement:
      'Para validar quais redes IPv4 e IPv6 um roteador reconhece após ativar as interfaces dual-stack, o administrador precisa exibir ambas as tabelas de roteamento.\n\nOs comandos corretos no modo EXEC privilegiado são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'show ip interface brief e show ipv6 interface brief.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses comandos mostram o resumo de status e IPs das interfaces, mas não exibem as tabelas de roteamento.',
      },
      {
        letter: 'B',
        text: 'show ip route e show ipv6 route.',
      },
      {
        letter: 'C',
        text: 'show routing ipv4 e show routing ipv6.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A sintaxe show routing não existe no Cisco IOS; o comando correto utiliza o termo route.',
      },
      {
        letter: 'D',
        text: 'show ip arp e show ipv6 neighbors.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Esses comandos exibem apenas tabelas de resolução de endereços L3 para L2 na rede local, não rotas.',
      },
      {
        letter: 'E',
        text: 'show ipv6 route e show ip route.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Apresenta os dois comandos corretos, porém com a ordem invertida em relação ao enunciado (IPv4 e IPv6).',
      },
    ],
    correctLetter: 'B',
    justification:
      'No Cisco IOS, show ip route exibe a tabela de roteamento IPv4 e show ipv6 route exibe a tabela de roteamento IPv6, respectivamente.',
  },
  {
    id: 'sim10_5',
    topicTag: 'Gateway Padrão em Hosts e Switches Gerenciáveis',
    sectionId: 'mod10-sec5',
    difficulty: 'Média',
    statement:
      'Um computador PC1 (192.168.10.10/24) precisa transmitir dados para o servidor PC3 (192.168.11.50/24) em outra sub-rede, passando pela interface G0/0/0 (192.168.10.1/24) do roteador R1.\n\nNo quadro Ethernet enviado pelo PC1 na LAN local, os endereços de destino das Camadas 2 e 3 serão, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Endereço MAC do PC3 e endereço IP do gateway padrão (192.168.10.1).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca os destinos: o MAC deve ser do gateway local e o IP de destino permanece o do host remoto PC3.',
      },
      {
        letter: 'B',
        text: 'Endereço MAC do PC3 e endereço IP do PC3 (192.168.11.50).',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O PC1 não obtém o MAC de um host em outra sub-rede via ARP; ele envia o quadro ao MAC do gateway.',
      },
      {
        letter: 'C',
        text: 'Endereço MAC da G0/0/0 de R1 e endereço IP do PC3 (192.168.11.50).',
      },
      {
        letter: 'D',
        text: 'Endereço MAC da G0/0/0 de R1 e endereço IP da G0/0/0 (192.168.10.1).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o MAC de destino do quadro, mas se o IP destino fosse o do roteador o pacote não chegaria ao PC3.',
      },
      {
        letter: 'E',
        text: 'Endereço MAC de broadcast (FF:FF:FF:FF:FF:FF) e IP do PC3 (192.168.11.50).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O encaminhamento unicast ao gateway utiliza o MAC unicast da interface do roteador, não broadcast L2.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Para destinos remotos, o pacote IPv4 preserva o IP final de destino (PC3: 192.168.11.50), enquanto o quadro Ethernet na LAN local é endereçado ao MAC de próximo salto, ou seja, a interface G0/0/0 do roteador R1.',
  },
  {
    id: 'sim10_6',
    topicTag: 'Configuração de Interfaces IPv4 e IPv6 no Roteador',
    sectionId: 'mod10-sec2',
    difficulty: 'Média',
    statement:
      'Um engenheiro planeja configurar um enlace WAN ponto a ponto IPv4 entre dois roteadores utilizando a sub-rede 209.165.200.224/30 para economizar endereços públicos.\n\nA máscara decimal pontuada, o primeiro IP válido para R1 e o endereço de broadcast dessa sub-rede são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '255.255.255.248, 209.165.200.225 e 209.165.200.231.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '255.255.255.248 equivale a /29 (bloco de 8 endereços), não ao prefixo /30 (bloco de 4 endereços).',
      },
      {
        letter: 'B',
        text: '255.255.255.252, 209.165.200.224 e 209.165.200.227.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '209.165.200.224 é o endereço de rede e não pode ser usado como primeiro IP útil do roteador R1.',
      },
      {
        letter: 'C',
        text: '255.255.255.252, 209.165.200.226 e 209.165.200.228.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '209.165.200.226 é o segundo IP útil e .228 já pertence à próxima sub-rede /30.',
      },
      {
        letter: 'D',
        text: '255.255.255.240, 209.165.200.225 e 209.165.200.239.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '255.255.255.240 corresponde a /28 (bloco de 16 endereços), gerando tamanho de sub-rede incorreto.',
      },
      {
        letter: 'E',
        text: '255.255.255.252, 209.165.200.225 e 209.165.200.227.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O prefixo /30 equivale à máscara 255.255.255.252 (bloco de 4 endereços). Para a rede 209.165.200.224/30, os hosts úteis são .225 e .226, e o endereço de broadcast é .227.',
  },
  {
    id: 'sim10_7',
    topicTag: 'Tabelas de Roteamento IPv4 e IPv6',
    sectionId: 'mod10-sec4',
    difficulty: 'Difícil',
    statement:
      'Considere a saída parcial de show ipv6 route em um roteador Cisco com interfaces dual-stack ativas:\n\nC   2001:DB8:ACAD:10::/64 [0/0] via GigabitEthernet0/0/0\nL   2001:DB8:ACAD:10::1/128 [0/0] via GigabitEthernet0/0/0\nL   FF00::/8 [0/0] via Null0, receive\n\nAnalise as afirmações abaixo:\n\nI — A entrada C representa toda a sub-rede IPv6 diretamente conectada à interface G0/0/0.\nII — A entrada L FF00::/8 via Null0 é inserida automaticamente para lidar com multicast recebido.\nIII — A distância administrativa de rotas diretamente conectadas e locais exibida em [0/0] é 0.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, II e III, refletindo com exatidão o comportamento do Cisco IOS.',
      },
      {
        letter: 'B',
        text: 'I e II apenas, pois rotas conectadas têm distância administrativa igual a 1.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Distância administrativa 1 pertence a rotas estáticas; rotas conectadas e locais possuem AD igual a 0.',
      },
      {
        letter: 'C',
        text: 'II e III apenas, pois a entrada C representa apenas o endereço unicast global da porta.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A entrada L /128 representa o endereço específico da interface; C /64 abrange toda a sub-rede.',
      },
      {
        letter: 'D',
        text: 'I e III apenas, pois FF00::/8 via Null0 indica falha de roteamento descartando unicast.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'FF00::/8 é o prefixo multicast IPv6 (não unicast) e sua entrada receive trata pacotes destinados ao roteador.',
      },
      {
        letter: 'E',
        text: 'II apenas, pois /128 indica uma rota dinâmica aprendida via protocolo OSPF.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'OSPF utiliza o código O; a entrada L /128 é criada localmente pela própria interface ativa.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Todas as três afirmativas são verdadeiras: C /64 descreve a sub-rede conectada, L FF00::/8 via Null0 (receive) é criada automaticamente para tráfego multicast destinado ao próprio roteador e [0/0] indica distância administrativa 0 e métrica 0.',
  },
  {
    id: 'sim10_8',
    topicTag: 'Configurações Iniciais e Proteção de Acesso do Roteador',
    sectionId: 'mod10-sec1',
    difficulty: 'Média',
    statement:
      'Um analista configurou o aviso legal de acesso em um roteador de core usando o comando abaixo:\n\nbanner motd # Acesso restrito a equipe de TI — Ticket #402 #\n\nAo testar a tela de login, apenas a frase "Acesso restrito a equipe de TI — Ticket " foi exibida antes do prompt de senha. A causa desse problema é:',
    options: [
      {
        letter: 'A',
        text: 'O comando banner motd suporta apenas 30 caracteres em versões do Cisco IOS.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O limite do banner motd é muito superior a 30 caracteres; o corte ocorreu por causa do delimitador repetido.',
      },
      {
        letter: 'B',
        text: 'O caractere travessão encerra automaticamente qualquer mensagem de banner motd.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O travessão é texto comum; apenas o caractere escolhido como delimitador de abertura (#) encerra a mensagem.',
      },
      {
        letter: 'C',
        text: 'Faltou executar service password-encryption para liberar o texto completo.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'service password-encryption ofusca senhas em texto simples e não possui relação com a exibição de banners.',
      },
      {
        letter: 'D',
        text: 'O caractere delimitador # foi reutilizado dentro do texto, encerrando o banner antes do fim.',
      },
      {
        letter: 'E',
        text: 'O banner motd exige obrigatoriamente o uso de aspas duplas em vez do símbolo #.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O delimitador pode ser qualquer caractere que não conste no texto (como #, % ou $), não necessariamente aspas.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No Cisco IOS, o primeiro caractere após banner motd (#) define o delimitador de abertura e fechamento. Como "#402" continha outro #, o IOS interpretou-o como o fim prematuro da mensagem.',
  },
  {
    id: 'sim10_9',
    topicTag: 'Gateway Padrão em Hosts e Switches Gerenciáveis',
    sectionId: 'mod10-sec5',
    difficulty: 'Fácil',
    statement:
      'A equipe acessa via SSH um switch L2 (VLAN 1 em 192.168.10.2/24) quando conectada à LAN local, mas falha ao tentar gerenciá-lo de outra sub-rede.\n\nA configuração ausente mais provável no switch é:',
    options: [
      {
        letter: 'A',
        text: 'O comando service password-encryption no modo de configuração global.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Esse comando apenas ofusca senhas locais na configuração e não habilita alcance entre sub-redes diferentes.',
      },
      {
        letter: 'B',
        text: 'O comando ip default-gateway 192.168.10.1 apontando para o roteador local.',
      },
      {
        letter: 'C',
        text: 'O comando description Link to LAN na porta física onde o roteador está ligado.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'description tem efeito meramente informativo e não permite ao switch responder pacotes para outra rede.',
      },
      {
        letter: 'D',
        text: 'O comando ipv6 unicast-routing dentro da interface VLAN 1 do switch.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O cenário trata de endereçamento IPv4 em switch L2 e o comando citado é global para roteamento IPv6.',
      },
      {
        letter: 'E',
        text: 'O comando ip address 192.168.10.2 255.255.255.0 nas portas de acesso Ethernet.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Em switches L2, o IP de gerenciamento fica na SVI (interface vlan), nunca em portas de acesso de camada 2.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Como o acesso funciona dentro da mesma sub-rede (192.168.10.0/24), a SVI está ativa e com IP válido. A falha somente em acessos vindos de outras redes indica ausência de ip default-gateway apontando para o roteador local.',
  },
  {
    id: 'sim10_10',
    topicTag: 'Verificação de Interfaces e Estados Operacionais',
    sectionId: 'mod10-sec3',
    difficulty: 'Difícil',
    statement:
      'Durante uma auditoria rápida, um analista executou três comandos distintos no roteador R1 para coletar evidências de operação da interface GigabitEthernet0/0/0.\n\nAssocie cada necessidade ao comando exato:\n\n(1) Obter resumo tabular IPv4 com colunas Status, Protocol, Method e OK?.\n(2) Verificar endereço link-local, GUA e grupos multicast IPv6 associados à porta.\n(3) Conferir tipo de mídia RJ45, modo duplex, keepalive e contadores de erros CRC.\n\nA sequência correta que associa (1), (2) e (3) é:',
    options: [
      {
        letter: 'A',
        text: 'show ip interface brief; show ipv6 route; show ip interface g0/0/0.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'show ipv6 route exibe rotas (não grupos multicast) e show ip interface não mostra duplex nem contadores CRC.',
      },
      {
        letter: 'B',
        text: 'show interfaces g0/0/0; show ipv6 interface brief; show ip interface brief.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inverte a ordem dos comandos e show ipv6 interface brief não lista os grupos multicast como FF02::1.',
      },
      {
        letter: 'C',
        text: 'show ip interface brief; show ipv6 interface g0/0/0; show interfaces g0/0/0.',
      },
      {
        letter: 'D',
        text: 'show ip interface g0/0/0; show ipv6 interface g0/0/0; show ip route.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'show ip interface não traz o formato tabular brief e show ip route não informa mídia RJ45 nem duplex.',
      },
      {
        letter: 'E',
        text: 'show ip interface brief; show ipv6 interface g0/0/0; show ip interface g0/0/0.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta (1) e (2), mas show ip interface foca em L3 e não exibe duplex, mídia RJ45 nem erros CRC.',
      },
    ],
    correctLetter: 'C',
    justification:
      '(1) show ip interface brief entrega a tabela resumida com OK?, Method, Status e Protocol; (2) show ipv6 interface g0/0/0 detalha link-local, GUA e grupos multicast; (3) show interfaces g0/0/0 apresenta estatísticas L1/L2 (mídia, duplex, keepalive e CRC).',
  },
  {
    id: 'sim10_11',
    topicTag: 'Tabelas de Roteamento IPv4 e IPv6',
    sectionId: 'mod10-sec4',
    difficulty: 'Média',
    statement:
      'Um roteador Cisco possui duas rotas válidas em sua tabela de roteamento IPv4:\n\nC  192.168.10.0/24 is directly connected, GigabitEthernet0/0/0\nL  192.168.10.1/32 is directly connected, GigabitEthernet0/0/0\n\nQuando chega um pacote com destino ao próprio endereço 192.168.10.1, o roteador utiliza a entrada L porque:',
    options: [
      {
        letter: 'A',
        text: 'A máscara /32 é a correspondência de prefixo mais longo para aquele destino.',
      },
      {
        letter: 'B',
        text: 'Entradas iniciadas por L sempre têm prioridade alfabética sobre entradas C.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Roteadores não usam ordem alfabética do código da rota; a decisão primária é o maior comprimento de prefixo.',
      },
      {
        letter: 'C',
        text: 'A rota C é descartada sempre que existe qualquer rota L na mesma interface.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Ambas coexistem ativamente: C atende aos demais hosts da rede .0/24 e L atende ao próprio IP .1/32.',
      },
      {
        letter: 'D',
        text: 'O pacote destinado a .1 possui máscara /24 menor que a máscara /8 padrão.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A lógica não usa classe /8 e /24 é mais específica (maior) do que /8, porém menos específica que /32.',
      },
      {
        letter: 'E',
        text: 'A rota L possui distância administrativa 110, menor que a da rota conectada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '110 é a distância administrativa do OSPF; tanto C quanto L têm distância administrativa igual a 0.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Pela regra de longest prefix match (correspondência de prefixo mais longo), /32 casa todos os 32 bits do endereço 192.168.10.1, sendo mais específico que /24.',
  },
  {
    id: 'sim10_12',
    topicTag: 'Configurações Iniciais e Proteção de Acesso do Roteador',
    sectionId: 'mod10-sec1',
    difficulty: 'Difícil',
    statement:
      'Em um roteador Cisco em ambiente corporativo, o analista executou a sequência abaixo no modo de configuração global e em seguida revisou o comando show running-config:\n\nenable secret S3gr3d0!\nline console 0\n password C0ns0l3!\n login\nexit\nline vty 0 4\n password VtY!2026\n login\n transport input ssh\nexit\nservice password-encryption\n\nConsiderando o resultado em show running-config e a política de segurança resultante, assinale a alternativa **INCORRETA**:',
    options: [
      {
        letter: 'A',
        text: 'As senhas de line console 0 e line vty 0 4 aparecerão ofuscadas com criptografia Tipo 7.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta (ofuscação Tipo 7 nas linhas via service password-encryption); a questão pede a incorreta.',
      },
      {
        letter: 'B',
        text: 'A senha de enable secret permanecerá protegida com hash forte, sem ser convertida em Tipo 7.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta (service password-encryption não altera o hash de enable secret); busca-se a incorreta.',
      },
      {
        letter: 'C',
        text: 'Tentativas de acesso remoto via Telnet às linhas VTY 0 a 4 serão bloqueadas pelo equipamento.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta (transport input ssh bloqueia Telnet nas linhas VTY); o comando solicita a incorreta.',
      },
      {
        letter: 'D',
        text: 'As alterações ainda estão apenas na RAM até que copy running-config startup-config seja executado.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta (sem cópia para NVRAM as definições se perdem no reload); a questão pede a incorreta.',
      },
      {
        letter: 'E',
        text: 'O comando transport input ssh já gera automaticamente o par de chaves RSA e cria usuários locais.',
      },
    ],
    correctLetter: 'E',
    justification:
      'transport input ssh apenas define qual protocolo é aceito nas linhas VTY. Para que o SSH realmente funcione, é necessário configurar adicionalmente nome de domínio IP, par de chaves RSA e credencial local (username) com login local.',
  },
  {
    id: 'sim10_13',
    topicTag: 'Verificação de Interfaces e Estados Operacionais',
    sectionId: 'mod10-sec3',
    difficulty: 'Fácil',
    statement:
      'Em um roteador dual-stack, o administrador precisa de uma listagem compacta com status [up/up], endereço link-local e endereço global unicast de cada porta.\n\nO comando mais direto para essa verificação é:',
    options: [
      {
        letter: 'A',
        text: 'show ipv6 route connected',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Exibe apenas rotas conectadas IPv6 na tabela de roteamento, sem mostrar status [up/up] nem link-local FE80::.',
      },
      {
        letter: 'B',
        text: 'show ipv6 interface brief',
      },
      {
        letter: 'C',
        text: 'show ip interface brief',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Apresenta apenas endereços IPv4, omitindo completamente link-local e endereços globais IPv6.',
      },
      {
        letter: 'D',
        text: 'show interfaces description',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Exibe status e descrição das interfaces, mas não informa endereços IPv6 link-local nem global unicast.',
      },
      {
        letter: 'E',
        text: 'show ipv6 interface g0/0/0',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Detalha apenas uma interface específica (com grupos multicast), não listando de forma compacta todas as portas.',
      },
    ],
    correctLetter: 'B',
    justification:
      'show ipv6 interface brief é o equivalente IPv6 de show ip interface brief, listando rapidamente cada interface com status [up/up], endereço link-local (FE80::) e endereços unicast globais atribuídos.',
  },
  {
    id: 'sim10_14',
    topicTag: 'Configuração de Interfaces IPv4 e IPv6 no Roteador',
    sectionId: 'mod10-sec2',
    difficulty: 'Média',
    statement:
      'Ao comparar a ativação de interfaces em uma nova filial, um técnico instalou um roteador ISR 4321 e um switch Catalyst 2960, conectando cabos retos válidos entre eles.\n\nSobre o estado inicial padrão das interfaces e a sintaxe de configuração IPv6, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Tanto roteadores quanto switches trazem todas as portas físicas em shutdown de fábrica.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Portas de acesso L2 em switches Catalyst já iniciam em no shutdown por padrão; apenas roteadores vêm desligados.',
      },
      {
        letter: 'B',
        text: 'O endereço IPv6 deve ser inserido com ip address seguido de máscara decimal pontuada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'No Cisco IOS, IPv6 usa ipv6 address com comprimento de prefixo (/64), não ip address com máscara decimal.',
      },
      {
        letter: 'C',
        text: 'Configurar ipv6 address em uma interface remove automaticamente o endereço IPv4 anterior.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O Cisco IOS suporta pilha dupla (dual-stack), permitindo que IPv4 e IPv6 coexistam na mesma interface.',
      },
      {
        letter: 'D',
        text: 'Interfaces de roteadores iniciam em shutdown e suportam IPv4 e IPv6 simultaneamente.',
      },
      {
        letter: 'E',
        text: 'A configuração de um endereço IPv6 dispensa no shutdown em interfaces de roteadores.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Mesmo com IPv4 e/ou IPv6 configurados, a interface do roteador permanece administratively down até no shutdown.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Interfaces de roteadores Cisco iniciam administrativamente desligadas (shutdown) por padrão e operam normalmente em pilha dupla (dual-stack), aceitando comandos ip address e ipv6 address na mesma porta.',
  },
  {
    id: 'sim10_15',
    topicTag: 'Gateway Padrão em Hosts e Switches Gerenciáveis',
    sectionId: 'mod10-sec5',
    difficulty: 'Média',
    statement:
      'Um administrador precisa configurar o encaminhamento padrão em três equipamentos da filial: um servidor Linux, um switch L2 (VLAN 1) e o roteador de borda R1.\n\nA relação correta aplicável ao switch L2 e ao roteador de borda é:',
    options: [
      {
        letter: 'A',
        text: 'Ambos utilizam ip default-gateway dentro do modo de interface física principal.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Roteadores não usam ip default-gateway para encaminhamento e o comando não fica no modo config-if.',
      },
      {
        letter: 'B',
        text: 'O switch usa ip route 0.0.0.0 0.0.0.0 e o roteador usa ip default-gateway.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os comandos estão invertidos: switches L2 usam ip default-gateway e roteadores usam rota estática padrão.',
      },
      {
        letter: 'C',
        text: 'O switch usa ip default-gateway e o roteador usa rota padrão ip route 0.0.0.0 0.0.0.0.',
      },
      {
        letter: 'D',
        text: 'O switch dispensa gateway mesmo gerenciado por outra rede; apenas o servidor precisa.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O switch L2 dispensa gateway apenas para comutação local, mas precisa dele para gerenciamento remoto entre redes.',
      },
      {
        letter: 'E',
        text: 'O switch usa default-route na VLAN 1 e o roteador usa enable default-gateway.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Os comandos default-route e enable default-gateway não existem com essa sintaxe no Cisco IOS.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Em switches gerenciáveis de Camada 2 (sem roteamento IP habilitado), configura-se ip default-gateway <ip-do-roteador> no modo global. Já em roteadores, define-se uma rota estática padrão com ip route 0.0.0.0 0.0.0.0 <próximo-salto | interface>.',
  },
];
