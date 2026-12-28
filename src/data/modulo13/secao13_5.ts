import type { LessonSection } from '../../types/course';
import { questoes13_5 } from './questoes/q13_5';

export const secao13_5: LessonSection = {
  id: 'mod13-sec5',
  numero: '13.5',
  titulo: 'Rastreamento de Rota com Traceroute e Tracert',
  tempoLeituraMin: 7,
  palavrasChave: [
    'traceroute',
    'tracert',
    'ttl',
    'hop limit',
    'time exceeded',
    'salto',
    'asterisco',
    '30 saltos',
    'udp',
    'port unreachable',
  ],
  resumoCurto:
    'Como traceroute e tracert descobrem o caminho salto a salto incrementando TTL/Hop Limit, interpretação do asterisco, limite padrão de 30 saltos e diferenças entre Windows e Cisco IOS/Linux.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Enquanto o ping informa apenas se um destino remoto é alcançável de ponta a ponta e qual é o tempo médio de resposta, ele não revela onde ocorreu uma falha ou lentidão ao longo do caminho. Para mapear todos os roteadores intermediários (saltos) entre origem e destino, utiliza-se o utilitário traceroute (no Cisco IOS, Linux e macOS) ou tracert (no Microsoft Windows).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Lógica de Incremento do TTL e Hop Limit',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O rastreamento de rota explora intencionalmente o campo TTL (IPv4) ou Hop Limit (IPv6) junto com a mensagem ICMP Time Exceeded. A origem dispara pacotes de sondagem com o contador inicialmente ajustado em 1 e o incrementa em 1 unidade a cada rodada, normalmente enviando 3 sondagens por salto para medir o tempo de resposta (RTT) de cada roteador.',
    },
    {
      tipo: 'lista',
      titulo: 'Exemplo passo a passo do rastreamento de 192.168.10.1 até 192.168.30.1',
      ordenada: true,
      itens: [
        {
          rotulo: 'Rodada 1 (TTL = 1)',
          texto:
            'O host 192.168.10.1 envia pacotes com TTL = 1. O primeiro roteador (gateway local) decrementa o TTL para 0, descarta os pacotes e devolve ICMP Time Exceeded à origem. Assim, a origem identifica o endereço IP e o RTT do salto 1.',
        },
        {
          rotulo: 'Rodada 2 (TTL = 2)',
          texto:
            'A origem incrementa o TTL para 2. O primeiro roteador decrementa para 1 e encaminha adiante; o segundo roteador decrementa para 0, descarta e responde com ICMP Time Exceeded, revelando o salto 2.',
        },
        {
          rotulo: 'Rodadas subsequentes (TTL = 3, 4, ...)',
          texto:
            'O processo se repete salto a salto até que os pacotes alcancem o destino 192.168.30.1 (que encerra o rastreamento ao responder diretamente) ou até atingir o limite máximo padrão de 30 saltos.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Diferença de Sondagem entre Windows, Cisco IOS e Linux',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo operacional entre tracert (Windows) e traceroute (Cisco IOS / Linux)',
      cabecalhos: ['Sistema', 'Comando', 'Sondagem Padrão', 'Resposta do Destino Final', 'Limite Padrão'],
      linhas: [
        ['Microsoft Windows', 'tracert', 'ICMP Echo Request', 'ICMP Echo Reply', '30 saltos'],
        ['Cisco IOS / Linux', 'traceroute', 'Datagrama UDP em portas altas (ex.: 33434+)', 'ICMP Port Unreachable (Type 3, Code 3)', '30 saltos'],
        ['IPv6 (Windows)', 'tracert -6 (ou tracert)', 'ICMPv6 Echo Request', 'ICMPv6 Echo Reply', '30 saltos'],
        ['IPv6 (Cisco IOS)', 'traceroute ipv6', 'UDP em portas altas (Hop Limit crescente)', 'ICMPv6 Port Unreachable (Type 1, Code 4)', '30 saltos'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Interpretando Asteriscos (*) e Lentidão no Caminho',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando um roteador intermediário não devolve a resposta esperada dentro do tempo limite (timeout), o utilitário imprime um asterisco (*) no lugar do RTT daquela sondagem. Um único asterisco isolado em um salto pode indicar perda pontual ou limitação de taxa ICMP (rate limiting); uma linha inteira com três asteriscos (* * *) seguida de respostas nos saltos posteriores geralmente aponta que aquele roteador está configurado para descartar ou não responder às sondagens por política de segurança. Já quando todos os saltos a partir de certo ponto retornam apenas * * *, há forte indício de falha de conectividade, rota ausente ou firewall bloqueando o tráfego adiante.',
    },
    {
      tipo: 'codigo',
      titulo: 'Saídas reais de tracert (Windows) e traceroute (Cisco IOS)',
      linguagem: 'text',
      codigo:
        'C:\\> tracert 192.168.30.1\n\nRastreando a rota para 192.168.30.1 com no máximo 30 saltos\n\n  1     1 ms     1 ms     1 ms  192.168.10.254\n  2     4 ms     *        5 ms  10.0.12.2\n  3     *        *        *     Esgotado o tempo limite do pedido.\n  4     8 ms     7 ms     8 ms  192.168.30.1\n\nRastreamento concluído.\n\nR1# traceroute 192.168.30.1\nType escape sequence to abort.\nTracing the route to 192.168.30.1\nVRF info: (vrf in name/id, vrf out name/id)\n  1 10.0.12.2 4 msec 4 msec 4 msec\n  2 192.168.20.2 8 msec 4 msec 8 msec\n  3 192.168.30.1 8 msec 8 msec 8 msec',
      observacao:
        'No exemplo do Windows, o salto 3 exibiu três asteriscos, mas o salto 4 respondeu normalmente, indicando filtragem ou supressão de ICMP no roteador do salto 3 — e não rompimento do link.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'As medições de RTT de um traceroute refletem o tempo de ida e volta até aquele roteador específico. Um RTT elevado apenas em um salto intermediário, seguido de RTTs menores no destino final, normalmente indica que o roteador intermediário despriorizou a geração de respostas ICMP na CPU (control plane), e não que o encaminhamento de dados (data plane) está lento.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Memorize três pontos recorrentes em provas Cesgranrio sobre traceroute/tracert: (1) o mecanismo depende do incremento gradual do TTL (IPv4) ou Hop Limit (IPv6) a partir de 1 e do retorno ICMP Time Exceeded em cada salto intermediário; (2) o asterisco (*) sinaliza pacote perdido ou ausência de resposta dentro do timeout; (3) no Cisco IOS e Linux, o comportamento padrão usa sondagens UDP em portas altas (33434+), encerrando quando o destino responde ICMP Port Unreachable.',
    },
  ],
  practiceQuestions: questoes13_5,
};
