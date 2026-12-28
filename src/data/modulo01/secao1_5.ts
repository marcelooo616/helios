import type { LessonSection } from '../../types/course';

export const secao1_5: LessonSection = {
  id: 'mod1-sec5',
  numero: '1.5',
  titulo: 'Conexões com a Internet e Redes Convergentes',
  tempoLeituraMin: 6,
  palavrasChave: [
    'soho',
    'cabo',
    'dsl',
    'dial-up',
    'sla',
    'e1',
    'metro ethernet',
    'sdsl',
    'satelite',
    'redes convergentes',
    'qos',
  ],
  resumoCurto:
    'Modalidades de acesso residencial/SOHO vs. corporativo (SLA e simetria) e o conceito de redes convergentes.',
  blocos: [
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Acesso Corporativo vs. Residencial (SOHO)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Residencial / SOHO',
          texto:
            'Cabo (TV a cabo), DSL (linha telefônica), Rede Celular (4G/5G), Satélite (áreas remotas) e Dial-up (discada via modem — legada, cai apenas como conceito histórico em provas).',
        },
        {
          rotulo: 'Corporativo (Foco do Mercado)',
          texto: 'Exige alta disponibilidade, banda simétrica (upload = download) e SLA garantido:',
        },
      ],
    },
    {
      tipo: 'lista',
      titulo: 'Principais conexões corporativas',
      itens: [
        {
          rotulo: 'Links Dedicados Privados',
          texto:
            'Circuitos exclusivos para interligar matriz e filiais (ex: linhas E1 legadas e links dedicados de fibra óptica).',
        },
        {
          rotulo: 'Ethernet WAN (Metro Ethernet)',
          texto: 'Estende o padrão Ethernet da LAN para a WAN com alta capacidade.',
        },
        {
          rotulo: 'DSL Empresarial (SDSL)',
          texto: 'Versão simétrica do DSL.',
        },
        {
          rotulo: 'Satélite Corporativo',
          texto:
            'Usado como link de backup (contingência) ou em unidades remotas (como plataformas de petróleo e áreas rurais).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Redes Convergentes',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Uma rede convergente transporta múltiplos serviços — dados, voz (VoIP) e vídeo — sobre a mesma infraestrutura física e usando um conjunto comum de protocolos e regras. Isso reduz drasticamente o custo de manutenção, mas exige controle rigoroso de priorização de tráfego (QoS).',
    },
  ],
  practiceQuestions: [],
};
