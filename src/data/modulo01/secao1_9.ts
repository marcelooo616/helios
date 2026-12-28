import type { LessonSection } from '../../types/course';

export const secao1_9: LessonSection = {
  id: 'mod1-sec9',
  numero: '1.9',
  titulo: 'Visão de Carreira e Resumo Estratégico',
  tempoLeituraMin: 4,
  palavrasChave: [
    'ccna',
    'linux',
    'cloud',
    'automacao',
    'devnet',
    'revisao',
    'tia-568',
    'cia',
  ],
  resumoCurto:
    'Posicionamento profissional em infraestrutura (CCNA, Linux, Cloud e Automação) e checklist de revisão rápida do Módulo 1.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'No mercado de infraestrutura atual, o conhecimento de base do CCNA (roteamento, switching, segurança IP, wireless e automação) é o alicerce técnico. Profissionais que combinam essa base de redes com Linux, Cloud e Automação (como a trilha DevNet) se destacam tanto na iniciativa privada quanto em concursos de alto nível.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Checklist de Revisão Rápida (O que não pode esquecer)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          texto:
            'Topologia Física = onde está (rack, sala, cabo) | Topologia Lógica = como comunica (IP, interface, rede).',
        },
        {
          texto:
            'LAN = área pequena (até ~100m no par trançado TIA-568), alta velocidade, gestão própria | WAN = área ampla, gerida por ISP.',
        },
        {
          texto:
            'Intranet = só internos | Extranet = parceiros externos autorizados | Internet = público geral.',
        },
        {
          texto:
            '4 Pilares: Tolerância a Falhas (redundância + comutação por pacotes), Escalabilidade (padrões abertos), QoS (prioridade para voz/vídeo) e Segurança (CIA).',
        },
        {
          texto: 'Defesa Corporativa: Firewall + ACL + IPS + VPN.',
        },
      ],
    },
  ],
  practiceQuestions: [],
};
