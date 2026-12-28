import type { LessonSection } from '../../types/course';
import { questoes7_3 } from './questoes/q7_3';

export const secao7_3: LessonSection = {
  id: 'mod7-sec3',
  numero: '7.3',
  titulo: 'Tabela de Endereços MAC e Encaminhamento',
  tempoLeituraMin: 7,
  palavrasChave: [
    'tabela mac',
    'tabela cam',
    'aprendizagem',
    'encaminhamento',
    'filtragem',
    'inundacao',
    'flooding',
    'unicast desconhecido',
    'show mac address-table',
    'envelhecimento',
    '300 segundos',
  ],
  resumoCurto:
    'Funcionamento da tabela CAM/MAC, etapas de aprendizagem (MAC de origem e timer de 5 minutos) e encaminhamento/filtragem (MAC de destino e inundação).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Diferentemente dos hubs legados — que apenas repetiam eletricamente todo sinal recebido para todas as demais portas —, os switches Ethernet tomam decisões inteligentes de encaminhamento na Camada 2. Para isso, cada switch mantém na memória interna uma tabela de endereços MAC, também conhecida como tabela CAM (Content Addressable Memory), que associa cada endereço MAC conhecido à porta física (e VLAN) por onde o dispositivo foi alcançado.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Duas Etapas de Operação do Switch: Aprender e Encaminhar',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando um switch é ligado pela primeira vez, sua tabela MAC encontra-se completamente vazia. A tabela é construída dinamicamente à medida que quadros chegam às portas. Para cada quadro recebido, o switch executa rigorosamente duas ações sequenciais:',
    },
    {
      tipo: 'tabela',
      legenda: 'Etapas lógicas executadas pelo switch para cada quadro recebido',
      cabecalhos: ['Etapa', 'Campo Examinado', 'Ações Realizadas pelo Switch'],
      linhas: [
        [
          '1. Aprendizagem (Learning)',
          'MAC de Origem e Porta de Entrada',
          'Se o MAC de origem não está na tabela, cria nova entrada (MAC + porta) com temporizador padrão de 5 minutos (300 s). Se já existe na mesma porta, renova o timer. Se chegou por porta diferente (dispositivo movido), atualiza a porta da entrada.',
        ],
        [
          '2. Encaminhamento / Filtragem (Forwarding)',
          'MAC de Destino',
          'Consulta a tabela pelo MAC de destino. Se encontrar (unicast conhecido), envia apenas pela porta associada. Se não encontrar (unicast desconhecido) ou se for broadcast/multicast, inunda (flood) por todas as demais portas da VLAN, exceto a porta de entrada.',
        ],
      ],
    },
    {
      tipo: 'lista',
      titulo: 'Regras de tratamento na decisão de encaminhamento',
      itens: [
        {
          rotulo: 'Unicast conhecido (filtragem)',
          texto:
            'Quando o MAC de destino já está registrado na tabela MAC, o quadro é encaminhado exclusivamente para a porta correspondente, poupando banda e preservando privacidade nos demais segmentos.',
        },
        {
          rotulo: 'Unicast desconhecido (inundação)',
          texto:
            'Quando o MAC de destino ainda não consta na tabela, o switch trata como desconhecido e encaminha cópias do quadro por todas as portas ativas da VLAN, exceto pela porta onde o quadro entrou.',
        },
        {
          rotulo: 'Broadcast (FF-FF-FF-FF-FF-FF)',
          texto:
            'Por definição, nunca pertence a um único host; o switch inunda o quadro por todas as demais portas da mesma VLAN/domínio de broadcast, exceto a porta de origem.',
        },
        {
          rotulo: 'Multicast (01-00-5E-... / 33-33-...)',
          texto:
            'Por padrão, é inundado por todas as demais portas da VLAN, exceto a porta de origem, cabendo aos hosts decidir se pertencem ao grupo (salvo quando otimizações como IGMP snooping restringem a entrega).',
        },
        {
          rotulo: 'Caso especial de descarte (filtragem local)',
          texto:
            'Se o MAC de destino estiver registrado na mesma porta pela qual o quadro acabou de entrar, o switch descarta o quadro para não devolvê-lo ao mesmo segmento (comum quando há um hub ou outro switch a jusante).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Exemplo Passo a Passo e Verificação no Cisco IOS',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Suponha que o Host D (MAC 00-00-00-00-00-0D) conectado à porta 4 envie um quadro destinado ao Host A (MAC 00-00-00-00-00-0A) conectado à porta 1. Na etapa de aprendizagem, o switch verifica o MAC de origem (00-00-00-00-00-0D) e a porta 4: como a associação já existe, apenas zera/renova o temporizador de 5 minutos. Na etapa de encaminhamento, consulta o MAC de destino (00-00-00-00-00-0A), localiza-o na porta 1 e encaminha o quadro exclusivamente pela porta 1.',
    },
    {
      tipo: 'codigo',
      titulo: 'Inspeção e limpeza da tabela MAC em switches Cisco IOS',
      linguagem: 'cisco',
      codigo:
        'SW-CORE# show mac address-table\n' +
        '          Mac Address Table\n' +
        '-------------------------------------------\n' +
        'Vlan    Mac Address       Type        Ports\n' +
        '----    -----------       --------    -----\n' +
        '   1    0000.0000.000a    DYNAMIC     Fa0/1\n' +
        '   1    0000.0000.000d    DYNAMIC     Fa0/4\n' +
        'Total Mac Addresses for this criterion: 2\n\n' +
        'SW-CORE# clear mac address-table dynamic',
      observacao:
        'Entradas do tipo DYNAMIC expiram após 300 segundos (5 minutos) de inatividade no Cisco IOS, evitando que a tabela CAM fique saturada com dispositivos desconectados.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Um switch só envia um quadro para uma porta específica quando o endereço de destino foi previamente aprendido como origem em um quadro anterior. Caso dois computadores estejam conectados em cascata por meio de um hub ou switch secundário ligado à mesma porta, vários endereços MAC distintos aparecerão associados a essa única porta uplink na tabela CAM.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Nunca inverta os papéis dos campos: o switch APRENDE usando o MAC de ORIGEM (e a porta de entrada), e ENCAMINHA usando o MAC de DESTINO. Além disso, lembre-se de que a inundação (flooding) de quadros broadcast, multicast ou unicast desconhecido NUNCA sai pela mesma porta em que o quadro foi recebido.',
    },
  ],
  practiceQuestions: questoes7_3,
};
