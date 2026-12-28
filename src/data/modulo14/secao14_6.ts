import type { LessonSection } from '../../types/course';
import { questoes14_6 } from './questoes/q14_6';

export const secao14_6: LessonSection = {
  id: 'mod14-sec6',
  numero: '14.6',
  titulo: 'Controle de Fluxo, MSS, Congestionamento e Operação UDP',
  tempoLeituraMin: 8,
  palavrasChave: [
    'controle de fluxo',
    'window size',
    'janela deslizante',
    'mss',
    '1460 bytes',
    'mtu',
    'congestionamento',
    'udp cliente servidor',
  ],
  resumoCurto:
    'Controle de fluxo via Tamanho da Janela (Window Size / Sliding Window), cálculo do MSS em Ethernet (1460 bytes IPv4), prevenção de congestionamento na rede e dinâmica cliente/servidor do UDP.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Transmitir dados com confiabilidade não basta: o TCP também precisa regular a velocidade de envio para não estourar a memória (buffer) do host destinatário nem saturar os enlaces intermediários da rede. Para isso, utiliza dois mecanismos complementares — Controle de Fluxo e Controle de Congestionamento — além de negociar o tamanho máximo de payload por segmento (MSS).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Controle de Fluxo e Tamanho da Janela (Window Size)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O controle de fluxo regula a taxa de transmissão entre remetente e receptor para evitar que um transmissor rápido sobrecarregue o buffer de um receptor mais lento. A cada confirmação enviada, o receptor informa no campo Window Size (Tamanho da Janela) quantos bytes livres possui disponíveis em seu buffer para receber antes de precisar emitir uma nova confirmação. Esse mecanismo dinâmico é conhecido como janela deslizante (Sliding Window).',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em vez de enviar um segmento e ficar ocioso esperando o ACK (o que desperdiçaria grande parte do enlace), o remetente pode transmitir vários segmentos consecutivos até atingir o limite da janela anunciada. Conforme os ACKs chegam confirmando os bytes recebidos, a janela "desliza" para frente, liberando o envio de novos segmentos. Se o buffer do receptor ficar cheio, ele anuncia Window Size = 0, pausando temporariamente a transmissão.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'MSS (Maximum Segment Size) e Relação com a MTU',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O MSS (Tamanho Máximo de Segmento) define a quantidade máxima de dados da Camada de Aplicação (payload) que pode ser transportada dentro de um único segmento TCP, excluindo os cabeçalhos TCP e IP. O valor típico do MSS em redes Ethernet é derivado diretamente da MTU padrão (1.500 bytes), subtraindo-se os cabeçalhos das camadas 3 e 4 para evitar fragmentação IP nos roteadores.',
    },
    {
      tipo: 'codigo',
      titulo: 'Cálculo do MSS em Ethernet Padrão (MTU = 1.500 bytes) e Exemplo de Janela',
      linguagem: 'text',
      codigo:
        '1) Cálculo do MSS sobre IPv4 (sem opções):\n' +
        '   MTU Ethernet padrão     = 1.500 bytes\n' +
        '   (-) Cabeçalho IPv4      =    20 bytes\n' +
        '   (-) Cabeçalho TCP       =    20 bytes\n' +
        '   -------------------------------------\n' +
        '   MSS (dados de aplicação)= 1.460 bytes\n\n' +
        '2) Cálculo do MSS sobre IPv6 (sem cabeçalhos de extensão):\n' +
        '   MTU Ethernet padrão     = 1.500 bytes\n' +
        '   (-) Cabeçalho IPv6      =    40 bytes\n' +
        '   (-) Cabeçalho TCP       =    20 bytes\n' +
        '   -------------------------------------\n' +
        '   MSS (dados de aplicação)= 1.440 bytes\n\n' +
        '3) Exemplo de Janela Deslizante (Window Size = 10.000 bytes, MSS = 1.460 bytes):\n' +
        '   Host A envia Segmento 1 (SEQ=1,    1.460 bytes) -> janela restante: 8.540 bytes\n' +
        '   Host A envia Segmento 2 (SEQ=1461, 1.460 bytes) -> janela restante: 7.080 bytes\n' +
        '   Host B responde ACK=2921, Window=10.000         -> janela desliza e continua!',
      observacao:
        'O MSS é anunciado por cada host como uma opção TCP durante o Three-Way Handshake.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Prevenção e Controle de Congestionamento',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando roteadores e enlaces intermediários ficam sobrecarregados, ocorrem descartes de pacotes e aumento de atraso. O TCP interpreta timeouts de retransmissão e ACKs duplicados como indícios de congestionamento na rede. Em resposta, ele reduz a quantidade de bytes transmitidos sem confirmação (diminuindo a taxa de envio efetiva) para aliviar os roteadores intermediários; à medida que os segmentos voltam a ser confirmados sem perdas, o TCP aumenta gradualmente a taxa novamente.',
    },
    {
      tipo: 'tabela',
      legenda: 'Diferença fundamental entre Controle de Fluxo e Controle de Congestionamento no TCP',
      cabecalhos: ['Critério', 'Controle de Fluxo', 'Controle de Congestionamento'],
      linhas: [
        ['Quem é protegido', 'O buffer de recepção do host de destino', 'Os roteadores e enlaces intermediários da rede'],
        ['Escopo', 'Fim a fim (remetente <-> receptor)', 'Rede inteira (evitar colapso por sobrecarga nos enlaces)'],
        ['Sinalização principal', 'Campo Window Size (rwnd) explícito no cabeçalho TCP do receptor', 'Detecção implícita por perda de segmentos (timeout ou ACKs duplicados)'],
        ['Ação ao detectar limite', 'Remetente limita envio ao valor anunciado pelo receptor (até 0)', 'Remetente reduz sua janela de congestionamento e recupera gradualmente'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comunicação Cliente/Servidor com UDP na Prática',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Na operação UDP, não há handshake, janela deslizante nem controle de congestionamento em Camada 4. Os servidores escutam continuamente em portas bem conhecidas ou registradas (como DNS na porta 53 ou RADIUS na porta 1812). Cada cliente seleciona dinamicamente uma porta de origem efêmera (49152 a 65535) e envia seus datagramas diretamente. Mesmo atendendo centenas de clientes simultâneos na mesma porta de destino, o servidor consegue direcionar cada resposta ao host e processo exatos invertendo os campos de IP e porta recebidos na requisição.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em redes com encapsulamento adicional (como túneis VPN IPSec ou PPPoE em acessos banda larga), a MTU efetiva cai abaixo de 1.500 bytes. Administradores Cisco utilizam o comando ip tcp adjust-mss nas interfaces do roteador para reduzir o MSS negociado no handshake, evitando fragmentação silenciosa e travamentos de páginas HTTPS.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Memorize o valor 1.460 bytes como MSS padrão TCP/IPv4 em redes Ethernet (1.500 - 20 IPv4 - 20 TCP) e não confunda MSS com MTU (1.500 bytes inclui os cabeçalhos IP e TCP). Além disso, saiba distinguir com precisão: Window Size trata de Controle de Fluxo (buffer do receptor), enquanto a redução de taxa após timeouts/perdas trata de Controle de Congestionamento (capacidade da rede).',
    },
  ],
  practiceQuestions: questoes14_6,
};
