import type { CesgranrioQuestion } from '../../../types/course';

export const questoes13_4: CesgranrioQuestion[] = [
  {
    id: 'q13_4_1',
    topicTag: 'Testes de Conectividade com o Utilitário Ping',
    sectionId: 'mod13-sec4',
    difficulty: 'Fácil',
    statement:
      'Um analista de suporte executa o comando ping para o endereço 127.0.0.1 em uma estação Windows e obtém 4 respostas bem-sucedidas com tempo inferior a 1 ms e 0% de perda.\n\nO resultado positivo desse teste comprova diretamente que:',
    options: [
      {
        letter: 'A',
        text: 'O cabo de rede está íntegro e conectado corretamente à porta ativa do switch.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O teste de loopback não envia pacotes pela interface física; ele permanece interno ao sistema operacional.',
      },
      {
        letter: 'B',
        text: 'O gateway padrão da sub-rede local está ativo e respondendo a requisições.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Para testar o gateway padrão, é necessário executar ping para o endereço IP do roteador, não para 127.0.0.1.',
      },
      {
        letter: 'C',
        text: 'O servidor DNS corporativo está resolvendo nomes externos normalmente.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ping por IP de loopback não envolve consultas DNS nem comunicação com servidores externos.',
      },
      {
        letter: 'D',
        text: 'As rotas estáticas do roteador de borda encaminham tráfego à internet.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O sucesso em loopback não verifica tabelas de roteamento nem conectividade para redes remotas.',
      },
      {
        letter: 'E',
        text: 'A pilha interna de protocolos TCP/IP do próprio host está operacional.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O ping ao endereço de loopback (127.0.0.1 no IPv4 ou ::1 no IPv6) valida apenas o funcionamento interno da pilha TCP/IP do sistema operacional local, sem testar enlaces físicos ou dispositivos externos.',
  },
  {
    id: 'q13_4_2',
    topicTag: 'Testes de Conectividade com o Utilitário Ping',
    sectionId: 'mod13-sec4',
    difficulty: 'Média',
    statement:
      'No console de um roteador Cisco recém-inicializado, o técnico executa o primeiro ping para um host recém-conectado na mesma LAN e observa a saída exibindo exatamente a sequência .!!!! (taxa de sucesso de 80%).\n\nA explicação técnica mais comum para a perda apenas do primeiro pacote nesse cenário é:',
    options: [
      {
        letter: 'A',
        text: 'Corrupção permanente da interface Ethernet e necessidade de troca de hardware.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Os quatro pacotes subsequentes foram recebidos com sucesso, descartando defeito permanente no hardware.',
      },
      {
        letter: 'B',
        text: 'Tempo gasto na resolução de endereço de camada 2 via ARP ou NDP antes do envio.',
      },
      {
        letter: 'C',
        text: 'Expiração intencional do campo TTL no primeiro pacote de cada sessão ICMP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O ping não reduz propositalmente o TTL do primeiro pacote; essa técnica pertence ao traceroute.',
      },
      {
        letter: 'D',
        text: 'Bloqueio definitivo do protocolo ICMP aplicado por uma ACL de borda na LAN.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Uma ACL bloqueando ICMP descartaria todos os 5 pacotes (.....), e não apenas o primeiro.',
      },
      {
        letter: 'E',
        text: 'Erro de sintaxe no comando ping que descartou o primeiro Echo Reply recebido.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Se houvesse erro de sintaxe, o Cisco IOS rejeitaria o comando antes mesmo de disparar qualquer pacote.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Quando o host ainda não possui o mapeamento IP-para-MAC em cache, precisa executar ARP (IPv4) ou NDP NS/NA (IPv6) antes de transmitir o primeiro Echo Request. Esse tempo extra frequentemente provoca timeout do primeiro pacote (.!!!!).',
  },
  {
    id: 'q13_4_3',
    topicTag: 'Testes de Conectividade com o Utilitário Ping',
    sectionId: 'mod13-sec4',
    difficulty: 'Média',
    statement:
      'Um analista do NOC verifica a saída de um ping executado em um roteador Cisco IOS e encontra a sequência !U.!&.\n\nConsiderando os símbolos padrão de retorno do comando ping no Cisco IOS, assinale a associação correta.',
    options: [
      {
        letter: 'A',
        text: '! indica timeout; U indica sucesso; . indica TTL excedido; & indica inalcançável.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca os significados de todos os símbolos exibidos pelo utilitário ping do Cisco IOS.',
      },
      {
        letter: 'B',
        text: '! indica sucesso; U indica fragmentação; . indica TTL excedido; & indica timeout.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'No Cisco IOS, fragmentação impossível é representada por M, enquanto U significa destino inalcançável.',
      },
      {
        letter: 'C',
        text: '! indica sucesso; U indica inalcançável; . indica TTL excedido; & indica timeout.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inverte exatamente os dois últimos símbolos: o ponto (.) é timeout e o e comercial (&) é TTL excedido.',
      },
      {
        letter: 'D',
        text: '! indica sucesso; U indica inalcançável; . indica timeout; & indica TTL excedido.',
      },
      {
        letter: 'E',
        text: '! indica sucesso; U indica porta aberta; . indica timeout; & indica Source Quench.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Source Quench no Cisco IOS é exibido pela letra Q, e U significa Destination Unreachable.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Nos códigos oficiais de saída do ping no Cisco IOS: ! = sucesso (Echo Reply), U = Destination Unreachable, . = timeout expirado, & = TTL excedido em trânsito, Q = Source Quench e M = impossível fragmentar.',
  },
];
