import type { LessonSection } from '../../types/course';
import { questoes11_4 } from './questoes/q11_4';

export const secao11_4: LessonSection = {
  id: 'mod11-sec4',
  numero: '11.4',
  titulo: 'Segmentação de Rede e Domínios de Broadcast',
  tempoLeituraMin: 6,
  palavrasChave: [
    'segmentacao',
    'dominio de broadcast',
    'broadcast storm',
    'switch',
    'roteador',
    'arp',
    'dhcp',
    'vlan',
    'seguranca',
    'desempenho',
  ],
  resumoCurto:
    'Definição de domínio de broadcast, comportamento de switches e roteadores frente a quadros broadcast e multicast, impacto de tempestades de broadcast, benefícios e critérios de segmentação.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Diversos protocolos essenciais em redes IPv4 dependem de mensagens enviadas em broadcast ou multicast para operar corretamente — é o caso do ARP (resolução de IPv4 para MAC) e do DHCP (obtenção dinâmica de configuração IP). Embora indispensáveis na rede local, essas transmissões consomem recursos de todos os dispositivos atingidos, tornando indispensável o controle do tamanho do domínio de broadcast.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'O que é um Domínio de Broadcast e quem o Delimita',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Um domínio de broadcast corresponde ao alcance máximo de propagação de um quadro de broadcast (ou multicast local) na rede. Ele é delimitado exclusivamente por dispositivos de Camada 3 (roteadores ou interfaces roteadas de switches Layer 3). Switches de Camada 2 não bloqueiam broadcasts dentro de uma mesma VLAN.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo de comportamento entre Switch (Camada 2) e Roteador (Camada 3)',
      cabecalhos: ['Aspecto', 'Switch Ethernet (Camada 2)', 'Roteador (Camada 3)'],
      linhas: [
        ['Quadros Broadcast (FF-FF-FF-FF-FF-FF)', 'Propaga em todas as portas da VLAN, exceto na porta de entrada', 'Bloqueia e não encaminha para outras interfaces'],
        ['Quadros Multicast locais', 'Inunda nas portas da VLAN (salvo IGMP Snooping)', 'Não propaga tráfego link-local (224.0.0.0/24)'],
        ['Domínios de colisão', 'Separa (cada porta é um domínio de colisão)', 'Separa (cada interface é um domínio de colisão)'],
        ['Domínios de broadcast', 'Não separa por padrão (separa apenas ao criar VLANs distintas)', 'Separa (cada interface pertence a um domínio de broadcast próprio)'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Riscos de Domínios Extensos e Tempestade de Broadcast',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Consumo excessivo de banda e CPU',
          texto:
            'Quanto mais hosts coexistem no mesmo domínio, maior o volume de solicitações ARP, anúncios e descobertas que interrompem simultaneamente o processamento de todas as placas de rede.',
        },
        {
          rotulo: 'Tempestade de broadcast (broadcast storm)',
          texto:
            'Tráfego excessivo ou descontrolado de pacotes broadcast e multicast (agravado em redes grandes ou com loops de Camada 2) que satura os links, eleva a latência e pode derrubar a conectividade de todo o segmento.',
        },
        {
          rotulo: 'Exemplo prático de segmentação',
          texto:
            'Em uma rede corporativa 172.16.0.0 com 400 usuários em uma única LAN, o administrador divide o espaço em duas sub-redes de 200 usuários conectadas a interfaces distintas do roteador. A partir daí, um broadcast originado na LAN 1 deixa de atingir os dispositivos da LAN 2.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Razões e Critérios para Segmentar Redes IPv4',
    },
    {
      tipo: 'lista',
      titulo: 'Principais benefícios técnicos e operacionais',
      itens: [
        {
          rotulo: 'Redução do tráfego total e ganho de desempenho',
          texto:
            'Com domínios menores, menos dispositivos recebem e processam pacotes irrelevantes, liberando banda útil e capacidade de processamento.',
        },
        {
          rotulo: 'Implementação de políticas de segurança',
          texto:
            'O roteador ou firewall posicionado entre as sub-redes permite aplicar listas de controle de acesso (ACLs) e regras de inspeção granular entre departamentos e servidores.',
        },
        {
          rotulo: 'Contenção de falhas e tráfego anômalo',
          texto:
            'Um incidente, malware ruidoso ou erro de configuração fica confinado a um número reduzido de dispositivos, facilitando o diagnóstico e preservando o restante da operação.',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Critérios usuais de agrupamento para segmentação de redes',
      cabecalhos: ['Critério', 'Exemplos de Segmentação'],
      linhas: [
        ['Localização geográfica ou física', 'Matriz, filiais, prédios distintos, andares ou salas técnicas'],
        ['Grupo ou departamento organizacional', 'Engenharia, Financeiro, Recursos Humanos, TI e Diretoria'],
        ['Função da rede ou serviço', 'Servidores de banco de dados, DMZ pública, estações de trabalho e backups'],
        ['Tipo de dispositivo', 'Computadores corporativos, telefonia IP (VoIP), câmeras CFTV, sensores IoT e rede Wi-Fi de visitantes'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em campus corporativos modernos, a segmentação é obtida combinando VLANs nos switches de acesso (separando logicamente o tráfego na Camada 2) com um roteador ou switch Layer 3 (realizando o roteamento inter-VLAN). Cada VLAN corresponde diretamente a uma sub-rede IPv4 e a um domínio de broadcast independente.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Não confunda domínio de colisão com domínio de broadcast: um switch com 24 portas em uma única VLAN cria 24 domínios de colisão, mas apenas 1 domínio de broadcast. Já um roteador com 3 interfaces ativas conectadas a switches independentes delimita 3 domínios de broadcast distintos.',
    },
  ],
  practiceQuestions: questoes11_4,
};
