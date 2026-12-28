import type { LessonSection } from '../../types/course';
import { questoes4_6 } from './questoes/q4_6';

export const secao4_6: LessonSection = {
  id: 'mod4-sec6',
  numero: '4.6',
  titulo: 'Meios Sem Fio (Wireless)',
  tempoLeituraMin: 5,
  palavrasChave: [
    'wireless',
    'sem fio',
    'wi-fi',
    '802.11',
    'wlan',
    'bluetooth',
    'wpan',
    'wimax',
    '802.16',
    'zigbee',
    'iot',
    'half-duplex',
    'access point',
  ],
  resumoCurto:
    'Características, limitações críticas e principais padrões IEEE para comunicações sem fio (Wi-Fi, Bluetooth, WiMAX e Zigbee).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Transmitem dados por sinais eletromagnéticos (rádio / micro-ondas), sendo essenciais para mobilidade (smartphones, notebooks e IoT).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Limitações Críticas do Wireless',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Cobertura',
          texto: 'Sinal degrada rapidamente conforme a distância do ponto de acesso aumenta.',
        },
        {
          rotulo: 'Interferência',
          texto:
            'Sensível a telefones sem fio, fornos micro-ondas e obstáculos com água (ex.: aquários).',
        },
        {
          rotulo: 'Segurança',
          texto:
            'O sinal fica exposto no ar — o atacante não precisa de acesso físico ao cabeamento.',
        },
        {
          rotulo: 'Meio Compartilhado (Half-Duplex)',
          texto:
            'A banda é dividida entre todos os usuários conectados ao mesmo Access Point, reduzindo o desempenho conforme mais dispositivos entram.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Padrões Sem Fio (IEEE)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Wi-Fi (IEEE 802.11)',
          texto:
            'Redes locais sem fio (WLAN). Requer um Access Point (AP) (ligado via cabo UTP ao switch) e um adaptador/NIC sem fio no dispositivo cliente.',
        },
        {
          rotulo: 'Bluetooth',
          texto:
            'Rede de área pessoal (WPAN) para curtas distâncias e menor volume de dados entre aparelhos.',
        },
        {
          rotulo: 'WiMAX (IEEE 802.16)',
          texto: 'Tecnologia ponto-multiponto para acesso sem fio em banda larga.',
        },
        {
          rotulo: 'Zigbee',
          texto:
            'Baixa taxa de dados com baixíssimo consumo de energia, amplamente usado em IoT.',
        },
      ],
    },
  ],
  practiceQuestions: questoes4_6,
};
