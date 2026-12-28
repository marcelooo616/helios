import type { LessonSection } from '../../types/course';
import { questoes17_4 } from './questoes/q17_4';

export const secao17_4: LessonSection = {
  id: 'mod17-sec4',
  numero: '17.4',
  titulo: 'Verificação de Conectividade com Ping e Traceroute',
  tempoLeituraMin: 7,
  palavrasChave: [
    'ping',
    'ICMP',
    'Echo Request',
    'Echo Reply',
    'tracert',
    'traceroute',
    'TTL',
    'ping estendido',
    'indicadores IOS',
  ],
  resumoCurto:
    'Uso do comando ping (Windows vs. Cisco IOS), interpretação dos indicadores ICMP (!, ., U), ping estendido e rastreamento de rota com tracert e traceroute.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Independentemente do porte da infraestrutura, verificar a disponibilidade e a conectividade de Camada 3 é rotina diária do analista de redes. As duas ferramentas mais universalmente presentes nos sistemas operacionais e roteadores para essa finalidade são o ping e o traceroute (tracert no Windows), ambos apoiados pelo protocolo ICMP.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'O Comando Ping: Windows versus Cisco IOS',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O comando ping envia mensagens ICMP Echo Request da origem ao destino e aguarda mensagens ICMP Echo Reply, validando a conectividade IP fim a fim e medindo o tempo de ida e volta (RTT — Round-Trip Time) em milissegundos. Testar nos dois sentidos (origem→destino e destino→origem) ajuda a identificar problemas de roteamento assimétrico.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo do comando ping no Windows e no Cisco IOS e indicadores de retorno',
      cabecalhos: ['Ambiente / Indicador', 'Comportamento / Significado', 'Interpretação no Diagnóstico'],
      linhas: [
        ['Windows (padrão)', 'Envia 4 mensagens ICMP Echo Request consecutivas', 'Exibe RTT em ms, TTL e taxa percentual de perda'],
        ['Cisco IOS (padrão)', 'Envia 5 mensagens ICMP Echo Request consecutivas', 'Retorna um caractere indicador para cada pacote enviado'],
        ['! (Exclamação — IOS)', 'Recebimento bem-sucedido de ICMP Echo Reply', 'Confirma conectividade de Camada 3 entre origem e destino'],
        ['. (Ponto — IOS)', 'Tempo de espera expirado (timeout)', 'Indica possível falha no caminho, filtro/firewall ou destino inativo'],
        ['U (Maiúsculo — IOS)', 'ICMP Tipo 3 — Destination Unreachable (Inacessível)', 'Roteador sem rota para o destino ou falha reportada no destino'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Comparativo prático: ping no Windows, ping padrão no IOS e ping estendido no IOS',
      linguagem: 'bash',
      codigo: `# 1. Prompt do Windows (4 pacotes por padrão)
C:\\> ping 10.1.1.10
Disparando 10.1.1.10 com 32 bytes de dados:
Resposta de 10.1.1.10: bytes=32 tempo=4ms TTL=126
Resposta de 10.1.1.10: bytes=32 tempo=3ms TTL=126
Resposta de 10.1.1.10: bytes=32 tempo=4ms TTL=126
Resposta de 10.1.1.10: bytes=32 tempo=3ms TTL=126

# 2. CLI do Cisco IOS (5 pacotes por padrão)
R1# ping 10.1.1.10
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 10.1.1.10, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms

# 3. Ping estendido no Cisco IOS (permite escolher IP/interface de origem)
R1# ping
Protocol [ip]:
Target IP address: 10.1.1.10
Repeat count [5]: 10
Datagram size [100]: 1400
Timeout in seconds [2]:
Extended commands [n]: y
Source address or interface: GigabitEthernet0/0/1`,
      observacao:
        'O ping estendido no Cisco IOS (digitando apenas "ping" no modo privilegiado) é indispensável para testar a conectividade simulando a sub-rede da interface LAN como origem.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Rastreamento de Rota: tracert (Windows) versus traceroute (Cisco IOS)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Enquanto o ping informa se o destino responde ou não, o rastreamento de rota revela cada salto de Camada 3 (roteador) atravessado até o destino, permitindo localizar exatamente em qual ponto do caminho um pacote está sendo descartado ou sofrendo latência elevada.',
    },
    {
      tipo: 'lista',
      titulo: 'Diferenças técnicas entre tracert e traceroute',
      itens: [
        {
          rotulo: 'tracert (Windows)',
          texto:
            'Envia pacotes ICMP Echo Request com o campo TTL (Time to Live) iniciando em 1 e incrementando a cada salto; cada roteador intermediário descarta o pacote ao zerar o TTL e devolve um ICMP Time Exceeded.',
        },
        {
          rotulo: 'traceroute (Cisco IOS / Linux)',
          texto:
            'Envia datagramas UDP para portas altas não utilizadas com TTL crescente; roteadores intermediários retornam ICMP Time Exceeded e o destino final retorna ICMP Port Unreachable.',
        },
        {
          rotulo: 'Asterisco (*)',
          texto:
            'Indica que o roteador daquele salto não respondeu dentro do tempo limite (timeout), o que pode sinalizar perda de pacotes ou um firewall configurado para descartar respostas ICMP.',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Saída de exemplo do comando traceroute no Cisco IOS',
      linguagem: 'bash',
      codigo: `R1# traceroute 10.1.1.10
Type escape sequence to abort.
Tracing the route to 10.1.1.10
  1 192.168.10.1 2 msec 1 msec 1 msec
  2 172.16.0.2 5 msec 4 msec 5 msec
  3 10.1.1.10 8 msec * 9 msec`,
      observacao:
        'Cada salto realiza 3 sondagens por padrão; a exibição de um asterisco (*) representa uma sondagem que excedeu o timeout sem retorno.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Quando o primeiro pacote de um ping no Cisco IOS retorna ponto seguido de quatro exclamações (.!!!!), normalmente não há falha de rede: o primeiro pacote expirou enquanto o roteador aguardava a resolução ARP do próximo salto, e os quatro seguintes já encontraram o endereço MAC no cache.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Cesgranrio cobra frequentemente a tríade de indicadores do ping no IOS (! sucesso, . timeout, U ICMP Tipo 3 inacessível), o número padrão de envios (4 no Windows vs. 5 no Cisco IOS) e a diferença de nome e transporte entre tracert (Windows/ICMP) e traceroute (IOS/UDP).',
    },
  ],
  practiceQuestions: questoes17_4,
};
