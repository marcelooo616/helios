import type { CesgranrioQuestion } from '../../../types/course';

export const questoes12_2: CesgranrioQuestion[] = [
  {
    id: 'q12_2_1',
    topicTag: 'Tipos de Endereços IPv6: Unicast, Multicast e Anycast',
    sectionId: 'mod12-sec2',
    difficulty: 'Fácil',
    statement:
      'Um analista de infraestrutura está configurando uma rede corporativa IPv6 e explica a um novo técnico como os pacotes são entregues a um ou mais destinatários na camada 3.\n\nNo protocolo IPv6, as categorias válidas de endereçamento de destino são:',
    options: [
      {
        letter: 'A',
        text: 'unicast, broadcast e multicast, mantendo o esquema clássico do IPv4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O IPv6 eliminou completamente o endereço de broadcast, substituindo-o por grupos multicast.',
      },
      {
        letter: 'B',
        text: 'unicast, multicast e anycast, inexistindo endereços de broadcast.',
      },
      {
        letter: 'C',
        text: 'unicast, broadcast e anycast, substituindo grupos multicast por túneis.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Multicast é um pilar central do IPv6 (prefixo FF00::/8), enquanto o broadcast deixou de existir.',
      },
      {
        letter: 'D',
        text: 'apenas unicast e broadcast, já que anycast pertence exclusivamente à camada 2.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Anycast é um conceito de camada 3 no IPv6 (endereço unicast atribuído a múltiplos nós roteados).',
      },
      {
        letter: 'E',
        text: 'multicast e geocast, eliminando a necessidade de endereços unicast individuais.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Unicast continua obrigatório para identificar interfaces individuais e servir como origem de pacotes.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O IPv6 define exatamente três tipos de endereços: Unicast (uma única interface), Multicast (grupo de interfaces) e Anycast (um endereço unicast compartilhado entregue ao nó topologicamente mais próximo). Não existe broadcast no IPv6.',
  },
  {
    id: 'q12_2_2',
    topicTag: 'Tipos de Endereços IPv6: Unicast, Multicast e Anycast',
    sectionId: 'mod12-sec2',
    difficulty: 'Média',
    statement:
      'Durante o inventário de sub-redes de uma planta industrial isolada sem acesso à internet, o arquiteto avalia o uso de endereços Unicast Locais Exclusivos (ULA) em vez de Link-Local (LLA) ou Global Unicast (GUA).\n\nSobre o endereço ULA no IPv6, assinale a afirmativa correta.',
    options: [
      {
        letter: 'A',
        text: 'É alocado no prefixo 2000::/3 e roteado globalmente pelos provedores de internet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O prefixo 2000::/3 pertence ao endereço GUA (Global Unicast Address), não ao ULA.',
      },
      {
        letter: 'B',
        text: 'Inicia em FE80::/10 e tem validade restrita a um único segmento de enlace local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O prefixo FE80::/10 identifica o endereço Link-Local (LLA), que não atravessa roteadores.',
      },
      {
        letter: 'C',
        text: 'É obrigatório em toda interface IPv6 ativa e serve para testes de loopback local.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A obrigatoriedade pertence ao LLA e o teste de loopback local pertence ao endereço ::1/128.',
      },
      {
        letter: 'D',
        text: 'Usa o prefixo FC00::/7 para comunicação interna sem objetivo de tradução NAT.',
      },
      {
        letter: 'E',
        text: 'Substitui o prefixo FF00::/8 para entregar tráfego de controle a todos os nós.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O prefixo FF00::/8 refere-se ao tráfego multicast; o ULA é um endereço unicast para redes internas.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Os endereços ULA (RFC 4193) utilizam o intervalo FC00::/7 (FC00:: a FDFF::), não são roteáveis na internet e atendem dispositivos internos entre sites da organização, sem a finalidade de sofrer tradução NAT para endereços GUA.',
  },
  {
    id: 'q12_2_3',
    topicTag: 'Tipos de Endereços IPv6: Unicast, Multicast e Anycast',
    sectionId: 'mod12-sec2',
    difficulty: 'Média',
    statement:
      'A equipe de planejamento de endereçamento de um provedor analisa os blocos atualmente reservados pela IANA para atribuição de endereços GUA (Global Unicast Address) aos clientes corporativos.\n\nConsiderando o prefixo atualmente alocado para GUAs IPv6, a afirmação **INCORRETA** é:',
    options: [
      {
        letter: 'A',
        text: 'Os GUAs atuais iniciam com 001 nos três primeiros bits, equivalendo à metade do espaço IPv6.',
      },
      {
        letter: 'B',
        text: 'O intervalo hexadecimal alocado para GUAs vai de 2000:: até 3fff:ffff:ffff:ffff:ffff:ffff:ffff:ffff.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: o primeiro hexteto com os 3 primeiros bits iguais a 001 cobre exatamente de 2000 a 3fff.',
      },
      {
        letter: 'C',
        text: 'O GUA é globalmente exclusivo e roteável na internet, desempenhando papel análogo ao IPv4 público.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta sobre a característica de roteabilidade global dos endereços GUA.',
      },
      {
        letter: 'D',
        text: 'A divisão hierárquica típica separa prefixo de roteamento global, ID de sub-rede e ID de interface.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta sobre a anatomia padrão de um endereço unicast global IPv6.',
      },
      {
        letter: 'E',
        text: 'O tamanho recomendado para sub-redes LAN com GUA é /64, reservando 64 bits à interface.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Afirmação correta: o padrão /64 reserva exatamente 64 bits para o identificador de interface.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Com 3 bits fixos (001, prefixo 2000::/3), existem 2^3 = 8 fatias iguais no espaço IPv6 total. Portanto, os GUAs atualmente alocados correspondem a exatamente 1/8 (12,5%) do espaço total, e não à metade (50%).',
  },
];
