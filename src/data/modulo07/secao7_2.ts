import type { LessonSection } from '../../types/course';
import { questoes7_2 } from './questoes/q7_2';

export const secao7_2: LessonSection = {
  id: 'mod7-sec2',
  numero: '7.2',
  titulo: 'Endereçamento MAC Ethernet',
  tempoLeituraMin: 6,
  palavrasChave: [
    'mac address',
    '48 bits',
    'hexadecimal',
    'oui',
    'unicast',
    'broadcast',
    'multicast',
    'arp',
    'ff-ff-ff-ff-ff-ff',
    '01-00-5e',
    'iot',
  ],
  resumoCurto:
    'Estrutura de 48 bits em hexadecimal (OUI e identificador do fabricante), processamento do quadro no host e tipos de endereço MAC: unicast, broadcast e multicast.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O endereço MAC (Media Access Control) é o endereço físico de Camada 2 gravado na placa de rede (NIC) de qualquer dispositivo que se comunique em uma rede Ethernet, incluindo computadores, servidores, roteadores, câmeras IP e dispositivos IoT conectados via cabo ou sem fio compatível. Sua função é identificar de forma única a origem e o destino de um quadro dentro do segmento de rede local.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estrutura de 48 Bits, Notação Hexadecimal e OUI',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Cada endereço MAC consiste em um valor binário de exatamente 48 bits (6 bytes). Como sequências de 48 bits são extensas e sujeitas a erro humano, o endereço é representado por 12 dígitos hexadecimais (de 0 a 9 e de A a F). Em programação e documentação técnica, valores hexadecimais costumam receber o prefixo 0x (por exemplo, 0x0A) para evitar confusão com números decimais.',
    },
    {
      tipo: 'tabela',
      legenda: 'Divisão estrutural de um endereço MAC de 48 bits',
      cabecalhos: ['Porção', 'Tamanho', 'Responsável', 'Função'],
      linhas: [
        [
          'OUI (Organizationally Unique Identifier)',
          '24 bits (3 bytes / 6 dígitos hex)',
          'Atribuído pelo IEEE',
          'Identifica exclusivamente o fabricante ou fornecedor da interface de rede.',
        ],
        [
          'Identificador atribuído pelo fornecedor',
          '24 bits (3 bytes / 6 dígitos hex)',
          'Atribuído pelo fabricante',
          'Número de série único definido pela empresa para distinguir cada placa fabricada sob o mesmo OUI.',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Formas equivalentes de representação de um mesmo endereço MAC',
      linguagem: 'text',
      codigo:
        'Separado por hifens (padrão Windows):   00-60-2F-3A-07-BC\n' +
        'Separado por dois-pontos (Linux/RFC):  00:60:2F:3A:07:BC\n' +
        'Separado por pontos (Cisco IOS):       0060.2f3a.07bc\n\n' +
        'Decomposição:\n' +
        '  OUI (IEEE)        -> 00:60:2F  (24 bits = 3 bytes = 6 dígitos hex)\n' +
        '  Serial Fabricante -> 3A:07:BC  (24 bits = 3 bytes = 6 dígitos hex)',
      observacao:
        'As três notações representam exatamente os mesmos 48 bits. Apenas o delimitador visual muda conforme o sistema operacional ou equipamento.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Processamento de Quadros no Host de Destino',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando um pacote de Camada 3 é encapsulado em um quadro Ethernet para envio na rede local, a NIC insere o MAC de destino e o MAC de origem. Em um meio compartilhado ou quando um quadro é inundado por um switch, todos os hosts que recebem o quadro leem o campo MAC de destino antes de gastar processamento com camadas superiores:',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Se o MAC de destino não corresponder',
          texto:
            'Quando o endereço não é o MAC da NIC, nem broadcast, nem um grupo multicast inscrito pelo host, a placa de rede descarta imediatamente o quadro na Camada 2.',
        },
        {
          rotulo: 'Se o MAC de destino corresponder',
          texto:
            'O host aceita o quadro, valida a integridade, desencapsula o cabeçalho e o trailer Ethernet e entrega o pacote IP resultante para a camada de rede.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Endereços MAC Unicast, Broadcast e Multicast',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Uma regra fundamental do padrão Ethernet é que o endereço MAC de origem de qualquer quadro transmitido deve ser sempre um endereço unicast. Já o endereço MAC de destino pode pertencer a uma das três categorias abaixo, dependendo se a comunicação é direcionada a um único dispositivo, a todos os hosts da rede local ou a um grupo específico.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre os três tipos de endereçamento MAC de destino',
      cabecalhos: ['Tipo', 'Padrão / Endereço MAC', 'Uso Típico e Encaminhamento no Switch'],
      linhas: [
        [
          'Unicast',
          'Endereço físico único da interface de destino.',
          'Comunicação um-para-um (ex.: host para servidor). A descoberta do MAC associado ao IP de destino ocorre via protocolo ARP (em IPv4). O switch encaminha apenas para a porta registrada na tabela MAC.',
        ],
        [
          'Broadcast',
          'FF-FF-FF-FF-FF-FF (todos os 48 bits iguais a 1).',
          'Comunicação um-para-todos na LAN (ex.: requisição ARP e DHCP Discover). O switch inunda o quadro por todas as portas ativas da VLAN, exceto a porta de origem.',
        ],
        [
          'Multicast',
          'IPv4: 01-00-5E-00-00-00 a 01-00-5E-7F-FF-FF; IPv6: 33-33-xx-xx-xx-xx; STP: 01-80-C2-00-00-00.',
          'Comunicação um-para-um-grupo (ex.: streaming, roteamento dinâmico, STP). Sem recursos como IGMP snooping, o switch inunda para todas as portas exceto a de entrada; apenas os hosts membros do grupo processam o quadro.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Se um computador da rede apresenta comportamento suspeito ou tráfego anômalo, consultar os 6 primeiros dígitos hexadecimais (OUI) do endereço MAC em bases públicas do IEEE permite identificar imediatamente o fabricante da placa de rede ou do equipamento IoT conectado.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Pegadinha clássica: afirmar que o OUI ocupa 6 bytes (na verdade são 6 dígitos hexadecimais, que equivalem a 3 bytes ou 24 bits). Memorize também que o MAC de origem é sempre unicast, o broadcast em Camada 2 é FF-FF-FF-FF-FF-FF e o prefixo MAC reservado para multicast IPv4 é 01-00-5E.',
    },
  ],
  practiceQuestions: questoes7_2,
};
