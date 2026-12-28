import type { CesgranrioQuestion } from '../../types/course';

export const simulado14: CesgranrioQuestion[] = [
  {
    id: 'sim14_1',
    topicTag: 'Papel da Camada de Transporte e Multiplexação',
    sectionId: 'mod14-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante o treinamento de novos analistas de suporte, o coordenador explica por que o protocolo IP sozinho não consegue entregar dados ao aplicativo exato quando um servidor executa simultaneamente serviços web, banco de dados e SSH.\n\nA diferença fundamental de escopo entre a Camada de Rede e a Camada de Transporte é que a Camada de Transporte fornece comunicação:',
    options: [
      {
        letter: 'A',
        text: 'Quadro a quadro entre placas de rede no mesmo domínio de broadcast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A entrega quadro a quadro no domínio de broadcast local é função da Camada de Enlace (L2).',
      },
      {
        letter: 'B',
        text: 'Host a host entre interfaces IP de roteadores em redes remotas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A comunicação host a host por meio de endereços IP é o papel da Camada de Rede (L3).',
      },
      {
        letter: 'C',
        text: 'Lógica processo a processo entre aplicações em hosts distintos.',
      },
      {
        letter: 'D',
        text: 'Física bit a bit entre transceptores ópticos de switches core.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A transmissão de bits no meio físico pertence exclusivamente à Camada Física (L1).',
      },
      {
        letter: 'E',
        text: 'Exclusiva para redes cabeadas Ethernet, sem suporte a enlaces Wi-Fi.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A Camada de Transporte é independente do meio físico ou tecnologia de acesso local.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A Camada de Transporte estabelece comunicação lógica processo a processo (aplicação a aplicação) entre hosts distintos, isolando as aplicações dos detalhes físicos e de enlace das camadas inferiores.',
  },
  {
    id: 'sim14_2',
    topicTag: 'TCP vs. UDP e Estrutura dos Cabeçalhos',
    sectionId: 'mod14-sec2',
    difficulty: 'Média',
    statement:
      'Um engenheiro de redes avalia o comportamento do protocolo TFTP (Trivial File Transfer Protocol) e do protocolo SNMP em uma rede corporativa, notando que ambos operam sobre UDP embora consigam lidar com eventuais perdas de mensagens.\n\nEssa característica ocorre porque, quando aplicações baseadas em UDP exigem algum grau de confiabilidade:',
    options: [
      {
        letter: 'A',
        text: 'A própria camada de aplicação implementa confirmações ou novas solicitações.',
      },
      {
        letter: 'B',
        text: 'O cabeçalho UDP ativa automaticamente o campo Número de Sequência de 32 bits.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O cabeçalho UDP possui apenas 8 bytes (4 campos) e não tem campo de Número de Sequência.',
      },
      {
        letter: 'C',
        text: 'O protocolo IP assume a retransmissão de datagramas descartados nos roteadores.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O protocolo IP é sempre de melhor esforço e nunca realiza retransmissão de pacotes perdidos.',
      },
      {
        letter: 'D',
        text: 'O UDP executa um Three-Way Handshake reduzido antes de enviar o primeiro datagrama.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O UDP é sem conexão e stateless, não realizando qualquer tipo de handshake prévio.',
      },
      {
        letter: 'E',
        text: 'O switch de acesso armazena os datagramas UDP para reordenação obrigatória.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Switches de Camada 2 encaminham quadros sem reordenar ou garantir entrega de datagramas UDP.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Como o UDP não fornece confirmação nem retransmissão na Camada 4, aplicações como TFTP, SNMP e DNS implementam sua própria lógica de tempo limite e reenvio diretamente na Camada de Aplicação quando necessário.',
  },
  {
    id: 'sim14_3',
    topicTag: 'Números de Porta, Sockets e Comando netstat',
    sectionId: 'mod14-sec3',
    difficulty: 'Fácil',
    statement:
      'Um analista de segurança elabora uma matriz de liberação de firewall para os serviços essenciais de infraestrutura: acesso remoto criptografado (SSH), resolução de nomes (DNS), transferência trivial de arquivos (TFTP) e navegação web segura (HTTPS).\n\nAs portas padrão associadas, respectivamente, a SSH, DNS, TFTP e HTTPS são:',
    options: [
      {
        letter: 'A',
        text: '23, 53, 21 e 80.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '23 é Telnet (não SSH), 21 é FTP controle (não TFTP) e 80 é HTTP sem criptografia (não HTTPS).',
      },
      {
        letter: 'B',
        text: '22, 67, 69 e 443.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A porta 67 pertence ao servidor DHCP, e não ao DNS (porta 53).',
      },
      {
        letter: 'C',
        text: '22, 53, 25 e 443.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A porta 25 corresponde ao SMTP (envio de e-mails), enquanto o TFTP usa a porta 69/UDP.',
      },
      {
        letter: 'D',
        text: '21, 53, 69 e 110.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '21 é FTP controle e 110 é POP3; SSH é 22 e HTTPS é 443.',
      },
      {
        letter: 'E',
        text: '22, 53, 69 e 443.',
      },
    ],
    correctLetter: 'E',
    justification:
      'As portas bem conhecidas oficiais são: SSH = 22 (TCP), DNS = 53 (UDP/TCP), TFTP = 69 (UDP) e HTTPS = 443 (TCP).',
  },
  {
    id: 'sim14_4',
    topicTag: 'Processo de Comunicação TCP: Handshake, Flags e Encerramento',
    sectionId: 'mod14-sec4',
    difficulty: 'Média',
    statement:
      'Durante o diagnóstico de uma conexão TCP interativa em um terminal remoto, o analista observa no Wireshark que o servidor envia segmentos com a flag PSH ativada juntamente com a flag ACK.\n\nNo cabeçalho TCP, a função específica da flag PSH (Push) é:',
    options: [
      {
        letter: 'A',
        text: 'Encerrar imediatamente a sessão quando a porta de destino estiver fechada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O encerramento abrupto por erro ou porta fechada é função da flag RST (Reset).',
      },
      {
        letter: 'B',
        text: 'Solicitar que o receptor entregue os dados imediatamente à camada de aplicação.',
      },
      {
        letter: 'C',
        text: 'Sincronizar os números de sequência iniciais no início da comunicação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A sincronização de números de sequência iniciais é executada pela flag SYN.',
      },
      {
        letter: 'D',
        text: 'Informar ao remetente que o buffer do receptor está cheio (Window Size zero).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A indicação de buffer cheio ocorre pelo campo Window Size = 0, não pela flag PSH.',
      },
      {
        letter: 'E',
        text: 'Sinalizar o encerramento gracioso da direção de envio do host transmissor.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O encerramento ordenado de um fluxo TCP é sinalizado pela flag FIN.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A flag PSH (Push) instrui a pilha TCP do receptor a repassar os dados recebidos imediatamente para a camada de aplicação sem aguardar que o buffer de recepção fique cheio.',
  },
  {
    id: 'sim14_5',
    topicTag: 'Confiabilidade TCP: SEQ, ACK, Retransmissão e SACK',
    sectionId: 'mod14-sec5',
    difficulty: 'Difícil',
    statement:
      'Em uma sessão TCP já estabelecida entre o Host A e o Host B, o cliente inicia o envio de dados a partir de SEQ = 2001 com dois segmentos consecutivos:\n\nSegmento 1 — SEQ = 2001, Payload = 1.460 bytes.\nSegmento 2 — SEQ = 3461, Payload = 1.460 bytes.\n\nSupondo que ambos os segmentos cheguem íntegros e em ordem ao Host B, e que o Host B envie uma única confirmação cumulativa para os dois segmentos, o valor exato do campo ACK enviado pelo Host B será:',
    options: [
      {
        letter: 'A',
        text: '3461, confirmando apenas o primeiro segmento da rajada.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '3461 confirma apenas o Segmento 1 (2001 + 1460), ignorando o recebimento do Segmento 2.',
      },
      {
        letter: 'B',
        text: '4920, correspondente ao último byte entregue no segundo segmento.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '4920 é o último byte recebido (bytes 2001 a 4920), mas o ACK de expectativa informa o próximo byte.',
      },
      {
        letter: 'C',
        text: '2921, somando apenas o total de bytes transferidos ao valor inicial 1.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Desconsiderou que a numeração inicial da transferência partiu de SEQ = 2001, não de 1.',
      },
      {
        letter: 'D',
        text: '4921, indicando que todos os bytes até 4920 foram recebidos.',
      },
      {
        letter: 'E',
        text: '4961, acrescentando 40 bytes referentes aos cabeçalhos TCP dos dois segmentos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Os cabeçalhos TCP não entram na contagem de SEQ/ACK, que contabiliza apenas o payload.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O Segmento 1 transporta os bytes 2001 a 3460 (2001 + 1460 = 3461) e o Segmento 2 transporta os bytes 3461 a 4920 (3461 + 1460 = 4921). O ACK cumulativo de expectativa enviado pelo Host B será 4921.',
  },
  {
    id: 'sim14_6',
    topicTag: 'Controle de Fluxo, MSS, Congestionamento e Operação UDP',
    sectionId: 'mod14-sec6',
    difficulty: 'Fácil',
    statement:
      'Durante o dimensionamento de uma rede Ethernet corporativa com MTU padrão de 1.500 bytes, um analista avalia o impacto da migração de IPv4 (cabeçalho padrão de 20 bytes) para IPv6 (cabeçalho fixo de 40 bytes) sobre o MSS das sessões TCP.\n\nConsiderando o cabeçalho TCP padrão de 20 bytes sem opções, o valor do MSS sobre IPv4 e sobre IPv6 será, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '1.460 bytes e 1.440 bytes.',
      },
      {
        letter: 'B',
        text: '1.480 bytes e 1.460 bytes.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Descontou apenas o cabeçalho IP (20 e 40 bytes), esquecendo os 20 bytes do cabeçalho TCP.',
      },
      {
        letter: 'C',
        text: '1.460 bytes e 1.460 bytes.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O cabeçalho fixo do IPv6 tem 40 bytes (20 bytes a mais que o IPv4 padrão), reduzindo o MSS para 1.440 bytes.',
      },
      {
        letter: 'D',
        text: '1.440 bytes e 1.420 bytes.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Subtraiu 20 bytes excedentes em ambos os casos (como se o cabeçalho TCP tivesse 40 bytes).',
      },
      {
        letter: 'E',
        text: '1.500 bytes e 1.460 bytes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Confundiu a MTU Ethernet (1.500 bytes) com o MSS TCP/IPv4 (1.460 bytes).',
      },
    ],
    correctLetter: 'A',
    justification:
      'Para MTU = 1.500 bytes e cabeçalho TCP = 20 bytes: em IPv4 (20 bytes), MSS = 1.500 - 20 - 20 = 1.460 bytes; em IPv6 (40 bytes), MSS = 1.500 - 40 - 20 = 1.440 bytes.',
  },
  {
    id: 'sim14_7',
    topicTag: 'Papel da Camada de Transporte e Multiplexação',
    sectionId: 'mod14-sec1',
    difficulty: 'Média',
    statement:
      'Ao analisar um relatório de desempenho de rede, um estagiário questionou por que a Camada de Transporte divide um arquivo de 50 MB em milhares de pequenos segmentos antes de entregá-los à Camada de Rede, em vez de enviá-lo inteiro em uma única transmissão contínua.\n\nAlém de respeitar o limite do meio físico, dois benefícios diretos dessa segmentação são:',
    options: [
      {
        letter: 'A',
        text: 'Eliminar a necessidade de endereçamento IP e criptografar os quadros.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A segmentação não substitui o endereçamento IP nem executa criptografia de dados.',
      },
      {
        letter: 'B',
        text: 'Converter tráfego UDP em TCP automaticamente e dobrar a banda física.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A segmentação não altera o protocolo escolhido nem amplia a capacidade física do enlace.',
      },
      {
        letter: 'C',
        text: 'Dispensar tabelas de roteamento nos roteadores e eliminar broadcasts ARP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Tabelas de roteamento (L3) e ARP (L2) continuam indispensáveis independentemente da segmentação.',
      },
      {
        letter: 'D',
        text: 'Viabilizar a multiplexação de conversas e retransmitir apenas partes perdidas.',
      },
      {
        letter: 'E',
        text: 'Substituir o número de porta pelo endereço MAC e evitar uso de buffers.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A segmentação depende de portas e buffers de remontagem, nunca substituindo portas por MAC.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A segmentação permite intercalar (multiplexar) segmentos de múltiplas aplicações no mesmo enlace e garante que, em caso de erro ou perda no TCP, apenas o segmento afetado precise ser retransmitido.',
  },
  {
    id: 'sim14_8',
    topicTag: 'Números de Porta, Sockets e Comando netstat',
    sectionId: 'mod14-sec3',
    difficulty: 'Média',
    statement:
      'Um administrador de sistemas consulta o documento oficial da IANA para cadastrar a porta 1812 utilizada por um servidor RADIUS corporativo e, em seguida, verifica o registro da porta 54321 usada como porta de origem por uma estação cliente.\n\nDe acordo com a classificação da IANA, as portas 1812 e 54321 pertencem, respectivamente, aos grupos de portas:',
    options: [
      {
        letter: 'A',
        text: 'Bem Conhecidas e Registradas.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Bem Conhecidas vão apenas até 1023; 1812 é Registrada e 54321 é Dinâmica/Efêmera.',
      },
      {
        letter: 'B',
        text: 'Registradas e Dinâmicas (Efêmeras).',
      },
      {
        letter: 'C',
        text: 'Registradas e Bem Conhecidas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A porta 54321 está na faixa 49152 a 65535 (Dinâmicas/Efêmeras), nunca nas Bem Conhecidas.',
      },
      {
        letter: 'D',
        text: 'Dinâmicas (Efêmeras) e Registradas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte a classificação das duas portas consultadas.',
      },
      {
        letter: 'E',
        text: 'Bem Conhecidas e Dinâmicas (Efêmeras).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '1812 ultrapassa o limite superior de 1023 das portas Bem Conhecidas, sendo uma porta Registrada.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A porta 1812 está compreendida no intervalo de 1024 a 49151 (Portas Registradas na IANA), enquanto a porta 54321 está no intervalo de 49152 a 65535 (Portas Dinâmicas/Privadas/Efêmeras).',
  },
  {
    id: 'sim14_9',
    topicTag: 'TCP vs. UDP e Estrutura dos Cabeçalhos',
    sectionId: 'mod14-sec2',
    difficulty: 'Difícil',
    statement:
      'Um especialista em infraestrutura revisa quatro afirmações técnicas elaboradas para um guia interno de arquitetura de protocolos de Camada 4:\n\nI — O TCP é um protocolo stateful porque mantém controle do estado da sessão, dos bytes enviados e das confirmações recebidas.\nII — O UDP é um protocolo stateless com cabeçalho fixo de 8 bytes, adequado a tráfego sensível a latência como VoIP.\nIII — O protocolo DNS utiliza exclusivamente o TCP na porta 53 porque consultas simples exigem entrega ordenada.\nIV — O campo Comprimento do cabeçalho UDP ocupa 16 bits e informa o tamanho total do datagrama (cabeçalho mais dados).\n\nEstão tecnicamente corretas apenas as afirmações:',
    options: [
      {
        letter: 'A',
        text: 'I e II.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Omitiu o item IV, que descreve corretamente o campo Length (16 bits) do cabeçalho UDP.',
      },
      {
        letter: 'B',
        text: 'I, II e III.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O item III está incorreto: consultas DNS padrão utilizam UDP na porta 53 para menor sobrecarga.',
      },
      {
        letter: 'C',
        text: 'II, III e IV.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inclui o item III (incorreto) e exclui o item I (correto sobre TCP ser stateful).',
      },
      {
        letter: 'D',
        text: 'I, III e IV.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Inclui o item III (incorreto) e omite o item II (correto sobre UDP ser stateless com 8 bytes).',
      },
      {
        letter: 'E',
        text: 'I, II e IV.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Os itens I, II e IV estão corretos. Apenas o item III é falso, pois o DNS utiliza UDP na porta 53 para consultas comuns de solicitação e resposta, recorrendo ao TCP em casos específicos como transferências de zona ou respostas maiores.',
  },
  {
    id: 'sim14_10',
    topicTag: 'Processo de Comunicação TCP: Handshake, Flags e Encerramento',
    sectionId: 'mod14-sec4',
    difficulty: 'Fácil',
    statement:
      'Durante o estabelecimento de uma conexão TCP via Three-Way Handshake, o cliente envia o segmento inicial SYN com SEQ = 400 para a porta 443 de um servidor web. O servidor está ativo, aceita a conexão e escolhe seu número de sequência inicial SEQ = 900.\n\nOs valores corretos dos campos ACK na segunda mensagem (SYN-ACK do servidor) e na terceira mensagem (ACK do cliente) são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'ACK = 400 e ACK = 900.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Não somou 1 ao número de sequência inicial de cada ponta; a flag SYN consome 1 número de sequência.',
      },
      {
        letter: 'B',
        text: 'ACK = 901 e ACK = 401.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverteu a ordem das mensagens: o servidor confirma o cliente (401) antes de o cliente confirmar o servidor (901).',
      },
      {
        letter: 'C',
        text: 'ACK = 401 e ACK = 901.',
      },
      {
        letter: 'D',
        text: 'ACK = 420 e ACK = 920.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Somou erroneamente os 20 bytes do cabeçalho TCP ao SEQ em vez de somar 1 pela flag SYN.',
      },
      {
        letter: 'E',
        text: 'ACK = 0 e ACK = 901.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A segunda mensagem (SYN-ACK) já confirma obrigatoriamente o SYN do cliente com ACK = 401.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No Three-Way Handshake, a flag SYN consome 1 número de sequência virtual. Assim, o servidor responde ao SYN (SEQ=400) com SYN-ACK contendo ACK=401 e SEQ=900; em seguida, o cliente envia ACK=901.',
  },
  {
    id: 'sim14_11',
    topicTag: 'Confiabilidade TCP: SEQ, ACK, Retransmissão e SACK',
    sectionId: 'mod14-sec5',
    difficulty: 'Média',
    statement:
      'Em uma auditoria de segurança de rede, um analista explica por que os sistemas operacionais modernos geram o Número de Sequência Inicial (ISN) de cada nova sessão TCP de forma pseudoaleatória em vez de sempre iniciar em 0 ou 1.\n\nA motivação principal para a escolha pseudoaleatória do ISN no início de uma sessão TCP é:',
    options: [
      {
        letter: 'A',
        text: 'Dificultar ataques de previsão de sequência e sequestro de sessão TCP.',
      },
      {
        letter: 'B',
        text: 'Reduzir o tamanho do cabeçalho TCP de 20 bytes para 8 bytes.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O campo SEQ ocupa sempre 32 bits e o cabeçalho TCP mínimo permanece com 20 bytes.',
      },
      {
        letter: 'C',
        text: 'Dispensar o uso de portas efêmeras no sistema operacional do cliente.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O ISN não substitui a porta de origem efêmera, que continua necessária para identificar o socket.',
      },
      {
        letter: 'D',
        text: 'Aumentar o valor do MSS acima da MTU padrão de 1.500 bytes.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ISN é apenas o ponto de partida da numeração de bytes e não altera o MSS nem a MTU.',
      },
      {
        letter: 'E',
        text: 'Permitir que o protocolo UDP reutilize números de sequência do TCP.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O protocolo UDP não possui campo de número de sequência nem compartilha estado com o TCP.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Um ISN previsível facilitaria a injeção de segmentos forjados e o sequestro de sessões (TCP Session Hijacking). Por isso, os hosts geram o ISN de forma pseudoaleatória ao iniciar o handshake.',
  },
  {
    id: 'sim14_12',
    topicTag: 'Controle de Fluxo, MSS, Congestionamento e Operação UDP',
    sectionId: 'mod14-sec6',
    difficulty: 'Difícil',
    statement:
      'Durante uma análise de gargalo em uma transferência TCP de grande volume entre dois datacenters, o analista observa dois eventos distintos no Wireshark:\n\nEvento I — O servidor receptor envia um segmento ACK com o campo Window Size reduzido para 0.\nEvento II — Um roteador intermediário descarta segmentos por fila cheia, provocando timeouts e ACKs duplicados.\n\nOs mecanismos do TCP acionados respectivamente nos Eventos I e II são:',
    options: [
      {
        letter: 'A',
        text: 'Controle de congestionamento e controle de fluxo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os dois mecanismos: Window Size = 0 é controle de fluxo; reação a perdas nos roteadores é congestionamento.',
      },
      {
        letter: 'B',
        text: 'Encerramento de quatro vias e negociação de MSS.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Nenhum dos eventos encerra a conexão nem renegocia o tamanho máximo de segmento (MSS).',
      },
      {
        letter: 'C',
        text: 'Controle de fluxo e controle de congestionamento.',
      },
      {
        letter: 'D',
        text: 'Confirmação seletiva (SACK) e multiplexação de portas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Embora o SACK ajude na recuperação de perdas, o Evento I trata especificamente de controle de fluxo.',
      },
      {
        letter: 'E',
        text: 'Controle de fluxo em ambos os eventos, pois o TCP não atua sobre roteadores.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O TCP implementa controle de congestionamento justamente para reduzir a taxa de envio quando detecta saturação na rede.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O anúncio explícito de Window Size = 0 pelo receptor caracteriza o Controle de Fluxo (proteção do buffer do destino). Já a detecção implícita de descartes em roteadores por timeouts/ACKs duplicados aciona o Controle de Congestionamento.',
  },
  {
    id: 'sim14_13',
    topicTag: 'Números de Porta, Sockets e Comando netstat',
    sectionId: 'mod14-sec3',
    difficulty: 'Fácil',
    statement:
      'Ao documentar as conexões ativas de um servidor de aplicação para a equipe de segurança, o analista registra a notação 10.20.30.40:443.\n\nNa terminologia oficial da Camada de Transporte, a combinação de um endereço IP com um número de porta é denominada:',
    options: [
      {
        letter: 'A',
        text: 'Segmento de fluxo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Segmento é a PDU do protocolo TCP, não a combinação lógica de endereço IP com número de porta.',
      },
      {
        letter: 'B',
        text: 'Datagrama de rede.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Datagrama refere-se à PDU do UDP (ou pacote IP), não ao par IP:Porta.',
      },
      {
        letter: 'C',
        text: 'Janela deslizante.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Janela deslizante é o mecanismo de controle de fluxo baseado no campo Window Size do TCP.',
      },
      {
        letter: 'D',
        text: 'Socket.',
      },
      {
        letter: 'E',
        text: 'Gateway padrão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Gateway padrão é o endereço IP da interface do roteador local usada para alcançar redes remotas.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Um socket é exatamente a combinação de um endereço IP com um número de porta (IP:Porta), identificando de forma exclusiva um processo específico em execução em um host.',
  },
  {
    id: 'sim14_14',
    topicTag: 'Processo de Comunicação TCP: Handshake, Flags e Encerramento',
    sectionId: 'mod14-sec4',
    difficulty: 'Média',
    statement:
      'Um engenheiro de segurança revisa o funcionamento das seis flags clássicas do cabeçalho TCP (URG, ACK, PSH, RST, SYN e FIN) durante a preparação de filtros de inspeção de pacotes.\n\nTodas as afirmações abaixo sobre o ciclo de vida e as flags do TCP estão corretas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'A flag SYN é utilizada para iniciar a sessão e sincronizar números de sequência.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta sobre o papel da flag SYN; o enunciado pede a exceção.',
      },
      {
        letter: 'B',
        text: 'A flag ACK indica que o campo Número de Confirmação do cabeçalho é válido.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta sobre o funcionamento da flag ACK no cabeçalho TCP.',
      },
      {
        letter: 'C',
        text: 'A flag FIN solicita o encerramento ordenado da transmissão de dados do remetente.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta sobre o papel da flag FIN no encerramento gracioso.',
      },
      {
        letter: 'D',
        text: 'A flag URG sinaliza que o campo Ponteiro Urgente contém dados prioritários válidos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta sobre a função da flag URG no cabeçalho TCP.',
      },
      {
        letter: 'E',
        text: 'A flag RST é usada normalmente no terceiro passo do Three-Way Handshake.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O terceiro passo do Three-Way Handshake utiliza a flag ACK (e nunca RST). A flag RST (Reset) serve para encerrar abruptamente ou recusar uma conexão TCP em situações anômalas ou de porta fechada.',
  },
  {
    id: 'sim14_15',
    topicTag: 'TCP vs. UDP e Estrutura dos Cabeçalhos',
    sectionId: 'mod14-sec2',
    difficulty: 'Média',
    statement:
      'Uma equipe de arquitetura de TI precisa classificar dois conjuntos de serviços corporativos conforme o protocolo de transporte padrão utilizado em suas operações cotidianas:\n\nGrupo 1 — Navegação web (HTTP), envio de e-mails (SMTP) e transferência de arquivos (FTP).\nGrupo 2 — Atribuição dinâmica de endereços (DHCP), monitoramento de ativos (SNMP) e chamadas de voz (VoIP).\n\nOs protocolos da Camada de Transporte utilizados respectivamente pelo Grupo 1 e pelo Grupo 2 são:',
    options: [
      {
        letter: 'A',
        text: 'UDP para o Grupo 1 e TCP para o Grupo 2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os protocolos: HTTP, SMTP e FTP exigem confiabilidade TCP, enquanto DHCP, SNMP e VoIP usam UDP.',
      },
      {
        letter: 'B',
        text: 'TCP para o Grupo 1 e UDP para o Grupo 2.',
      },
      {
        letter: 'C',
        text: 'TCP para ambos os grupos, pois todos exigem entrega garantida.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Generaliza o TCP para serviços de baixa sobrecarga/tempo real (DHCP, SNMP e VoIP) que operam sobre UDP.',
      },
      {
        letter: 'D',
        text: 'UDP para ambos os grupos, pois todos priorizam baixa latência.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'HTTP, SMTP e FTP exigem entrega integral e ordenada garantida pelo TCP.',
      },
      {
        letter: 'E',
        text: 'ICMP para o Grupo 1 e UDP para o Grupo 2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'ICMP é um protocolo de controle/diagnóstico da Camada 3 e não transporta HTTP, SMTP ou FTP.',
      },
    ],
    correctLetter: 'B',
    justification:
      'HTTP, SMTP e FTP exigem entrega confiável e ordenada, utilizando TCP. Já DHCP, SNMP e VoIP priorizam baixa sobrecarga ou baixa latência em tempo real, utilizando UDP.',
  },
];
