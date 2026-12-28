import type { LessonSection } from '../../types/course';
import { questoes6_3 } from './questoes/q6_3';

export const secao6_3: LessonSection = {
  id: 'mod6-sec3',
  numero: '6.3',
  titulo: 'Modos de Comunicação (Half-Duplex e Full-Duplex) e Controle de Acesso ao Meio',
  tempoLeituraMin: 8,
  palavrasChave: [
    'half-duplex',
    'full-duplex',
    'contencao',
    'deterministico',
    'acesso controlado',
    'csma/cd',
    'csma/ca',
    'colisao',
    'backoff',
    'token ring',
    '802.11',
    'hub',
    'switch',
  ],
  resumoCurto:
    'Diferenças entre comunicação half-duplex e full-duplex, necessidade de arbitragem em meios compartilhados e comparação entre CSMA/CD, CSMA/CA e acesso controlado determinístico.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Em enlaces onde dois ou mais dispositivos compartilham o mesmo meio físico, é necessário definir em que sentido o fluxo de dados pode ocorrer em cada instante (modo duplex) e como arbitrar a disputa quando múltiplos nós tentam transmitir ao mesmo tempo (controle de acesso ao meio — função da subcamada MAC).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comunicação Half-Duplex versus Full-Duplex',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre Half-Duplex e Full-Duplex na Camada de Enlace',
      cabecalhos: ['Característica', 'Half-Duplex', 'Full-Duplex'],
      linhas: [
        [
          'Sentido da comunicação',
          'Bidirecional alternada: ou transmite ou recebe em um dado instante.',
          'Bidirecional simultânea: transmite e recebe dados ao mesmo tempo.',
        ],
        [
          'Analogia prática',
          'Rádio comunicador (walkie-talkie): um fala enquanto o outro escuta.',
          'Ligação telefônica: ambos podem falar e ouvir simultaneamente.',
        ],
        [
          'Risco de colisão',
          'Presente em meios compartilhados quando dois nós transmitem juntos.',
          'Eliminado em enlaces ponto a ponto dedicados entre switch e host.',
        ],
        [
          'Onde ocorre',
          'LANs Ethernet legadas (hubs/barramento) e redes sem fio Wi-Fi (IEEE 802.11).',
          'Switches Ethernet modernos com portas dedicadas (padrão corporativo atual).',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Métodos de Controle de Acesso ao Meio',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando múltiplos nós compartilham o meio físico (tipicamente em half-duplex), há duas grandes famílias de métodos de controle de acesso ao meio: métodos baseados em contenção (não determinísticos), em que qualquer nó disputa o canal quando precisa transmitir, e métodos baseados em acesso controlado (determinísticos), em que cada nó recebe uma vez ou janela de tempo definida para transmitir.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo dos mecanismos de controle de acesso ao meio',
      cabecalhos: ['Método', 'Categoria', 'Tecnologia típica', 'Como funciona'],
      linhas: [
        [
          'CSMA/CD (Collision Detection)',
          'Baseado em contenção (não determinístico)',
          'Ethernet legada (half-duplex com hubs)',
          'O host escuta o meio e transmite se estiver livre. Se ocorrer colisão, ambos detectam, param de transmitir, aguardam um tempo aleatório (backoff) e tentam novamente.',
        ],
        [
          'CSMA/CA (Collision Avoidance)',
          'Baseado em contenção (não determinístico)',
          'WLAN Wi-Fi (IEEE 802.11, half-duplex)',
          'Busca prevenir colisões em vez de apenas detectá-las. O nó transmissor inclui informação do tempo de duração da transmissão para que os demais nós saibam que o meio estará ocupado e aguardem.',
        ],
        [
          'Acesso Controlado (ex.: Token)',
          'Determinístico (controlado)',
          'Token Ring e redes legadas ordenadas',
          'Cada host possui um turno ou intervalo de tempo específico (ou posse de um bastão/token) para transmitir, evitando colisões por disputa livre.',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Verificando modo duplex e velocidade em um switch Cisco IOS',
      linguagem: 'text',
      codigo: `Switch# show interfaces FastEthernet0/1
FastEthernet0/1 is up, line protocol is up (connected)
  Hardware is Fast Ethernet, address is 0001.42ab.1201 (bia 0001.42ab.1201)
  MTU 1500 bytes, BW 100000 Kbit/sec, DLY 100 usec,
     reliability 255/255, txload 1/255, rxload 1/255
  Encapsulation ARPA, loopback not set
  Full-duplex, 100Mb/s, media type is 10/100BaseTX
  ...
  0 runts, 0 giants, 0 throttles
  0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored
  0 output errors, 0 collisions, 0 interface resets`,
      observacao:
        'A linha "Full-duplex, 100Mb/s" confirma comunicação bidirecional simultânea, e o contador "0 collisions" comprova ausência de colisões no enlace comutado.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Atenção a uma confusão comum ao estudar switches e Wi-Fi: em redes Ethernet cabeadas modernas com switches, o enlace opera em full-duplex e o CSMA/CD deixa de ser necessário. Já em redes sem fio IEEE 802.11 (Wi-Fi), mesmo em pontos de acesso modernos, o espectro de rádio continua sendo um meio compartilhado half-duplex — por isso o CSMA/CA permanece essencial.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Não confunda a sigla final: CD (Collision Detection) detecta a colisão depois que ela ocorre e aplica espera aleatória — típico de Ethernet legada em half-duplex com hubs. CA (Collision Avoidance) previne a colisão sinalizando a ocupação/duração do meio antes de transmitir — típico de Wi-Fi (IEEE 802.11). Já em redes determinísticas, cada nó transmite apenas na sua vez.',
    },
  ],
  practiceQuestions: questoes6_3,
};
