import type { LessonSection } from '../../types/course';
import { questoes7_1 } from './questoes/q7_1';

export const secao7_1: LessonSection = {
  id: 'mod7-sec1',
  numero: '7.1',
  titulo: 'Quadro Ethernet e Padrão IEEE 802.3',
  tempoLeituraMin: 7,
  palavrasChave: [
    'ethernet',
    'ieee 802.3',
    'ieee 802.2',
    'llc',
    'mac',
    'csma/cd',
    'quadro ethernet',
    'preambulo',
    'sfd',
    'ethertype',
    'fcs',
    'crc',
    'runt',
    'jumbo frame',
  ],
  resumoCurto:
    'Subcamadas LLC e MAC do enlace, evolução do Ethernet legado para switches full-duplex sem CSMA/CD, campos do quadro IEEE 802.3 e limites de 64 a 1.518 bytes.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A camada de enlace de dados (Camada 2 do modelo OSI) é subdividida em duas subcamadas: LLC (Logical Link Control), definida pelo padrão IEEE 802.2, e MAC (Media Access Control), definida para redes Ethernet pelo padrão IEEE 802.3. Enquanto a subcamada LLC comunica-se com os protocolos da camada de rede (como IPv4 e IPv6), a subcamada MAC encapsula os dados em quadros, realiza o endereçamento físico e define o controle de acesso ao meio.',
    },
    {
      tipo: 'tabela',
      legenda: 'Subcamadas da Camada de Enlace no ecossistema Ethernet',
      cabecalhos: ['Subcamada', 'Padrão IEEE', 'Responsabilidades Principais'],
      linhas: [
        [
          'LLC (Controle de Link Lógico)',
          'IEEE 802.2',
          'Identificar qual protocolo da camada de rede (IPv4, IPv6, ARP) está encapsulado no quadro e manter interface com o software de rede.',
        ],
        [
          'MAC (Controle de Acesso ao Meio)',
          'IEEE 802.3',
          'Encapsular dados em quadros, adicionar endereços MAC de origem e destino, calcular/verificar o FCS e controlar o acesso ao meio físico.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Evolução das Velocidades e Fim do CSMA/CD em Switches Modernos',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O padrão IEEE 802.3 abrange toda a família Ethernet, desde as implementações legadas de 10 Mbps até enlaces de data center e backbone de 100 Gbps ou mais. Nas LANs legadas baseadas em hubs e topologia de barramento, todos os dispositivos compartilhavam um único domínio de colisão em modo half-duplex, exigindo o protocolo CSMA/CD (Carrier Sense Multiple Access with Collision Detection) para arbitrar transmissões e tratar colisões.',
    },
    {
      tipo: 'lista',
      titulo: 'Principais padrões de velocidade IEEE 802.3',
      itens: [
        {
          rotulo: 'Ethernet legado (10 Mbps)',
          texto: 'Originalmente associado a meios compartilhados, hubs e operação half-duplex com CSMA/CD.',
        },
        {
          rotulo: 'Fast Ethernet (100 Mbps)',
          texto: 'Evolução dez vezes mais rápida, amplamente implantada em estações de trabalho e portas de acesso.',
        },
        {
          rotulo: 'Gigabit Ethernet (1 Gbps)',
          texto: 'Padrão predominante em redes de acesso corporativas e uplinks intermediários.',
        },
        {
          rotulo: '10G, 40G e 100G Ethernet',
          texto: 'Empregados em agregação, núcleo (core) de campus, enlaces de backbone e servidores de data center.',
        },
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Com a substituição dos hubs por switches Ethernet modernos operando em enlaces ponto a ponto em modo full-duplex, cada porta passa a constituir um domínio de colisão isolado. Como envio e recebimento ocorrem simultaneamente em pares ou fibras separados, não há colisões e o CSMA/CD torna-se desnecessário nas LANs comutadas atuais.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estrutura e Campos do Quadro Ethernet II (IEEE 802.3)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Um quadro Ethernet organiza a PDU de Camada 2 em campos padronizados. O Preâmbulo e o SFD antecedem o quadro para preparar a placa receptora e alinhar a leitura dos bits; já a contagem oficial de tamanho do quadro (64 a 1.518 bytes) começa no endereço MAC de Destino e termina no FCS.',
    },
    {
      tipo: 'tabela',
      legenda: 'Campos do quadro Ethernet em ordem de transmissão',
      cabecalhos: ['Campo', 'Tamanho', 'Função Técnica'],
      linhas: [
        [
          'Preâmbulo',
          '7 bytes',
          'Sequência alternada de bits 1 e 0 (10101010...) usada para sincronismo de clock entre emissor e receptor.',
        ],
        [
          'SFD (Start Frame Delimiter)',
          '1 byte',
          'Sequência 10101011 que sinaliza o fim do preâmbulo e o início efetivo dos campos endereçáveis do quadro.',
        ],
        [
          'MAC de Destino',
          '6 bytes',
          'Endereço físico (48 bits) da interface receptora; pode ser unicast, multicast ou broadcast.',
        ],
        [
          'MAC de Origem',
          '6 bytes',
          'Endereço físico (48 bits) da interface transmissora; deve ser sempre um endereço unicast.',
        ],
        [
          'Tipo / Comprimento (EtherType)',
          '2 bytes',
          'Identifica o protocolo de camada superior encapsulado (ex.: 0x0800 IPv4, 0x86DD IPv6, 0x0806 ARP) no Ethernet II ou o comprimento no IEEE 802.3 original.',
        ],
        [
          'Dados (Payload)',
          '46 a 1.500 bytes',
          'Carga útil contendo o pacote encapsulado da camada de rede. Se for menor que 46 bytes, recebe preenchimento (padding) para atingir o tamanho mínimo.',
        ],
        [
          'FCS (Frame Check Sequence)',
          '4 bytes',
          'Valor de verificação calculado via CRC (Cyclic Redundancy Check) para detectar erros de bit durante a transmissão.',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Cálculo dos limites mínimo e máximo do quadro Ethernet',
      linguagem: 'text',
      codigo:
        'Tamanho do quadro (sem Preâmbulo e SFD):\n' +
        'Cabeçalho fixo + trailer = 6 (MAC Dest) + 6 (MAC Orig) + 2 (Tipo) + 4 (FCS) = 18 bytes\n\n' +
        'Quadro MÍNIMO = 18 bytes + 46 bytes (payload mínimo / padding) = 64 bytes\n' +
        'Quadro MÁXIMO = 18 bytes + 1.500 bytes (MTU padrão IP)       = 1.518 bytes\n' +
        'Quadro MÁXIMO com tag VLAN IEEE 802.1Q (+4 bytes)            = 1.522 bytes',
      observacao:
        'O Preâmbulo (7 bytes) e o SFD (1 byte) totalizam 8 bytes adicionais no meio físico, mas não entram na contagem de 64 a 1.518 bytes do quadro.',
    },
    {
      tipo: 'lista',
      titulo: 'Classificação de quadros fora dos limites padrão',
      itens: [
        {
          rotulo: 'Menores que 64 bytes (runt / fragmento de colisão)',
          texto:
            'Classificados como quadros desprezíveis ou fragmentos de colisão. São automaticamente descartados pelas interfaces Ethernet e switches.',
        },
        {
          rotulo: 'Maiores que 1.518 bytes (jumbo / baby giant)',
          texto:
            'Quadros estendidos que excedem o limite clássico IEEE 802.3 (ou 1.522 bytes com tag 802.1Q). Em geral são descartados, salvo quando switches e placas de rede Fast/Gigabit Ethernet estão configurados para suportar jumbo frames (comuns em redes de armazenamento e data centers).',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em diagnósticos com o comando show interfaces no Cisco IOS, contadores elevados de "runts" indicam quadros menores que 64 bytes (frequentemente associados a falhas de cabeamento, interferência eletromagnética ou incompatibilidade duplex), enquanto "CRC errors" apontam falha na validação do campo FCS.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Fundação Cesgranrio costuma cobrar três detalhes objetivos do quadro Ethernet: (1) o padrão IEEE 802.3 define a subcamada MAC e o 802.2 define a LLC; (2) os limites oficiais são 64 bytes (mínimo) e 1.518 bytes (máximo), desconsiderando os 8 bytes de Preâmbulo + SFD; e (3) switches modernos em full-duplex não utilizam CSMA/CD.',
    },
  ],
  practiceQuestions: questoes7_1,
};
