import type { CesgranrioQuestion } from '../../types/course';

export const simulado11: CesgranrioQuestion[] = [
  {
    id: 'sim11_1',
    topicTag: 'Estrutura IPv4, Máscara de Sub-rede, CIDR e AND Lógico',
    sectionId: 'mod11-sec1',
    difficulty: 'Fácil',
    statement:
      'Uma impressora de rede foi configurada manualmente com o endereço IPv4 192.168.75.141 e máscara de sub-rede 255.255.255.224 (/27).\n\nAplicando a operação AND lógica entre o endereço IPv4 e a máscara, o endereço de rede obtido é:',
    options: [
      {
        letter: 'A',
        text: '192.168.75.96',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Desloca um bloco de 32 abaixo; o endereço 141 pertence ao bloco 128–159, e não 96–127.',
      },
      {
        letter: 'B',
        text: '192.168.75.128',
      },
      {
        letter: 'C',
        text: '192.168.75.140',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Aplica um salto de 4 (/30) em vez do salto de 32 correspondente ao prefixo /27.',
      },
      {
        letter: 'D',
        text: '192.168.75.159',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Identifica o endereço de broadcast da sub-rede (.159), não o endereço de rede (.128).',
      },
      {
        letter: 'E',
        text: '192.168.75.0',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Trata o endereço como se utilizasse máscara /24, ignorando os 3 bits emprestados no quarto octeto.',
      },
    ],
    correctLetter: 'B',
    justification:
      'No quarto octeto, 141 = 10001101 e 224 = 11100000. Executando AND bit a bit obtém-se 10000000 = 128, logo o endereço de rede é 192.168.75.128/27.',
  },
  {
    id: 'sim11_2',
    topicTag: 'Endereços Públicos, Privados (RFC 1918), Especiais e IANA/RIRs',
    sectionId: 'mod11-sec3',
    difficulty: 'Fácil',
    statement:
      'Durante a revisão de regras de NAT em um firewall de borda, um analista precisa descartar endereços IPv4 que **NÃO** pertencem à RFC 1918 antes de liberar o tráfego interno.\n\nO endereço que **NÃO** pertence a nenhuma das três faixas privadas da RFC 1918 é:',
    options: [
      {
        letter: 'A',
        text: '10.199.45.200',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Pertence integralmente ao bloco privado 10.0.0.0/8 definido na RFC 1918.',
      },
      {
        letter: 'B',
        text: '172.16.0.10',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Pertence ao início do bloco privado 172.16.0.0/12 (172.16.0.0 a 172.31.255.255).',
      },
      {
        letter: 'C',
        text: '192.168.254.1',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Pertence integralmente ao bloco privado 192.168.0.0/16 definido na RFC 1918.',
      },
      {
        letter: 'D',
        text: '172.32.10.5',
      },
      {
        letter: 'E',
        text: '172.31.0.250',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Ainda faz parte do bloco privado 172.16.0.0/12, que vai até 172.31.255.255.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O bloco privado da antiga Classe B na RFC 1918 é 172.16.0.0/12, abrangendo exclusivamente de 172.16.0.0 até 172.31.255.255. Portanto, 172.32.10.5 é um endereço público roteável na internet.',
  },
  {
    id: 'sim11_3',
    topicTag: 'Segmentação de Rede e Domínios de Broadcast',
    sectionId: 'mod11-sec4',
    difficulty: 'Fácil',
    statement:
      'Em um escritório, 24 estações estão conectadas diretamente às portas de um switch Ethernet de Camada 2 configurado apenas na VLAN 1.\n\nA quantidade de domínios de colisão e de domínios de broadcast nesse switch corresponde, respectivamente, a:',
    options: [
      {
        letter: 'A',
        text: '24 domínios de colisão e 1 domínio de broadcast.',
      },
      {
        letter: 'B',
        text: '1 domínio de colisão e 24 domínios de broadcast.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte completamente as propriedades do switch L2 entre colisão e broadcast.',
      },
      {
        letter: 'C',
        text: '24 domínios de colisão e 24 domínios de broadcast.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Na mesma VLAN, um switch L2 não separa cada porta em um domínio de broadcast diferente.',
      },
      {
        letter: 'D',
        text: '1 domínio de colisão e 1 domínio de broadcast.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o único domínio de broadcast, mas um switch (diferentemente de um hub) separa domínios de colisão.',
      },
      {
        letter: 'E',
        text: '12 domínios de colisão e 2 domínios de broadcast.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Não corresponde à arquitetura de portas independentes e VLAN única de um switch de 24 portas.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Cada porta de um switch Ethernet representa um domínio de colisão independente (24 domínios). Como todas as portas estão na mesma VLAN e não há roteamento entre elas, existe apenas 1 domínio de broadcast.',
  },
  {
    id: 'sim11_4',
    topicTag: 'Tipos de Transmissão IPv4: Unicast, Broadcast e Multicast',
    sectionId: 'mod11-sec2',
    difficulty: 'Fácil',
    statement:
      'Um analista de operações configura filtros de captura em uma LAN Ethernet para inspecionar pacotes multicast IPv4 enviados aos roteadores locais sem encaminhamento para outras redes.\n\nO bloco reservado a multicast IPv4 e o endereço específico para todos os roteadores multicast locais são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '240.0.0.0/4 e endereço 224.0.0.1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '240.0.0.0/4 é o bloco experimental (Classe E) e 224.0.0.1 designa todos os hosts multicast.',
      },
      {
        letter: 'B',
        text: '224.0.0.0/4 e endereço 224.0.0.1.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta a faixa multicast (/4), porém 224.0.0.1 designa todos os hosts, não todos os roteadores.',
      },
      {
        letter: 'C',
        text: '239.0.0.0/8 e endereço 255.255.255.255.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          '239.0.0.0/8 é apenas a subfaixa privada e 255.255.255.255 é broadcast limitado.',
      },
      {
        letter: 'D',
        text: '224.0.0.0/8 e endereço 224.0.0.2.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O bloco multicast completo abrange 224.0.0.0 a 239.255.255.255, o que equivale a /4, não /8.',
      },
      {
        letter: 'E',
        text: '224.0.0.0/4 e endereço 224.0.0.2.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O espaço multicast IPv4 ocupa 224.0.0.0/4 (antiga Classe D: 224.0.0.0 a 239.255.255.255). Na faixa link-local 224.0.0.0/24, 224.0.0.1 representa todos os hosts e 224.0.0.2 representa todos os roteadores multicast.',
  },
  {
    id: 'sim11_5',
    topicTag: 'Cálculo de Sub-redes em Tamanho Fixo (FLSM)',
    sectionId: 'mod11-sec5',
    difficulty: 'Fácil',
    statement:
      'Uma operadora atribuiu o bloco 192.168.250.20/30 para interligar dois roteadores de borda em um enlace serial ponto a ponto dedicado.\n\nA máscara decimal pontuada, o primeiro host útil e o endereço de broadcast desse enlace são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '255.255.255.248, 192.168.250.21 e 192.168.250.23.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta primeiro host e broadcast, mas 255.255.255.248 corresponde a /29, não a /30.',
      },
      {
        letter: 'B',
        text: '255.255.255.252, 192.168.250.20 e 192.168.250.23.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '192.168.250.20 é o endereço de rede, não podendo ser usado como primeiro host em um /30.',
      },
      {
        letter: 'C',
        text: '255.255.255.252, 192.168.250.21 e 192.168.250.23.',
      },
      {
        letter: 'D',
        text: '255.255.255.252, 192.168.250.21 e 192.168.250.24.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '192.168.250.24 já é o endereço de rede do próximo bloco /30, não o broadcast deste.',
      },
      {
        letter: 'E',
        text: '255.255.255.254, 192.168.250.21 e 192.168.250.22.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Confunde /30 com /31 (RFC 3021), cuja máscara é 255.255.255.254 e não possui broadcast.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O prefixo /30 equivale à máscara 255.255.255.252 (salto 4). A sub-rede 192.168.250.20/30 possui rede .20, hosts úteis .21 e .22, e broadcast .23.',
  },
  {
    id: 'sim11_6',
    topicTag: 'VLSM e Projeto Estruturado de Endereçamento IPv4',
    sectionId: 'mod11-sec6',
    difficulty: 'Média',
    statement:
      'Um analista subdivide o bloco 192.168.40.0/24 via VLSM seguindo a ordem decrescente de hosts úteis:\n\nI — Engenharia: 50 hosts úteis\nII — Operações: 35 hosts úteis\nIII — Comercial: 20 hosts úteis\nIV — Laboratório: 10 hosts úteis\nV — Enlace WAN: 2 hosts úteis\n\nO endereço de sub-rede e prefixo atribuídos ao setor de Laboratório são:',
    options: [
      {
        letter: 'A',
        text: '192.168.40.160/28',
      },
      {
        letter: 'B',
        text: '192.168.40.160/29',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Um prefixo /29 fornece apenas 6 hosts úteis (2^3 - 2), sendo insuficiente para 10 hosts.',
      },
      {
        letter: 'C',
        text: '192.168.40.128/28',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Ignora a alocação do setor Comercial (.128/27), gerando sobreposição direta de endereços.',
      },
      {
        letter: 'D',
        text: '192.168.40.144/28',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Usa /28 para o Comercial em vez de /27, mas 20 hosts não cabem em /28 (14 úteis).',
      },
      {
        letter: 'E',
        text: '192.168.40.176/28',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Desloca um bloco de 16 à frente sem justificativa; .160/28 é imediatamente adjacente a .128/27.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Ordem decrescente: Engenharia (50) = .0/26 (.0–.63); Operações (35) = .64/26 (.64–.127); Comercial (20) = .128/27 (.128–.159); portanto, Laboratório (10) exige /28 (14 úteis) iniciando em 192.168.40.160/28 (.160–.175).',
  },
  {
    id: 'sim11_7',
    topicTag: 'Estrutura IPv4, Máscara de Sub-rede, CIDR e AND Lógico',
    sectionId: 'mod11-sec1',
    difficulty: 'Média',
    statement:
      'Durante uma reunião técnica sobre otimização de blocos IPv4 em um backbone corporativo, os analistas debatem o uso de prefixos longos (/30, /31 e /32) e regras de máscaras contíguas.\n\nTodas as afirmações abaixo estão corretas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'A RFC 3021 permite usar /31 em enlaces ponto a ponto entre roteadores.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: /31 elimina rede e broadcast dedicados em links P2P entre roteadores.',
      },
      {
        letter: 'B',
        text: 'O prefixo /32 identifica exatamente um único endereço IPv4 específico.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta: usado em rotas locais de host e interfaces loopback de gerenciamento.',
      },
      {
        letter: 'C',
        text: 'Em máscaras válidas, bits 1 aparecem de forma contígua à esquerda.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: a contiguidade de bits 1 seguidos de bits 0 é obrigatória em IPv4.',
      },
      {
        letter: 'D',
        text: 'O endereço de rede resulta de OR lógico entre IPv4 e máscara.',
      },
      {
        letter: 'E',
        text: 'O broadcast direcionado preenche todos os bits de host com 1.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: mantendo os bits de rede inalterados e definindo bits de host como 1.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O endereço de rede é obtido por operação AND lógica bit a bit entre o endereço IPv4 e a máscara de sub-rede — jamais por OR lógico. Todas as demais afirmações estão tecnicamente corretas.',
  },
  {
    id: 'sim11_8',
    topicTag: 'Tipos de Transmissão IPv4: Unicast, Broadcast e Multicast',
    sectionId: 'mod11-sec2',
    difficulty: 'Média',
    statement:
      'Uma empresa implanta um sistema interno de transmissão de vídeo utilizando o endereço multicast administrativamente escopado 239.192.1.10 em sua rede Ethernet local.\n\nO endereço MAC multicast Ethernet gerado para esse grupo e a consequência do mapeamento de 23 bits são:',
    options: [
      {
        letter: 'A',
        text: '01-00-5E-C0-01-0A e mapeamento exclusivo de 1 IP por MAC.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Não zera o bit mais significativo do 2º octeto (192 = 11000000 -> 01000000 = 0x40) e erra a exclusividade.',
      },
      {
        letter: 'B',
        text: '01-00-5E-40-01-0A e sobreposição de 32 IPs no mesmo MAC.',
      },
      {
        letter: 'C',
        text: '01-00-5E-40-01-0A e sobreposição de 16 IPs no mesmo MAC.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Calcula o MAC corretamente, mas 28 - 23 = 5 bits perdidos geram 2^5 = 32 IPs por MAC, não 16.',
      },
      {
        letter: 'D',
        text: 'FF-FF-FF-40-01-0A e entrega restrita apenas ao gateway local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'FF-FF-FF é prefixo de broadcast Ethernet, enquanto multicast IPv4 usa o prefixo fixo 01-00-5E.',
      },
      {
        letter: 'E',
        text: '01-00-5E-00-01-0A e sobreposição de 64 IPs no mesmo MAC.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Descarta todos os bits do segundo octeto e calcula 2^6 = 64 em vez de 2^5 = 32 endereços.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O mapeamento multicast IPv4 para Ethernet fixa os primeiros 25 bits em 01-00-5E e bit 25 = 0, copiando apenas os 23 bits finais. Para 239.192.1.10: 192 AND 127 = 64 (0x40), 1 = 0x01, 10 = 0x0A -> 01-00-5E-40-01-0A. Como sobram 5 bits fora do mapeamento (28 - 23 = 5), 2^5 = 32 IPs compartilham o mesmo MAC.',
  },
  {
    id: 'sim11_9',
    topicTag: 'Cálculo de Sub-redes em Tamanho Fixo (FLSM)',
    sectionId: 'mod11-sec5',
    difficulty: 'Média',
    statement:
      'No roteador de uma filial aparece a rota diretamente conectada referente ao endereço de interface 10.50.19.12/23 (máscara 255.255.254.0).\n\nO endereço de rede, o primeiro host útil, o último host útil e o broadcast dessa sub-rede são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '10.50.19.0, 10.50.19.1, 10.50.20.254 e 10.50.20.255.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Com salto 2 no terceiro octeto, as redes começam em valores pares (18, 20...), nunca em 19.',
      },
      {
        letter: 'B',
        text: '10.50.18.0, 10.50.18.1, 10.50.18.254 e 10.50.18.255.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Trata o bloco como /24 em vez de /23, excluindo toda a metade superior (.19.0 a .19.255).',
      },
      {
        letter: 'C',
        text: '10.50.16.0, 10.50.16.1, 10.50.19.254 e 10.50.19.255.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Aplica um salto de 4 (/22) no lugar do salto de 2 referente ao prefixo /23.',
      },
      {
        letter: 'D',
        text: '10.50.18.0, 10.50.18.1, 10.50.19.255 e 10.50.20.0.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Confunde broadcast (19.255) com último host e próximo endereço de rede (20.0) com broadcast.',
      },
      {
        letter: 'E',
        text: '10.50.18.0, 10.50.18.1, 10.50.19.254 e 10.50.19.255.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Para /23 (255.255.254.0), o salto no terceiro octeto é 256 - 254 = 2. Como 19 está no intervalo [18, 19], a rede é 10.50.18.0/23, com primeiro host 10.50.18.1, último host 10.50.19.254 e broadcast 10.50.19.255 (510 hosts úteis).',
  },
  {
    id: 'sim11_10',
    topicTag: 'Endereços Públicos, Privados (RFC 1918), Especiais e IANA/RIRs',
    sectionId: 'mod11-sec3',
    difficulty: 'Média',
    statement:
      'Uma multinacional precisa identificar os registros regionais (RIRs) responsáveis pela América do Norte, Europa e América Latina.\n\nOs RIRs correspondentes a essas três regiões são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'APNIC, LACNIC e ARIN.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'APNIC atende Ásia-Pacífico, LACNIC atende América Latina e ARIN atende América do Norte.',
      },
      {
        letter: 'B',
        text: 'ARIN, AFRINIC e RIPE NCC.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta apenas o ARIN; AFRINIC atende África e RIPE NCC atende Europa, não América Latina.',
      },
      {
        letter: 'C',
        text: 'ARIN, RIPE NCC e LACNIC.',
      },
      {
        letter: 'D',
        text: 'IANA, RIPE NCC e LACNIC.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'IANA é a autoridade global que delega blocos aos RIRs, não o registro regional da América do Norte.',
      },
      {
        letter: 'E',
        text: 'ARIN, APNIC e AFRINIC.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Substitui Europa e América Latina por Ásia-Pacífico (APNIC) e África (AFRINIC).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Sob coordenação global da IANA, os cinco RIRs distribuem blocos IP regionalmente: ARIN (América do Norte), RIPE NCC (Europa/Oriente Médio), LACNIC (América Latina e Caribe), APNIC (Ásia-Pacífico) e AFRINIC (África).',
  },
  {
    id: 'sim11_11',
    topicTag: 'Segmentação de Rede e Domínios de Broadcast',
    sectionId: 'mod11-sec4',
    difficulty: 'Média',
    statement:
      'Ao planejar a segmentação lógica de um campus universitário com diferentes prédios, departamentos e dispositivos IoT, o arquiteto lista diretrizes técnicas.\n\nSão critérios ou consequências válidas da segmentação de rede em sub-redes, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Separar dispositivos por função, como servidores, estações e câmeras CFTV.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: agrupar por função ou tipo de dispositivo facilita controle e segurança.',
      },
      {
        letter: 'B',
        text: 'Reduzir o volume de pacotes ARP recebidos por cada host da rede.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: sub-redes menores diminuem o alcance dos broadcasts de resolução ARP.',
      },
      {
        letter: 'C',
        text: 'Facilitar a aplicação de ACLs e políticas de segurança entre setores.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: o roteador ou firewall entre sub-redes aplica filtragem granular.',
      },
      {
        letter: 'D',
        text: 'Eliminar o protocolo DHCP nas sub-redes menores após a segmentação.',
      },
      {
        letter: 'E',
        text: 'Confinar tempestades de broadcast e falhas a um único segmento.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta: o tráfego anômalo de Camada 2 fica contido no domínio afetado.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A segmentação não elimina a necessidade do DHCP nas sub-redes de usuários; ao contrário, exige configurar pools DHCP por sub-rede (ou DHCP Relay) mantendo atribuição dinâmica organizada. Todas as demais afirmações estão corretas.',
  },
  {
    id: 'sim11_12',
    topicTag: 'Cálculo de Sub-redes em Tamanho Fixo (FLSM)',
    sectionId: 'mod11-sec5',
    difficulty: 'Média',
    statement:
      'Uma interface de rede foi documentada com o endereço 192.168.15.205/29 durante a migração de uma rede de gerência de switches.\n\nA faixa válida de endereços atribuíveis a hosts e o broadcast dessa sub-rede /29 são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '192.168.15.201 a 192.168.15.206 e broadcast 192.168.15.207.',
      },
      {
        letter: 'B',
        text: '192.168.15.200 a 192.168.15.207 e broadcast 192.168.15.208.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inclui rede (.200) e broadcast (.207) como endereços atribuíveis e invade a próxima sub-rede (.208).',
      },
      {
        letter: 'C',
        text: '192.168.15.193 a 192.168.15.206 e broadcast 192.168.15.207.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Aplica um salto de 16 (/28) em vez de 8 (/29), estendendo a sub-rede para o bloco anterior (.192–.199).',
      },
      {
        letter: 'D',
        text: '192.168.15.201 a 192.168.15.214 e broadcast 192.168.15.215.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Calcula a sub-rede usando tamanho /28 (16 endereços), quando o prefixo informado é /29 (8 endereços).',
      },
      {
        letter: 'E',
        text: '192.168.15.202 a 192.168.15.205 e broadcast 192.168.15.206.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Reduz incorretamente os limites em um endereço, deixando de fora hosts válidos (.201 e .206).',
      },
    ],
    correctLetter: 'A',
    justification:
      'Para /29 (255.255.255.248), o salto no quarto octeto é 256 - 248 = 8. O múltiplo de 8 menor ou igual a 205 é 200 (25 × 8 = 200). Logo: rede .200, hosts úteis .201 a .206 (6 hosts) e broadcast .207.',
  },
  {
    id: 'sim11_13',
    topicTag: 'Endereços Públicos, Privados (RFC 1918), Especiais e IANA/RIRs',
    sectionId: 'mod11-sec3',
    difficulty: 'Difícil',
    statement:
      'Um roteador de distribuição exibe o endereço 172.25.13.99/22 configurado em uma VLAN de servidores corporativos.\n\nAssinale a alternativa que classifica corretamente o endereço e apresenta sua rede, broadcast e total de hosts úteis.',
    options: [
      {
        letter: 'A',
        text: 'Público; rede 172.25.12.0; broadcast 172.25.15.255; 1.022 úteis.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta todos os cálculos do /22, mas 172.25.x.x está dentro de 172.16.0.0/12, sendo privado.',
      },
      {
        letter: 'B',
        text: 'Privado; rede 172.25.12.0; broadcast 172.25.15.255; 1.024 úteis.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Esquece de subtrair rede e broadcast da conta 2^10 = 1.024 para obter os hosts utilizáveis.',
      },
      {
        letter: 'C',
        text: 'Privado; rede 172.25.13.0; broadcast 172.25.16.255; 1.022 úteis.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Com salto 4 no terceiro octeto, a rede deve ser múltiplo de 4 (12), e não iniciar em 13.',
      },
      {
        letter: 'D',
        text: 'CGNAT; rede 172.25.12.0; broadcast 172.25.15.255; 1.022 úteis.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'CGNAT utiliza 100.64.0.0/10 (RFC 6598), enquanto 172.25.13.99 pertence à RFC 1918.',
      },
      {
        letter: 'E',
        text: 'Privado; rede 172.25.12.0; broadcast 172.25.15.255; 1.022 úteis.',
      },
    ],
    correctLetter: 'E',
    justification:
      '172.25.13.99 pertence ao bloco privado 172.16.0.0/12 (RFC 1918). Com /22 (255.255.252.0), o salto no terceiro octeto é 4 (bloco 12–15): rede 172.25.12.0, broadcast 172.25.15.255 e 2^10 - 2 = 1.022 hosts úteis.',
  },
  {
    id: 'sim11_14',
    topicTag: 'Estrutura IPv4, Máscara de Sub-rede, CIDR e AND Lógico',
    sectionId: 'mod11-sec1',
    difficulty: 'Difícil',
    statement:
      'Três servidores foram configurados com máscara /21 (255.255.248.0) na matriz:\n\nI — Servidor S1: 10.12.67.250/21\nII — Servidor S2: 10.12.71.1/21\nIII — Servidor S3: 10.12.72.1/21\n\nApós executar o AND lógico em cada endereço, conclui-se corretamente que:',
    options: [
      {
        letter: 'A',
        text: 'Apenas S2 e S3 compartilham a mesma sub-rede 10.12.71.0/21.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '71 está no bloco 64–71 e 72 já inicia o bloco seguinte (72–79); além disso, 71 não é múltiplo de 8.',
      },
      {
        letter: 'B',
        text: 'S1 e S2 estão em 10.12.64.0/21, enquanto S3 está em 10.12.72.0/21.',
      },
      {
        letter: 'C',
        text: 'Os três servidores pertencem juntos à sub-rede 10.12.64.0/21.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O bloco 10.12.64.0/21 encerra em 10.12.71.255; logo, S3 (.72.1) já exige roteamento.',
      },
      {
        letter: 'D',
        text: 'Os três servidores estão em três sub-redes /21 distintas entre si.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Confunde o salto 8 (/21) com salto 4 (/22), separando incorretamente S1 (67) de S2 (71).',
      },
      {
        letter: 'E',
        text: 'S1 e S2 estão em 10.12.64.0/21 e o broadcast dela é 10.12.72.255.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta a rede de S1 e S2, porém o broadcast de 10.12.64.0/21 é 10.12.71.255, e não 72.255.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Com /21 (255.255.248.0), o salto no terceiro octeto é 256 - 248 = 8. Os múltiplos de 8 formam blocos [64..71] e [72..79]. Assim, S1 (67) e S2 (71) pertencem a 10.12.64.0/21 (broadcast 10.12.71.255) e S3 (72) pertence a 10.12.72.0/21.',
  },
  {
    id: 'sim11_15',
    topicTag: 'VLSM e Projeto Estruturado de Endereçamento IPv4',
    sectionId: 'mod11-sec6',
    difficulty: 'Difícil',
    statement:
      'Um analista aplicou VLSM em ordem decrescente no bloco 192.168.40.0/24 para os seguintes segmentos:\n\nI — Engenharia: 50 hosts úteis\nII — Operações: 35 hosts úteis\nIII — Comercial: 20 hosts úteis\nIV — Laboratório: 10 hosts úteis\nV — Enlace WAN: 2 hosts úteis\n\nO comando IOS que exclui os 5 primeiros IPs úteis da Engenharia no DHCP e o total de endereços ainda livres no /24 são:',
    options: [
      {
        letter: 'A',
        text: 'ip dhcp excluded-address 192.168.40.1 192.168.40.5 e 64 livres.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Acerta o comando IOS, mas soma incorretamente os blocos alocados (180 usados, restam 76 e não 64).',
      },
      {
        letter: 'B',
        text: 'ip dhcp pool 192.168.40.1 192.168.40.5 e 76 livres.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Acerta os 76 endereços livres, mas o comando ip dhcp pool apenas cria o escopo, não exclui endereços.',
      },
      {
        letter: 'C',
        text: 'ip dhcp excluded-address 192.168.40.1 192.168.40.5 e 76 livres.',
      },
      {
        letter: 'D',
        text: 'ip dhcp excluded-address 192.168.40.0 192.168.40.5 e 76 livres.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inclui o endereço de rede (.0) na faixa dos 5 primeiros IPs úteis, excluindo apenas .1 a .5 corretamente.',
      },
      {
        letter: 'E',
        text: 'ip dhcp excluded-address 192.168.40.1 192.168.40.5 e 80 livres.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Esquece de descontar os 4 endereços ocupados pelo enlace WAN /30 (.176 a .179).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Os blocos consumidos em 192.168.40.0/24 são: /26 (64) + /26 (64) + /27 (32) + /28 (16) + /30 (4) = 180 endereços (.0 a .179), restando 256 - 180 = 76 endereços livres (.180 a .255). No Cisco IOS, o comando correto para proteger endereços estáticos do pool DHCP é ip dhcp excluded-address 192.168.40.1 192.168.40.5.',
  },
];
