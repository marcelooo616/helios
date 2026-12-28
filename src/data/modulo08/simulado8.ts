import type { CesgranrioQuestion } from '../../types/course';

export const simulado8: CesgranrioQuestion[] = [
  {
    id: 'sim8_1',
    topicTag: 'Características e Operações da Camada de Rede',
    sectionId: 'mod8-sec1',
    difficulty: 'Fácil',
    statement:
      'Na arquitetura TCP/IP, o protocolo IP foi desenvolvido para operar com baixa sobrecarga na camada de rede.\n\nPor ser classificado como um protocolo de entrega no melhor esforço (best effort), o IP:',
    options: [
      {
        letter: 'A',
        text: 'Retransmite automaticamente pacotes perdidos sem avisar a aplicação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Retransmissão automática é uma característica de protocolos confiáveis como o TCP, não do IP.',
      },
      {
        letter: 'B',
        text: 'Estabelece uma sessão prévia com confirmação antes de transmitir.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O IP é sem conexão e não executa handshake antes de encaminhar pacotes.',
      },
      {
        letter: 'C',
        text: 'Não garante entrega nem reordena pacotes recebidos fora de sequência.',
      },
      {
        letter: 'D',
        text: 'Garante entrega ordenada somente quando opera sobre fibra óptica.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O IP é independente do meio físico e continua sendo não confiável mesmo em fibra óptica.',
      },
      {
        letter: 'E',
        text: 'Solicita confirmação explícita do destino a cada pacote encaminhado.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Confirmações (ACKs) não existem no protocolo IP; são funções de camadas superiores.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A característica de melhor esforço (best effort / não confiável) significa que o IP apenas tenta entregar os pacotes, sem garantir chegada, sem retransmitir perdas e sem reordenar pacotes fora de sequência.',
  },
  {
    id: 'sim8_2',
    topicTag: 'Estrutura e Campos do Pacote IPv4',
    sectionId: 'mod8-sec2',
    difficulty: 'Média',
    statement:
      'Um roteador precisa fragmentar um pacote IPv4 grande devido a uma MTU reduzida no enlace de saída.\n\nNo host de destino, o conjunto de campos do cabeçalho IPv4 utilizado para remontar os fragmentos na ordem correta é:',
    options: [
      {
        letter: 'A',
        text: 'Identificação, Flags e Deslocamento do Fragmento.',
      },
      {
        letter: 'B',
        text: 'Versão, IHL e Tamanho Total do cabeçalho.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Esses três campos indicam versão e tamanhos, mas não controlam a remontagem de fragmentos.',
      },
      {
        letter: 'C',
        text: 'DiffServ, TTL e Header Checksum.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Esses campos tratam de QoS, prevenção de loops e integridade do cabeçalho, não de fragmentação.',
      },
      {
        letter: 'D',
        text: 'Protocolo, Endereço de Origem e Endereço de Destino.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Apenas identificar origem/destino e protocolo não informa a ordem nem a posição relativa de cada fragmento.',
      },
      {
        letter: 'E',
        text: 'TTL, Identificação e Rótulo de Fluxo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Rótulo de Fluxo nem existe no IPv4 — é um campo exclusivo do cabeçalho IPv6.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Quando um pacote IPv4 é fragmentado, o destino utiliza Identificação (para agrupar partes do mesmo pacote), Flags (indicação de mais fragmentos) e Deslocamento do Fragmento (posição de cada parte) para realizar a remontagem.',
  },
  {
    id: 'sim8_3',
    topicTag: 'Pacote IPv6 e Comparativo com IPv4',
    sectionId: 'mod8-sec3',
    difficulty: 'Fácil',
    statement:
      'Entre as motivações para a transição de IPv4 para IPv6 está a resolução das três principais limitações estruturais do protocolo legado.\n\nAssinale a alternativa que apresenta **EXCLUSIVAMENTE** limitações do IPv4 superadas pelo IPv6.',
    options: [
      {
        letter: 'A',
        text: 'Ausência de QoS, falta de suporte a TCP e limite de 100 Mbps.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O IPv4 suporta QoS (DiffServ) e TCP, e velocidade de enlace não é limitada pela versão do IP.',
      },
      {
        letter: 'B',
        text: 'Cabeçalho fixo de 40 bytes, uso de Rótulo de Fluxo e excesso de IPs.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve características próprias do IPv6, invertendo-as como se fossem defeitos do IPv4.',
      },
      {
        letter: 'C',
        text: 'Incompatibilidade com Ethernet, falta de TTL e obrigatoriedade de fibra.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O IPv4 é independente do meio físico, possui TTL e opera nativamente sobre Ethernet.',
      },
      {
        letter: 'D',
        text: 'Falta de endereços locais, ausência de máscaras e proibição de multicast.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'O IPv4 possui endereços privados, máscaras de sub-rede e suporte a multicast (224.0.0.0/4).',
      },
      {
        letter: 'E',
        text: 'Esgotamento de IPs, falta de conectividade ponta a ponta e maior complexidade.',
      },
    ],
    correctLetter: 'E',
    justification:
      'As três limitações clássicas do IPv4 destacadas no CCNA ITN são: esgotamento do espaço de endereçamento de 32 bits, perda da conectividade ponta a ponta causada pelo NAT e aumento da complexidade/latência de rede.',
  },
  {
    id: 'sim8_4',
    topicTag: 'Decisão de Encaminhamento no Host e Gateway Padrão',
    sectionId: 'mod8-sec4',
    difficulty: 'Média',
    statement:
      'Um analista revisa os requisitos obrigatórios para que um dispositivo de camada 3 atue corretamente como gateway padrão de uma sub-rede local.\n\nAnalise as afirmações abaixo.\n\nI — O gateway deve possuir um endereço IP na mesma sub-rede dos hosts.\nII — O gateway precisa encaminhar tráfego destinado a redes externas.\nIII — O gateway deve necessariamente ser um roteador físico dedicado, nunca um switch Layer 3.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Ignora o item II, que é igualmente essencial para que o tráfego saia da rede local.',
      },
      {
        letter: 'B',
        text: 'I e II, apenas.',
      },
      {
        letter: 'C',
        text: 'II e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o item II, mas erra ao excluir switches de camada 3 da função de gateway padrão.',
      },
      {
        letter: 'D',
        text: 'I e III, apenas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Restringe indevidamente a função apenas a roteadores dedicados; switches Layer 3 também podem rotear.',
      },
      {
        letter: 'E',
        text: 'I, II e III.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O item III é falso porque um switch de camada 3 configurado com SVIs também atua como gateway padrão.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Os itens I e II descrevem corretamente os requisitos do gateway padrão. O item III está incorreto porque tanto um roteador quanto um switch de Camada 3 podem exercer a função de gateway padrão de uma LAN.',
  },
  {
    id: 'sim8_5',
    topicTag: 'Processo de Roteamento e Encaminhamento entre Roteadores',
    sectionId: 'mod8-sec5',
    difficulty: 'Difícil',
    statement:
      'Em uma rede corporativa sem NAT, uma estação envia um pacote IPv4 com TTL inicial 64 para um servidor web localizado atrás de quatro roteadores em série.\n\nAo chegar à placa de rede do servidor de destino, quantas vezes o quadro Ethernet foi reencapsulado em novos cabeçalhos L2 e qual será o valor final do campo TTL?',
    options: [
      {
        letter: 'A',
        text: 'Zero trocas de quadro e TTL igual a 64.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Ignora que cada roteador reencapsula o quadro L2 e decrementa o TTL em 1 a cada salto.',
      },
      {
        letter: 'B',
        text: 'Quatro trocas de quadro e TTL igual a 68.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Acerta a quantidade de trocas feitas pelos roteadores, mas soma 4 em vez de subtrair 4 do TTL.',
      },
      {
        letter: 'C',
        text: 'Duas trocas de quadro e TTL igual a 62.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Contabiliza apenas metade dos roteadores atravessados no caminho ponta a ponta.',
      },
      {
        letter: 'D',
        text: 'Quatro trocas de quadro e TTL igual a 60.',
      },
      {
        letter: 'E',
        text: 'Cinco trocas de quadro e TTL igual a 64.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'O host cria o primeiro quadro e os 4 roteadores criam novos quadros, mas o TTL não permanece em 64.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Cada um dos quatro roteadores no caminho remove o quadro Ethernet recebido, decrementa o TTL em 1 (64 - 4 = 60) e reencapsula o pacote IPv4 em um novo quadro Ethernet para o próximo enlace.',
  },
  {
    id: 'sim8_6',
    topicTag: 'Tabelas de Roteamento do Roteador, Rotas Estáticas e Dinâmicas',
    sectionId: 'mod8-sec6',
    difficulty: 'Fácil',
    statement:
      'Na saída do comando show ip route de um roteador de borda Cisco IOS, um analista identifica a linha iniciada por S* apontando para 0.0.0.0/0.\n\nEssa entrada representa:',
    options: [
      {
        letter: 'A',
        text: 'Uma rota estática padrão configurada como gateway de último recurso.',
      },
      {
        letter: 'B',
        text: 'Uma sub-rede diretamente conectada que está em falha administrativa.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Redes diretamente conectadas usam código C, e o asterisco não indica falha de interface.',
      },
      {
        letter: 'C',
        text: 'Uma rota dinâmica aprendida automaticamente via protocolo OSPF.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Rotas aprendidas via OSPF são identificadas pela letra O, e não pelo código S*.',
      },
      {
        letter: 'D',
        text: 'O endereço IP local /32 atribuído à interface WAN do roteador.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O endereço IP exato da interface local aparece com o código L e prefixo /32.',
      },
      {
        letter: 'E',
        text: 'Um bloqueio de segurança que descarta todo o tráfego de saída.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Uma rota 0.0.0.0/0 não é regra de descarte; ela encaminha pacotes sem rota mais específica.',
      },
    ],
    correctLetter: 'A',
    justification:
      'No Cisco IOS, S indica rota estática (configurada manualmente) e o asterisco (*) marca uma rota candidata a padrão (candidate default). Assim, S* 0.0.0.0/0 é a rota estática padrão (gateway de último recurso).',
  },
  {
    id: 'sim8_7',
    topicTag: 'Estrutura e Campos do Pacote IPv4',
    sectionId: 'mod8-sec2',
    difficulty: 'Difícil',
    statement:
      'Um analista compara o cabeçalho IPv4 de um pacote antes e depois de ele atravessar um roteador de núcleo configurado sem NAT e sem fragmentação.\n\nOs dois campos do cabeçalho IPv4 que sofrem alteração obrigatória nesse salto são:',
    options: [
      {
        letter: 'A',
        text: 'Endereço IPv4 de origem e campo Protocolo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Sem NAT, o IP de origem não muda, e o protocolo encapsulado permanece sempre o mesmo.',
      },
      {
        letter: 'B',
        text: 'Campo Versão e Tamanho Total do pacote.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Sem fragmentação, o tamanho total e a versão IPv4 não sofrem alteração em roteadores.',
      },
      {
        letter: 'C',
        text: 'TTL e Header Checksum.',
      },
      {
        letter: 'D',
        text: 'Endereço IPv4 de destino e campo IHL.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Sem NAT ou opções extras, tanto o IP de destino quanto o comprimento do cabeçalho permanecem fixos.',
      },
      {
        letter: 'E',
        text: 'DiffServ e Deslocamento do Fragmento.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Sem remarcação de QoS e sem fragmentação, esses dois campos permanecem inalterados no salto.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A cada salto de roteador sem NAT e sem fragmentação, o campo TTL é decrementado em 1. Como o conteúdo do cabeçalho IPv4 foi alterado, o roteador é obrigado a recalcular o campo Header Checksum.',
  },
  {
    id: 'sim8_8',
    topicTag: 'Características e Operações da Camada de Rede',
    sectionId: 'mod8-sec1',
    difficulty: 'Média',
    statement:
      'Durante uma auditoria de desempenho, verificou-se que uma aplicação usa pacotes de 1500 bytes atravessando um enlace VPN com MTU reduzida para 1400 bytes.\n\nConsiderando o impacto da fragmentação na camada de rede, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O aumento de fragmentação reduz a latência porque envia menos cabeçalhos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A fragmentação aumenta o número de cabeçalhos IP transmitidos e eleva a latência de processamento.',
      },
      {
        letter: 'B',
        text: 'A MTU é definida pelo servidor DNS antes do início de cada conexão.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O DNS apenas resolve nomes; a MTU é uma característica da camada de enlace do trajeto.',
      },
      {
        letter: 'C',
        text: 'No IPv4, o roteador sempre descarta pacotes maiores que a MTU do enlace.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O descarte sem fragmentação ocorre no IPv6 ou quando o flag DF está ativo; no IPv4 pode haver fragmentação.',
      },
      {
        letter: 'D',
        text: 'A fragmentação IPv4 ocorre exclusivamente no switch de acesso da LAN.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Switches de camada 2 não fragmentam pacotes IP; quem executa essa função é um dispositivo de camada 3.',
      },
      {
        letter: 'E',
        text: 'A fragmentação excessiva em IPv4 eleva o processamento e gera latência.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Dividir pacotes IPv4 acima da MTU em fragmentos menores exige processamento no roteador e remontagem no host de destino, multiplicando cabeçalhos e introduzindo latência na comunicação.',
  },
  {
    id: 'sim8_9',
    topicTag: 'Decisão de Encaminhamento no Host e Gateway Padrão',
    sectionId: 'mod8-sec4',
    difficulty: 'Fácil',
    statement:
      'Um computador IPv4 está configurado com o endereço 192.168.10.20 e máscara 255.255.255.0.\n\nPara decidir se um pacote destinado ao IP 192.168.20.5 deve ir direto à LAN ou ao gateway padrão, o host:',
    options: [
      {
        letter: 'A',
        text: 'Consulta o servidor DNS local para descobrir o endereço MAC do destino.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'DNS resolve nomes de domínio em endereços IP; não determina sub-rede local nem resolve endereços MAC.',
      },
      {
        letter: 'B',
        text: 'Envia o pacote em broadcast para todos os roteadores da Internet pública.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Broadcasts não são roteados pela Internet pública nem são usados para classificar destinos remotos.',
      },
      {
        letter: 'C',
        text: 'Compara apenas o último octeto dos dois endereços IPv4 sem a máscara.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A comparação de rede depende da máscara de sub-rede inteira, e não apenas do último octeto.',
      },
      {
        letter: 'D',
        text: 'Aplica a própria máscara de sub-rede e encaminha o pacote ao gateway padrão.',
      },
      {
        letter: 'E',
        text: 'Envia o pacote ao endereço de loopback 127.0.0.1 para teste preliminar.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O endereço de loopback destina-se apenas a testes internos do próprio host, nunca a destinos externos.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Aplicando a máscara /24 (255.255.255.0), o host percebe que sua rede é 192.168.10.0 e o destino está na rede 192.168.20.0. Por ser um host remoto, encaminha o pacote ao gateway padrão.',
  },
  {
    id: 'sim8_10',
    topicTag: 'Tabelas de Roteamento do Roteador, Rotas Estáticas e Dinâmicas',
    sectionId: 'mod8-sec6',
    difficulty: 'Média',
    statement:
      'Observe a seguinte linha exibida pelo comando show ip route em um roteador Cisco IOS.\n\nO  10.1.1.0 [110/2] via 209.165.200.226, 00:15:32, GigabitEthernet0/0/1\n\nSobre os elementos dessa entrada, assinale a afirmação correta.',
    options: [
      {
        letter: 'A',
        text: 'A rota foi configurada manualmente e possui métrica igual a 110.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A letra O indica OSPF (dinâmica), e 110 é a distância administrativa, não a métrica.',
      },
      {
        letter: 'B',
        text: 'A rota foi aprendida via OSPF com próximo salto em 209.165.200.226.',
      },
      {
        letter: 'C',
        text: 'A rede 10.1.1.0 está diretamente conectada à porta GigabitEthernet0/0/1.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Redes diretamente conectadas exibem código C e não possuem endereço de próximo salto via outro roteador.',
      },
      {
        letter: 'D',
        text: 'O número 2 indica o tempo máximo de vida em minutos antes do descarte.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'O valor 2 após a barra é a métrica (custo) da rota OSPF; o tempo ativo é 00:15:32.',
      },
      {
        letter: 'E',
        text: 'O endereço 209.165.200.226 representa o gateway padrão de último recurso.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Nesta linha específica ele é o próximo salto para a rede 10.1.1.0, e não necessariamente a rota 0.0.0.0/0.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O código O identifica uma rota dinâmica aprendida pelo protocolo OSPF, com distância administrativa 110, métrica 2 e endereço do próximo salto (next-hop) 209.165.200.226, alcançável via GigabitEthernet0/0/1.',
  },
  {
    id: 'sim8_11',
    topicTag: 'Pacote IPv6 e Comparativo com IPv4',
    sectionId: 'mod8-sec3',
    difficulty: 'Média',
    statement:
      'Ao estudar a simplificação do cabeçalho IPv6 em relação ao IPv4, um técnico concluiu que o cabeçalho base IPv6 ocuparia menos bytes que o do IPv4.\n\nSobre essa afirmação, assinale a análise tecnicamente correta.',
    options: [
      {
        letter: 'A',
        text: 'Está correta, pois o IPv6 reduziu o cabeçalho base para apenas 16 bytes.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: '16 bytes é o tamanho de um único endereço IPv6 (128 bits), não do cabeçalho base inteiro.',
      },
      {
        letter: 'B',
        text: 'Está correta, pois a remoção do campo IHL fez o cabeçalho cair para 12 bytes.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Somente os dois endereços IPv6 (origem e destino) já somam 32 bytes dentro do cabeçalho base.',
      },
      {
        letter: 'C',
        text: 'Está incorreta, pois o cabeçalho IPv6 varia entre 40 e 120 bytes fixos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Existe contradição técnica: o cabeçalho base IPv6 é fixo em exatamente 40 bytes, sem opções embutidas.',
      },
      {
        letter: 'D',
        text: 'Está incorreta, pois o IPv6 manteve exatamente os mesmos 12 campos do IPv4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O IPv6 simplificou o cabeçalho base para apenas 8 campos, removendo IHL, checksum e campos de fragmentação.',
      },
      {
        letter: 'E',
        text: 'Está incorreta, pois tem 40 bytes fixos e simplifica pela redução de campos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O cabeçalho base IPv6 tem 40 bytes fixos — o dobro dos 20 bytes mínimos do IPv4 — porque seus dois endereços de 128 bits somam 32 bytes. Sua eficiência vem do tamanho fixo e do menor número de campos (apenas 8).',
  },
  {
    id: 'sim8_12',
    topicTag: 'Processo de Roteamento e Encaminhamento entre Roteadores',
    sectionId: 'mod8-sec5',
    difficulty: 'Fácil',
    statement:
      'Um roteador Cisco recebeu um pacote IPv4 destinado a um host que **NÃO** corresponde a nenhuma rota específica da tabela e também **NÃO** há rota padrão configurada.\n\nNessa situação, a ação executada pelo roteador será:',
    options: [
      {
        letter: 'A',
        text: 'Descartar o pacote por ausência de caminho conhecido na tabela.',
      },
      {
        letter: 'B',
        text: 'Inundar o pacote por todas as interfaces ativas exceto a de entrada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Flooding de quadros desconhecidos é comportamento de switches L2, nunca de roteadores L3.',
      },
      {
        letter: 'C',
        text: 'Devolver o pacote ao switch de origem pedindo alteração do IP destino.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O roteador não solicita reendereçamento do pacote ao switch de acesso em caso de rota inexistente.',
      },
      {
        letter: 'D',
        text: 'Armazenar o pacote indefinidamente até um novo protocolo subir.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Roteadores não retêm pacotes indefinidamente aguardando convergência futura de rotas.',
      },
      {
        letter: 'E',
        text: 'Converter automaticamente o destino para o endereço de broadcast local.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'O roteador nunca altera o destino de um pacote unicast remoto para broadcast local.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Quando nenhuma rota específica corresponde ao destino e inexiste uma rota padrão (0.0.0.0/0), o roteador não tem para onde encaminhar o tráfego e descarta o pacote (podendo enviar ICMP Destination Unreachable).',
  },
  {
    id: 'sim8_13',
    topicTag: 'Tabelas de Roteamento do Roteador, Rotas Estáticas e Dinâmicas',
    sectionId: 'mod8-sec6',
    difficulty: 'Difícil',
    statement:
      'Uma empresa opera uma matriz e doze filiais interligadas em malha parcial, exigindo adaptação automática a falhas de link e saída centralizada para a Internet.\n\nA estratégia de roteamento mais adequada a esse ambiente corporativo é:',
    options: [
      {
        letter: 'A',
        text: 'Configurar apenas rotas estáticas em todos os roteadores para garantir failover.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Rotas estáticas não oferecem failover automático sem intervenção manual ou mecanismos adicionais.',
      },
      {
        letter: 'B',
        text: 'Desativar as tabelas de roteamento e deixar os switches decidirem os saltos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Switches de camada 2 não substituem roteadores na interligação de múltiplas sub-redes em malha.',
      },
      {
        letter: 'C',
        text: 'Remover a rota padrão da borda para evitar loops em protocolos dinâmicos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Sem rota padrão ou rotas completas da Internet, a empresa perde conectividade com redes externas.',
      },
      {
        letter: 'D',
        text: 'Combinar roteamento dinâmico interno com rota estática padrão na borda.',
      },
      {
        letter: 'E',
        text: 'Usar apenas entradas de código L para encaminhar tráfego entre as filiais.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Entradas L identificam somente o IP /32 das interfaces locais do próprio roteador, não redes remotas.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Em redes médias e grandes com redundância, a prática recomendada combina um protocolo de roteamento dinâmico (ex.: OSPF) para descoberta e convergência automática com uma rota estática padrão na borda voltada ao provedor.',
  },
  {
    id: 'sim8_14',
    topicTag: 'Estrutura e Campos do Pacote IPv4',
    sectionId: 'mod8-sec2',
    difficulty: 'Média',
    statement:
      'No planejamento de uma rede convergente com voz sobre IP (VoIP) e transferência de arquivos, o administrador precisa marcar pacotes para priorização na fila dos roteadores.\n\nOs campos dedicados à Qualidade de Serviço (QoS) no cabeçalho IPv4 e no cabeçalho IPv6 são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'IHL no IPv4 e Próximo Cabeçalho no IPv6.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'IHL mede o comprimento do cabeçalho IPv4 e Próximo Cabeçalho aponta para a camada superior.',
      },
      {
        letter: 'B',
        text: 'TTL no IPv4 e Rótulo de Fluxo no IPv6.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'TTL previne loops no IPv4; Rótulo de Fluxo auxilia tratamento uniforme no IPv6, mas não é o par direto do DiffServ.',
      },
      {
        letter: 'C',
        text: 'DiffServ no IPv4 e Classe de Tráfego no IPv6.',
      },
      {
        letter: 'D',
        text: 'Protocolo no IPv4 e Limite de Saltos no IPv6.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Protocolo identifica a PDU superior e Limite de Saltos substitui o TTL para controle de loops.',
      },
      {
        letter: 'E',
        text: 'Header Checksum no IPv4 e Tamanho da Carga Útil no IPv6.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Checksum verifica integridade do cabeçalho e Tamanho da Carga Útil informa apenas os bytes do payload.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O campo DiffServ (8 bits, antigo ToS) no IPv4 tem como equivalente direto no IPv6 o campo Classe de Tráfego (Traffic Class, 8 bits), ambos empregados para classificação e priorização de QoS.',
  },
  {
    id: 'sim8_15',
    topicTag: 'Processo de Roteamento e Encaminhamento entre Roteadores',
    sectionId: 'mod8-sec5',
    difficulty: 'Média',
    statement:
      'Ao encaminhar um pacote IPv6 destinado ao prefixo 2001:db8:acad:1::10, um roteador encontra três entradas válidas em sua tabela de roteamento.\n\nConsidere as entradas abaixo.\n\nRota 1 — 2001:db8::/32\nRota 2 — 2001:db8:acad::/48\nRota 3 — 2001:db8:acad:1::/64\n\nO roteador selecionará qual entrada para encaminhar o pacote?',
    options: [
      {
        letter: 'A',
        text: 'Rota 1, pois seu prefixo menor agiliza a leitura na memória.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A rota /32 é a menos específica entre as três; o roteador prioriza o maior prefixo correspondente.',
      },
      {
        letter: 'B',
        text: 'Rota 3, pois possui o maior comprimento de prefixo correspondente.',
      },
      {
        letter: 'C',
        text: 'Rota 2, pois o prefixo /48 é padrão obrigatório para roteadores.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Não existe obrigação de preferir /48; a regra universal é sempre escolher o prefixo mais longo (/64).',
      },
      {
        letter: 'D',
        text: 'Nenhuma delas, pois todas deveriam possuir o mesmo prefixo /128.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Rotas de sub-rede normalmente usam prefixos menores que /128; /128 identifica apenas um único endereço host.',
      },
      {
        letter: 'E',
        text: 'Rota 1 e Rota 2 simultaneamente por meio de multicast local.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O endereço destino é unicast e não há envio simultâneo por rotas agregadas menos específicas.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A mesma regra de correspondência mais longa (longest prefix match) do IPv4 se aplica ao IPv6: entre /32, /48 e /64, o roteador seleciona a Rota 3 (/64), por apresentar a correspondência mais específica.',
  },
];
