import type { LessonSection } from '../../types/course';

export const secao1_8: LessonSection = {
  id: 'mod1-sec8',
  numero: '1.8',
  titulo: 'Segurança de Rede (Defesa em Profundidade)',
  tempoLeituraMin: 6,
  palavrasChave: [
    'defesa em profundidade',
    'ameacas externas',
    'ameacas internas',
    'zero-day',
    'dos',
    'ddos',
    'edr',
    'firewall',
    'acl',
    'ips',
    'vpn',
  ],
  resumoCurto:
    'Vetores de ameaças externas e internas e controles de proteção por camada (Endpoints, Firewall, ACLs, IPS e VPN).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A segurança deve ser aplicada em múltiplas camadas — nenhuma ferramenta isolada protege uma rede corporativa.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Vetores de Ameaça',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Ameaças Externas',
          texto:
            'Vírus, worms, spywares, ataques de dia zero (zero-day — exploram falhas ainda sem correção), ataques de negação de serviço (DoS/DDoS — afetam a Disponibilidade), interceptação/roubo de dados e roubo de identidade.',
        },
        {
          rotulo: 'Ameaças Internas',
          texto:
            'Dispositivos perdidos ou roubados, erros acidentais de funcionários e colaboradores mal-intencionados. Costumam ter alto impacto porque o agente já está dentro do perímetro da rede.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Soluções de Segurança por Camada',
    },
    {
      tipo: 'lista',
      titulo: 'Endpoints (Dispositivos Finais)',
      itens: [{ texto: 'Antivírus/EDR e firewall local.' }],
    },
    {
      tipo: 'lista',
      titulo: 'Perímetro e Rede Corporativa',
      itens: [
        {
          rotulo: 'Firewall Dedicado',
          texto: 'Bloqueia acessos não autorizados entre zonas de rede.',
        },
        {
          rotulo: 'ACLs (Access Control Lists)',
          texto:
            'Regras configuradas em roteadores/firewalls para permitir ou negar tráfego específico por IP, protocolo ou porta.',
        },
        {
          rotulo: 'IPS (Intrusion Prevention System)',
          texto: 'Identifica e bloqueia ativamente tráfego malicioso em tempo real.',
        },
        {
          rotulo: 'VPN (Virtual Private Network)',
          texto:
            'Cria túneis criptografados para acesso remoto seguro de colaboradores ou interligação de filiais pela Internet.',
        },
      ],
    },
  ],
  practiceQuestions: [],
};
