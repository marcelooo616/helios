import type { LessonSection } from '../../types/course';

export const secao1_7: LessonSection = {
  id: 'mod1-sec7',
  numero: '1.7',
  titulo: 'Tendências de Rede no Mercado Atual',
  tempoLeituraMin: 5,
  palavrasChave: [
    'computacao em nuvem',
    'cloud',
    'on-premises',
    'byod',
    'vlans',
    'colaboracao online',
    'iot',
    'powerline',
    'wisp',
  ],
  resumoCurto:
    'Cloud Computing, BYOD, colaboração online, IoT, Powerline e banda larga sem fio (WISP).',
  blocos: [
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Computação em Nuvem (Cloud Computing)',
          texto:
            'Permite hospedar servidores, backups e aplicações em data centers remotos sob demanda, reduzindo o custo de manter data centers próprios. No mercado atual, dominar a integração entre rede local (on-premises) e nuvem (AWS, Azure, GCP) é requisito padrão.',
        },
        {
          rotulo: 'BYOD (Bring Your Own Device)',
          texto:
            'Uso de dispositivos pessoais (notebooks, smartphones) na rede corporativa. Aumenta a flexibilidade, mas exige políticas rígidas de segmentação (VLANs separadas) e controle de acesso.',
        },
        {
          rotulo: 'Colaboração Online',
          texto:
            'Ferramentas unificadas de chat, vídeo e compartilhamento (como Webex, Microsoft Teams) que dependem diretamente de QoS e boa largura de banda.',
        },
        {
          rotulo: 'IoT / Dispositivos Inteligentes',
          texto:
            'Lâmpadas, sensores, câmeras e equipamentos industriais conectados via IP. Na prática, exigem redes isoladas por segurança.',
        },
        {
          rotulo: 'Powerline e Banda Larga Sem Fio (WISP)',
          texto:
            'Powerline usa a rede elétrica interna para estender a LAN onde o Wi-Fi não alcança; WISP fornece acesso sem fio via antena externa em áreas rurais. (Importante saber apenas a definição para questões pontuais de prova).',
        },
      ],
    },
  ],
  practiceQuestions: [],
};
