import type { CesgranrioQuestion } from '../../types/course';

export const simulado13: CesgranrioQuestion[] = [
  {
    id: 'sim13_1',
    topicTag: 'Fundamentos do ICMP e Mensagens de Alcance (Echo)',
    sectionId: 'mod13-sec1',
    difficulty: 'Fácil',
    statement:
      'Uma equipe de operações analisa as especificações do cabeçalho inicial comum a todas as mensagens ICMPv4 e ICMPv6 para configurar uma regra de inspeção em um coletor de pacotes.\n\nOs três campos que compõem os 4 bytes iniciais do cabeçalho ICMP são:',
    options: [
      {
        letter: 'A',
        text: 'Porta de Origem, Porta de Destino e Número de Sequência.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses campos pertencem ao cabeçalho de protocolos de transporte como TCP e UDP, não ao ICMP.',
      },
      {
        letter: 'B',
        text: 'Endereço IP de Origem, TTL e Soma de Verificação do quadro.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Endereço IP de origem e TTL pertencem ao cabeçalho IPv4 externo, e não ao cabeçalho ICMP.',
      },
      {
        letter: 'C',
        text: 'Type (Tipo), Code (Código) e Checksum (Soma de Verificação).',
      },
      {
        letter: 'D',
        text: 'Version, Traffic Class e Flow Label de 20 bits no cabeçalho.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses três campos integram os primeiros bytes do cabeçalho IPv6, não do cabeçalho ICMP.',
      },
      {
        letter: 'E',
        text: 'MAC de Origem, MAC de Destino e EtherType de controle.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Esses campos pertencem ao cabeçalho Ethernet de camada 2, e não ao protocolo ICMP.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Toda mensagem ICMPv4 (RFC 792) e ICMPv6 (RFC 4443) inicia com um cabeçalho de 4 bytes formado por Type (8 bits), Code (8 bits) e Checksum (16 bits).',
  },
  {
    id: 'sim13_2',
    topicTag: 'Mensagens de Destino Inalcançável e Tempo Excedido',
    sectionId: 'mod13-sec2',
    difficulty: 'Fácil',
    statement:
      'Em uma filial conectada à rede corporativa IPv4, uma estação tenta enviar pacotes para um endereço pertencente a uma sub-rede inexistente na tabela de roteamento do roteador de borda.\n\nA mensagem ICMPv4 retornada pelo roteador para avisar que não há rota para aquela rede é:',
    options: [
      {
        letter: 'A',
        text: 'Destination Unreachable, Type 3 e Code 0 (Net Unreachable).',
      },
      {
        letter: 'B',
        text: 'Destination Unreachable, Type 3 e Code 3 (Port Unreachable).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Code 3 reporta porta UDP/serviço fechado no destino já alcançado, e não ausência de rota para a rede.',
      },
      {
        letter: 'C',
        text: 'Time Exceeded, Type 11 e Code 0 (TTL excedido em trânsito).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Type 11 Code 0 ocorre quando o TTL zera em trânsito, normalmente por loop de roteamento ou traceroute.',
      },
      {
        letter: 'D',
        text: 'Echo Reply, Type 0 e Code 0 (resposta de eco padrão).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Echo Reply responde positivamente a um Echo Request, sem sinalizar falha de roteamento.',
      },
      {
        letter: 'E',
        text: 'Destination Unreachable, Type 3 e Code 2 (Protocol Unreachable).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Code 2 sinaliza protocolo de camada superior não suportado pelo host de destino.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Na RFC 792 (ICMPv4), a ausência de entrada de rota para a rede de destino é notificada com Destination Unreachable Type 3, Code 0 (Net Unreachable).',
  },
  {
    id: 'sim13_3',
    topicTag: 'ICMPv6 e Protocolo de Descoberta de Vizinhos (NDP)',
    sectionId: 'mod13-sec3',
    difficulty: 'Média',
    statement:
      'Ao implantar IPv6 em um segmento Ethernet, a equipe de infraestrutura substitui mecanismos legados de descoberta por funções do NDP (RFC 4861) transportadas sobre ICMPv6.\n\nSobre as mensagens utilizadas diretamente entre dispositivos vizinhos (sem depender de roteadores) para mapear IPv6 em MAC, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Utiliza RS e RA em broadcast local para atualizar tabelas ARP dos switches.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'RS e RA operam entre host e roteador, e IPv6 não utiliza broadcast nem tabelas ARP.',
      },
      {
        letter: 'B',
        text: 'Utiliza Echo Request e Echo Reply direcionados ao grupo multicast ff02::2.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Echo Request/Reply testam alcançabilidade (ping) e não realizam resolução de endereço MAC.',
      },
      {
        letter: 'C',
        text: 'Utiliza Redirect 137 para consultar o endereço físico de todos os hosts.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Redirect indica apenas um próximo salto melhor; não faz mapeamento de endereços IPv6 para MAC.',
      },
      {
        letter: 'D',
        text: 'Utiliza ARP Request em unicast seguido de ARP Reply em multicast ff02::1.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O ARP não existe em redes IPv6; suas funções de descoberta de enlace foram assumidas pelo NDP.',
      },
      {
        letter: 'E',
        text: 'Utiliza NS (Type 135) em multicast de nó solicitado e resposta NA (Type 136).',
      },
    ],
    correctLetter: 'E',
    justification:
      'Para mapear um endereço IPv6 ao endereço MAC correspondente no mesmo enlace, o NDP envia Neighbor Solicitation (NS, Type 135) ao endereço multicast de nó solicitado e recebe Neighbor Advertisement (NA, Type 136).',
  },
  {
    id: 'sim13_4',
    topicTag: 'Testes de Conectividade com o Utilitário Ping',
    sectionId: 'mod13-sec4',
    difficulty: 'Fácil',
    statement:
      'Uma estação recém-configurada em rede IPv6 não consegue acessar um portal web interno. Seguindo a metodologia progressiva de diagnóstico, o técnico executa primeiro um ping ao loopback local.\n\nO endereço IPv6 correto para esse teste e o escopo validado são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'ff02::1 — valida a conectividade com todos os hosts do enlace local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'ff02::1 é o grupo multicast de todos os nós (all-nodes), não o endereço de loopback local.',
      },
      {
        letter: 'B',
        text: '::1 — valida a pilha TCP/IP interna do próprio host sem usar a rede.',
      },
      {
        letter: 'C',
        text: 'fe80::1 — valida a integridade física da porta do switch mais próximo.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'fe80::1 é frequentemente usado como endereço link-local de roteador (gateway), não de loopback.',
      },
      {
        letter: 'D',
        text: 'ff02::2 — valida o encaminhamento entre roteadores IPv6 da corporação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'ff02::2 é o multicast de todos os roteadores (all-routers), usado por mensagens RS.',
      },
      {
        letter: 'E',
        text: ':: — valida o alcance do servidor DNS primário configurado na estação.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          ':: representa o endereço não especificado (unspecified), e não o endereço de loopback (::1).',
      },
    ],
    correctLetter: 'B',
    justification:
      'O endereço de loopback em IPv6 é ::1 (equivalente a 127.0.0.1 no IPv4). O ping para ::1 verifica se a pilha IPv6 interna do sistema operacional está funcional, sem enviar pacotes à rede física.',
  },
  {
    id: 'sim13_5',
    topicTag: 'Rastreamento de Rota com Traceroute e Tracert',
    sectionId: 'mod13-sec5',
    difficulty: 'Média',
    statement:
      'Um analista executa um tracert a partir de um computador Windows para um servidor remoto localizado a 4 roteadores de distância da origem.\n\nConsiderando o algoritmo padrão de incremento de TTL, o valor de TTL inserido nas sondas destinadas a descobrir o 3º roteador do caminho e a mensagem retornada por esse salto são:',
    options: [
      {
        letter: 'A',
        text: 'TTL = 1 na origem; retorno ICMP Destination Unreachable código 0.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'TTL = 1 expira já no 1º roteador do caminho, e o aviso gerado por expiração de TTL é Time Exceeded.',
      },
      {
        letter: 'B',
        text: 'TTL = 4 na origem; retorno ICMP Echo Reply gerado pelo 3º roteador.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'TTL = 4 alcança o 4º roteador (ou o destino), e roteadores intermediários não geram Echo Reply pelo destino.',
      },
      {
        letter: 'C',
        text: 'TTL = 3 na origem; retorno ICMP Port Unreachable pelo 3º roteador.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Embora o TTL seja 3, Port Unreachable é devolvido apenas pelo destino final no traceroute UDP.',
      },
      {
        letter: 'D',
        text: 'TTL = 3 na origem; retorno ICMP Time Exceeded pelo 3º roteador.',
      },
      {
        letter: 'E',
        text: 'TTL = 2 na origem; retorno ICMP Redirect enviado pelo 3º roteador.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'TTL = 2 revela o 2º salto, e Redirect não faz parte do mecanismo de descoberta de saltos.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Cada rodada do tracert incrementa o TTL em 1 unidade. Assim, para descobrir o 3º roteador, a origem envia sondas com TTL = 3: após passar pelos saltos 1 (TTL=2) e 2 (TTL=1), o 3º roteador decrementa para 0, descarta e devolve ICMP Time Exceeded.',
  },
  {
    id: 'sim13_6',
    topicTag: 'Mensagens de Destino Inalcançável e Tempo Excedido',
    sectionId: 'mod13-sec2',
    difficulty: 'Média',
    statement:
      'Durante uma auditoria de cabeçalhos IP, um estagiário afirmou que o campo TTL no IPv4 controla diretamente quantos segundos um pacote pode permanecer em trânsito antes de ser descartado por qualquer roteador.\n\nA avaliação tecnicamente correta sobre o TTL (IPv4) e o Hop Limit (IPv6) é que ambos:',
    options: [
      {
        letter: 'A',
        text: 'São contadores de saltos decrementados em 1 a cada roteador atravessado.',
      },
      {
        letter: 'B',
        text: 'São medidos em milissegundos reais usando relógios NTP sincronizados.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Na prática operacional das RFCs atuais, ambos contam saltos (roteadores), e não milissegundos.',
      },
      {
        letter: 'C',
        text: 'São decrementados apenas por switches de camada 2 durante o broadcast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Switches de camada 2 encaminham quadros Ethernet sem alterar o cabeçalho IP nem o TTL/Hop Limit.',
      },
      {
        letter: 'D',
        text: 'Aumentam em 1 unidade a cada salto para compensar atrasos de fila WAN.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O contador é sempre decrementado (nunca aumentado) para garantir que pacotes em loop sejam descartados.',
      },
      {
        letter: 'E',
        text: 'Existem apenas para definir a prioridade QoS do tráfego de voz e vídeo.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Prioridade QoS utiliza campos como DSCP/Traffic Class, enquanto TTL/Hop Limit evitam loops de roteamento.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Apesar da origem histórica do nome "Time To Live", tanto o TTL (IPv4) quanto o Hop Limit (IPv6) são campos de 8 bits decrementados em 1 por cada roteador intermediário. Ao atingir zero, o pacote é descartado e gera Time Exceeded.',
  },
  {
    id: 'sim13_7',
    topicTag: 'Fundamentos do ICMP e Mensagens de Alcance (Echo)',
    sectionId: 'mod13-sec1',
    difficulty: 'Média',
    statement:
      'Em um teste de segurança em uma rede de produção, o analista constatou que os usuários acessam normalmente o sistema HTTPS de um servidor Linux, mas o comando ping para o mesmo IP falha com 100% de perda.\n\nA justificativa técnica mais coerente para esse comportamento é:',
    options: [
      {
        letter: 'A',
        text: 'O servidor Linux não suporta o protocolo IPv4 quando o HTTPS está ativo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O HTTPS opera sobre TCP/IP normalmente junto com o ICMP; não há incompatibilidade entre eles.',
      },
      {
        letter: 'B',
        text: 'O tráfego HTTPS dispensa o uso de endereços IP e funciona apenas por MAC.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O HTTPS depende integralmente do encaminhamento IP na camada de rede e TCP na camada de transporte.',
      },
      {
        letter: 'C',
        text: 'Um firewall ou ACL bloqueia mensagens ICMP sem impedir o tráfego HTTPS.',
      },
      {
        letter: 'D',
        text: 'O protocolo ICMP exige que o servidor esteja com o DHCP desabilitado.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O funcionamento de Echo Request/Reply independe de o IP ter sido configurado via DHCP ou estaticamente.',
      },
      {
        letter: 'E',
        text: 'A porta TCP 443 está bloqueada e o ICMP opera sempre na mesma porta 443.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O acesso HTTPS está funcionando (logo a TCP 443 está liberada), e o ICMP não utiliza portas TCP.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Como o ICMP não é essencial ao transporte normal de dados TCP/IP, administradores frequentemente filtram Echo Request/Reply em firewalls ou ACLs por segurança, mantendo serviços como HTTPS (TCP/443) plenamente ativos.',
  },
  {
    id: 'sim13_8',
    topicTag: 'Testes de Conectividade com o Utilitário Ping',
    sectionId: 'mod13-sec4',
    difficulty: 'Média',
    statement:
      'Um operador de rede precisa diagnosticar por que a estação 192.168.10.25 não alcança o servidor remoto 10.50.0.10. Ele observa que o ping para 127.0.0.1 respondeu e o ping para o gateway padrão 192.168.10.1 também respondeu com sucesso.\n\nA conclusão correta a partir desses dois resultados é que:',
    options: [
      {
        letter: 'A',
        text: 'A pilha TCP/IP local está corrompida e o sistema deve ser reinstalado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O sucesso do ping para 127.0.0.1 confirma que a pilha TCP/IP interna está operacional.',
      },
      {
        letter: 'B',
        text: 'O cabo Ethernet da estação está rompido entre a placa e o switch local.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Se o cabo estivesse rompido, o ping até o gateway padrão 192.168.10.1 não teria respondido.',
      },
      {
        letter: 'C',
        text: 'O endereço IP local da estação está em conflito com o loopback 127.0.0.1.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A estação 192.168.10.25 se comunicou com o gateway normalmente, descartando falha de loopback.',
      },
      {
        letter: 'D',
        text: 'O servidor remoto 10.50.0.10 confirmou sua conectividade até a estação.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Apenas o loopback e o gateway local foram testados; o alcance até o servidor remoto continua pendente.',
      },
      {
        letter: 'E',
        text: 'A rede local até o gateway funciona; a investigação deve seguir além dele.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Com loopback e gateway padrão respondendo, pilha local, enlace Ethernet, endereçamento da LAN e operação básica do roteador de saída estão validados. O próximo passo é investigar o roteamento, ACLs ou o host remoto.',
  },
  {
    id: 'sim13_9',
    topicTag: 'ICMPv6 e Protocolo de Descoberta de Vizinhos (NDP)',
    sectionId: 'mod13-sec3',
    difficulty: 'Difícil',
    statement:
      'Um analista monitora a inicialização de um notebook em uma VLAN IPv6 e identifica a seguinte sequência exata de pacotes ICMPv6:\n\nI — Notebook envia mensagem tipo 133 para ff02::2.\nII — Roteador envia mensagem tipo 134 para ff02::1 com prefixo /64.\nIII — Notebook envia mensagem tipo 135 com origem :: tendo seu próprio endereço candidato como alvo.\nIV — Nenhuma resposta tipo 136 é recebida dentro do tempo previsto.\n\nA interpretação correta da sequência completa I a IV é:',
    options: [
      {
        letter: 'A',
        text: 'Renovação DHCPv6 stateful concluída com detecção de conflito de endereço.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Não houve conflito (ausência de NA 136) e as mensagens 133/134 pertencem ao NDP/SLAAC, não ao DHCPv6.',
      },
      {
        letter: 'B',
        text: 'Descoberta de roteador via RS/RA seguida de DAD bem-sucedido sem conflito.',
      },
      {
        letter: 'C',
        text: 'Resolução ARP de gateway seguida de redirecionamento de rota por Redirect.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os tipos 133 a 136 são RS, RA, NS e NA do NDP; não há ARP nem Redirect (tipo 137) nessa captura.',
      },
      {
        letter: 'D',
        text: 'Falha no gateway padrão pois o roteador rejeitou o endereço com tipo 136.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'A etapa IV indica explicitamente que nenhuma resposta tipo 136 (NA) foi recebida, confirmando unicidade.',
      },
      {
        letter: 'E',
        text: 'Teste de conectividade traceroute IPv6 seguido de erro de Hop Limit zero.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Traceroute IPv6 usa Hop Limit crescente e gera Time Exceeded (tipo 3), não mensagens 133–136.',
      },
    ],
    correctLetter: 'B',
    justification:
      'I é RS (Type 133) a todos os roteadores (ff02::2); II é RA (Type 134) a todos os nós (ff02::1) anunciando o prefixo /64; III é NS (Type 135) com origem :: realizando DAD; IV confirma ausência de NA (Type 136), logo não há endereço duplicado.',
  },
  {
    id: 'sim13_10',
    topicTag: 'Rastreamento de Rota com Traceroute e Tracert',
    sectionId: 'mod13-sec5',
    difficulty: 'Fácil',
    statement:
      'Ao executar um comando tracert no Windows ou traceroute no Cisco IOS sem alterar parâmetros adicionais, o utilitário realiza o mapeamento dos roteadores intermediários até encontrar o destino ou atingir um limite máximo.\n\nO número máximo padrão de saltos percorridos por ambos os comandos é:',
    options: [
      {
        letter: 'A',
        text: '10 saltos.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '10 saltos é insuficiente para rotas de internet típicas e não corresponde ao padrão desses utilitários.',
      },
      {
        letter: 'B',
        text: '15 saltos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O limite de 15 saltos é característica clássica do protocolo de roteamento RIP (métrica 16 = inalcançável).',
      },
      {
        letter: 'C',
        text: '64 saltos.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '64 é um valor inicial comum de TTL em sistemas Linux/macOS, não o limite padrão do traceroute/tracert.',
      },
      {
        letter: 'D',
        text: '30 saltos.',
      },
      {
        letter: 'E',
        text: '255 saltos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          '255 é o valor máximo representável no campo TTL de 8 bits, mas não o limite padrão de execução do comando.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Tanto o tracert (Windows) quanto o traceroute (Cisco IOS e Linux) adotam por padrão o limite máximo de 30 saltos caso não seja especificada outra opção na linha de comando.',
  },
  {
    id: 'sim13_11',
    topicTag: 'Fundamentos do ICMP e Mensagens de Alcance (Echo)',
    sectionId: 'mod13-sec1',
    difficulty: 'Difícil',
    statement:
      'Compare as afirmações abaixo sobre diferenças estruturais entre o ICMPv4 (RFC 792) e o ICMPv6 (RFC 4443) em uma rede corporativa dual-stack:\n\nI — A mensagem Destination Unreachable corresponde ao Type 3 no ICMPv4 e ao Type 1 no ICMPv6.\nII — A mensagem Time Exceeded corresponde ao Type 11 no ICMPv4 e ao Type 3 no ICMPv6.\nIII — A mensagem Echo Request corresponde ao Type 8 no ICMPv4 e ao Type 128 no ICMPv6.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I e II, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Desconsidera a afirmativa III, que também apresenta exatamente os tipos corretos de Echo Request.',
      },
      {
        letter: 'B',
        text: 'I e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Ignora a afirmativa II, embora Time Exceeded seja de fato Type 11 no ICMPv4 e Type 3 no ICMPv6.',
      },
      {
        letter: 'C',
        text: 'II e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Ignora a afirmativa I, que corretamente relaciona Destination Unreachable a Type 3 (v4) e Type 1 (v6).',
      },
      {
        letter: 'D',
        text: 'II, apenas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Exclui as afirmativas I e III, que estão ambas tecnicamente corretas segundo as RFCs 792 e 4443.',
      },
      {
        letter: 'E',
        text: 'I, II e III.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Todas as três correspondências estão exatas: Destination Unreachable (v4 Type 3 / v6 Type 1), Time Exceeded (v4 Type 11 / v6 Type 3) e Echo Request (v4 Type 8 / v6 Type 128).',
  },
  {
    id: 'sim13_12',
    topicTag: 'ICMPv6 e Protocolo de Descoberta de Vizinhos (NDP)',
    sectionId: 'mod13-sec3',
    difficulty: 'Fácil',
    statement:
      'No protocolo Neighbor Discovery (NDP) do IPv6, um roteador anuncia periodicamente suas informações de gateway padrão e prefixo de rede para todos os dispositivos conectados no enlace local.\n\nA mensagem ICMPv6 utilizada nesse anúncio periódico e o endereço multicast de destino são:',
    options: [
      {
        letter: 'A',
        text: 'Router Solicitation (RS) enviada para o grupo ff02::2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'RS é enviada pelo host aos roteadores (ff02::2) solicitando parâmetros, e não pelo roteador.',
      },
      {
        letter: 'B',
        text: 'Router Advertisement (RA) enviada para o grupo ff02::1.',
      },
      {
        letter: 'C',
        text: 'Router Advertisement (RA) enviada para o grupo ff02::2.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'A mensagem está correta (RA), mas ff02::2 é o grupo de todos os roteadores, não de todos os nós.',
      },
      {
        letter: 'D',
        text: 'Neighbor Advertisement (NA) enviada para o grupo ff02::2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'NA informa mapeamento MAC de um vizinho ou conflito no DAD, não anuncia prefixo de sub-rede.',
      },
      {
        letter: 'E',
        text: 'Neighbor Solicitation (NS) enviada para o grupo ff02::1.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'NS é enviada para descobrir MAC ou executar DAD, não para anunciar gateway e prefixos da rede.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O roteador IPv6 transmite periodicamente (em torno de cada 200 segundos) mensagens Router Advertisement (RA, Type 134) destinadas ao grupo multicast de todos os nós (ff02::1).',
  },
  {
    id: 'sim13_13',
    topicTag: 'Mensagens de Destino Inalcançável e Tempo Excedido',
    sectionId: 'mod13-sec2',
    difficulty: 'Média',
    statement:
      'Um analista revisa a tabela de códigos ICMPv4 Type 3 após um incidente no qual um servidor informou não suportar o protocolo de camada superior especificado no pacote IPv4.\n\nAssinale a alternativa que associa corretamente os quatro códigos básicos 0, 1, 2 e 3 do ICMPv4 Type 3.',
    options: [
      {
        letter: 'A',
        text: '0 = host; 1 = rede; 2 = porta; 3 = protocolo inalcançável.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte rede com host (0 e 1) e protocolo com porta (2 e 3).',
      },
      {
        letter: 'B',
        text: '0 = porta; 1 = protocolo; 2 = host; 3 = rede inalcançável.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Apresenta a sequência exatamente invertida do mais específico ao mais amplo.',
      },
      {
        letter: 'C',
        text: '0 = rede; 1 = host; 2 = porta; 3 = protocolo inalcançável.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Acerta 0 e 1, mas troca protocolo (código 2) por porta (código 3).',
      },
      {
        letter: 'D',
        text: '0 = rede; 1 = host; 2 = protocolo; 3 = porta inalcançável.',
      },
      {
        letter: 'E',
        text: '0 = rota; 1 = bloqueio administrativo; 2 = escopo; 3 = endereço.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Descreve os códigos 0 a 3 do ICMPv6 Type 1 (RFC 4443), e não os códigos do ICMPv4 Type 3 (RFC 792).',
      },
    ],
    correctLetter: 'D',
    justification:
      'No ICMPv4 Type 3 (RFC 792): 0 = Net Unreachable (rede), 1 = Host Unreachable (host), 2 = Protocol Unreachable (protocolo — caso citado no incidente) e 3 = Port Unreachable (porta).',
  },
  {
    id: 'sim13_14',
    topicTag: 'Rastreamento de Rota com Traceroute e Tracert',
    sectionId: 'mod13-sec5',
    difficulty: 'Difícil',
    statement:
      'Durante uma análise de desempenho entre dois data centers, o comando traceroute exibiu os seguintes tempos médios de ida e volta (RTT):\n\n1  10.1.0.1     1 ms    1 ms    1 ms\n2  10.2.0.1   180 ms  175 ms  182 ms\n3  10.3.0.1    12 ms   11 ms   12 ms\n4  10.99.0.5   15 ms   14 ms   15 ms\n\nConsiderando o comportamento de roteadores corporativos, o diagnóstico mais preciso é:',
    options: [
      {
        letter: 'A',
        text: 'O roteador 10.2.0.1 provavelmente desprioriza respostas ICMP na própria CPU.',
      },
      {
        letter: 'B',
        text: 'O link entre 10.1.0.1 e 10.99.0.5 sofre atraso real de pelo menos 180 ms.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Se houvesse atraso de 180 ms no caminho, os saltos 3 e 4 não responderiam em apenas 12 a 15 ms.',
      },
      {
        letter: 'C',
        text: 'O servidor final 10.99.0.5 está descartando todos os pacotes UDP recebidos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O destino 10.99.0.5 respondeu normalmente com baixa latência (14–15 ms) em todas as sondas.',
      },
      {
        letter: 'D',
        text: 'Os valores de RTT do salto 2 comprovam loop de roteamento entre 10.2 e 10.3.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Em loop de roteamento, os mesmos endereços se alternariam repetidamente até atingir 30 saltos.',
      },
      {
        letter: 'E',
        text: 'O salto 2 possui TTL fixo em 180 e não consegue decrementar para 179.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '180 ms é tempo de resposta (RTT) exibido pelo traceroute, e não valor do campo TTL.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Um pico isolado de RTT no salto 2 seguido de latências normais nos saltos 3 e 4 (12–15 ms) indica que o encaminhamento de pacotes (data plane) está rápido, enquanto o roteador 10.2.0.1 apenas despriorizou a geração de respostas ICMP (control plane) na CPU.',
  },
  {
    id: 'sim13_15',
    topicTag: 'Testes de Conectividade com o Utilitário Ping',
    sectionId: 'mod13-sec4',
    difficulty: 'Média',
    statement:
      'Em uma rede corporativa IPv4, uma estação Windows executa ping para um servidor Windows remoto que normalmente inicia pacotes de resposta com TTL padrão 128.\n\nSabendo que a estação exibiu exatamente TTL=125 nas quatro respostas Echo Reply recebidas, quantos roteadores intermediários os pacotes de resposta atravessaram no retorno?',
    options: [
      {
        letter: 'A',
        text: '1 roteador intermediário.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Se houvesse apenas 1 roteador, o TTL recebido seria 127 (128 - 1), e não 125.',
      },
      {
        letter: 'B',
        text: '2 roteadores intermediários.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Com 2 roteadores, o TTL recebido seria 126 (128 - 2), restando ainda mais um salto.',
      },
      {
        letter: 'C',
        text: '3 roteadores intermediários.',
      },
      {
        letter: 'D',
        text: '4 roteadores intermediários.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Confunde o número de pacotes enviados pelo ping do Windows (4) com o decremento do TTL (3).',
      },
      {
        letter: 'E',
        text: '5 roteadores intermediários.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Com 5 roteadores no retorno, o TTL exibido seria 123 (128 - 5), valor inferior ao observado.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O servidor de destino enviou cada Echo Reply com TTL inicial 128. Como o campo TTL é decrementado em 1 unidade por roteador atravessado, a diferença 128 - 125 = 3 indica que o retorno passou por exatamente 3 roteadores intermediários.',
  },
];
