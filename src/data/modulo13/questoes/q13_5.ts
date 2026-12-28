import type { CesgranrioQuestion } from '../../../types/course';

export const questoes13_5: CesgranrioQuestion[] = [
  {
    id: 'q13_5_1',
    topicTag: 'Rastreamento de Rota com Traceroute e Tracert',
    sectionId: 'mod13-sec5',
    difficulty: 'Fácil',
    statement:
      'Durante o diagnóstico de lentidão entre a matriz e uma filial, um técnico precisa descobrir a lista de roteadores intermediários percorridos pelos pacotes e o tempo médio de resposta em cada salto.\n\nO mecanismo central utilizado pelo traceroute e pelo tracert para revelar cada roteador ao longo do caminho consiste em:',
    options: [
      {
        letter: 'A',
        text: 'Incrementar o TTL ou Hop Limit a partir de 1 e coletar avisos Time Exceeded.',
      },
      {
        letter: 'B',
        text: 'Enviar quadros Ethernet em broadcast perguntando o endereço de cada roteador.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Quadros broadcast não atravessam roteadores e não mapeiam múltiplos saltos de camada 3.',
      },
      {
        letter: 'C',
        text: 'Copiar as tabelas de roteamento completas via SNMP em cada enlace do trajeto.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O utilitário não utiliza SNMP nem exige credenciais administrativas nos roteadores intermediários.',
      },
      {
        letter: 'D',
        text: 'Fixar o TTL em 255 desde a primeira sonda e decrementá-lo manualmente na origem.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inicia-se com TTL = 1 e incrementa-se a cada rodada, e não decrescendo a partir de 255.',
      },
      {
        letter: 'E',
        text: 'Forçar uma sessão TCP com handshake de três vias em cada salto intermediário.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O tracert Windows usa ICMP e o traceroute Cisco/Linux usa UDP por padrão, sem abrir sessões TCP.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O traceroute/tracert envia sondas começando com TTL (IPv4) ou Hop Limit (IPv6) igual a 1 e incrementa o valor em 1 a cada rodada. Cada roteador onde o contador zera devolve ICMP Time Exceeded, revelando seu endereço e o RTT.',
  },
  {
    id: 'q13_5_2',
    topicTag: 'Rastreamento de Rota com Traceroute e Tracert',
    sectionId: 'mod13-sec5',
    difficulty: 'Média',
    statement:
      'Ao executar o comando tracert 192.168.30.1 em um terminal Windows, o analista obtém a saída abaixo:\n\n1    1 ms    1 ms    1 ms   192.168.10.254\n2    4 ms    *       5 ms   10.0.12.2\n3    *       *       *      Esgotado o tempo limite do pedido.\n4    8 ms    7 ms    8 ms   192.168.30.1\n\nA interpretação técnica mais adequada para o resultado observado no salto 3 é que:',
    options: [
      {
        letter: 'A',
        text: 'O enlace físico entre os saltos 2 e 4 foi totalmente rompido durante o teste.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Como o salto 4 respondeu normalmente, os pacotes conseguiram atravessar o salto 3 até o destino.',
      },
      {
        letter: 'B',
        text: 'O destino 192.168.30.1 está desligado e impediu a resposta do roteador anterior.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O destino 192.168.30.1 respondeu com sucesso em todas as três sondagens no salto 4.',
      },
      {
        letter: 'C',
        text: 'O roteador do salto 3 não retornou as sondagens dentro do timeout configurado.',
      },
      {
        letter: 'D',
        text: 'O comando atingiu o limite máximo padrão de 3 saltos antes de concluir a rota.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O limite máximo padrão do tracert é de 30 saltos, e não 3 saltos.',
      },
      {
        letter: 'E',
        text: 'A resolução DNS do nome local falhou e apagou permanentemente os endereços IP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A falha de DNS impediria apenas exibir o hostname textual, sem gerar timeout ou asteriscos no salto.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Três asteriscos (* * *) em um salto intermediário seguidos de resposta normal no destino indicam apenas que aquele roteador não devolveu as mensagens ICMP esperadas dentro do timeout (por filtragem, rate limiting ou política de segurança), sem interromper o tráfego.',
  },
  {
    id: 'q13_5_3',
    topicTag: 'Rastreamento de Rota com Traceroute e Tracert',
    sectionId: 'mod13-sec5',
    difficulty: 'Difícil',
    statement:
      'Um engenheiro de redes compara capturas de pacotes de dois comandos executados contra o mesmo servidor IPv4: tracert a partir de um host Windows e traceroute a partir de um roteador Cisco IOS.\n\nConsiderando o comportamento padrão de ambas as ferramentas, a diferença correta entre as sondas enviadas e a mensagem devolvida pelo destino final é:',
    options: [
      {
        letter: 'A',
        text: 'Windows usa UDP em portas altas (Time Exceeded final); Cisco usa TCP SYN (SYN-ACK final).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O Windows não usa UDP por padrão e o Cisco IOS não usa TCP SYN por padrão no traceroute.',
      },
      {
        letter: 'B',
        text: 'Ambos usam apenas ICMP Echo Request e encerram ao receber Port Unreachable do destino.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Apenas o tracert Windows usa ICMP Echo Request por padrão, e sua resposta final é Echo Reply, não Port Unreachable.',
      },
      {
        letter: 'C',
        text: 'Windows usa UDP (Echo Reply final); Cisco usa ICMP Echo Request (Port Unreachable final).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte completamente as sondas padrão e as respostas finais entre Windows e Cisco IOS.',
      },
      {
        letter: 'D',
        text: 'Ambos enviam sondas com limite máximo padrão de 16 saltos até receberem ICMP Redirect.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O limite máximo padrão é 30 saltos (não 16), e o encerramento não ocorre com ICMP Redirect.',
      },
      {
        letter: 'E',
        text: 'Windows usa ICMP Echo Request (Echo Reply final); Cisco usa UDP (Port Unreachable final).',
      },
    ],
    correctLetter: 'E',
    justification:
      'Por padrão, o tracert no Windows envia sondas ICMP Echo Request e encerra ao receber ICMP Echo Reply do destino. Já o traceroute no Cisco IOS (e Linux) envia datagramas UDP para portas altas (33434+) e encerra quando o destino retorna ICMP Port Unreachable (Type 3, Code 3).',
  },
];
