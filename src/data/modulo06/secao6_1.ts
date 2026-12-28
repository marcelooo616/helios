import type { LessonSection } from '../../types/course';
import { questoes6_1 } from './questoes/q6_1';

export const secao6_1: LessonSection = {
  id: 'mod6-sec1',
  numero: '6.1',
  titulo: 'Finalidade da Camada de Enlace e Subcamadas LLC e MAC',
  tempoLeituraMin: 7,
  palavrasChave: [
    'camada de enlace',
    'data link',
    'camada 2',
    'nic',
    'placa de rede',
    'ieee 802',
    'llc',
    '802.2',
    'mac',
    '802.3',
    '802.11',
    '802.15',
    'encapsulamento',
    'deteccao de erros',
  ],
  resumoCurto:
    'Função da Camada 2 na adaptação dos pacotes da Camada 3 ao meio físico, papel da NIC, detecção de erros e divisão IEEE 802 nas subcamadas LLC e MAC.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A camada de enlace de dados (Camada 2 do modelo OSI — também chamada de Data Link) tem como principal função preparar os dados provenientes das camadas superiores (especialmente pacotes IP da Camada 3) para que possam ser transmitidos de forma adequada no meio físico. Como diferentes meios físicos possuem características elétricas, procedurais e funcionais distintas, a Camada 2 atua como tradutora e adaptadora entre o mundo lógico dos protocolos IP e a realidade física da transmissão.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Por que existem placas de rede (NICs) diferentes?',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quem implementa na prática as funções da camada de enlace de dados é a placa de rede — NIC (Network Interface Card). Por essa razão, um computador ou smartphone não utiliza uma placa única e universal para todos os meios: há uma NIC Ethernet para cabo de par trançado ou fibra, uma NIC Wi-Fi para radiofrequência WLAN e uma NIC Bluetooth para conexões de curto alcance. Cada tecnologia adota regras próprias de enquadramento, endereçamento e controle de acesso ao meio.',
    },
    {
      tipo: 'lista',
      titulo: 'Principais responsabilidades da Camada de Enlace de Dados',
      itens: [
        {
          rotulo: 'Aceitação e encapsulamento de pacotes L3',
          texto:
            'Recebe o pacote vindo da camada de rede (Camada 3) e o encapsula em um quadro (frame) de Camada 2, adicionando um cabeçalho (com endereçamento e controle) e um trailer ao final.',
        },
        {
          rotulo: 'Adaptação ao meio físico',
          texto:
            'Formata o quadro de acordo com a tecnologia do enlace seguinte (ex.: quadro Ethernet na LAN, quadro 802.11 no Wi-Fi ou quadro PPP/HDLC em um link serial WAN).',
        },
        {
          rotulo: 'Controle de acesso ao meio',
          texto:
            'Define quando e como o dispositivo pode colocar os bits no meio físico compartilhado, gerenciando disputas e colisões conforme o padrão adotado.',
        },
        {
          rotulo: 'Detecção de erros',
          texto:
            'Insere um mecanismo de verificação no trailer do quadro. Ao receber um quadro corrompido durante a transmissão, a interface receptora detecta a falha e rejeita (descarta) o quadro.',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Encapsulamento e reencapsulamento ao atravessar tecnologias distintas',
      linguagem: 'text',
      codigo: `[Host Final]  --(Ethernet / LAN)-->  [Roteador R1]  --(Serial / WAN)-->  [Roteador R2]

1. No Host Final:
   Pacote L3  -->  [Cab. Ethernet | Pacote L3 | Trailer Ethernet]  --> Meio físico LAN

2. No Roteador R1 (dispositivo intermediário):
   - Desencapsula: remove cabeçalho e trailer Ethernet
   - Examina o pacote L3 para definir a rota de saída
   - Reencapsula:   [Cab. WAN (ex.: PPP/HDLC) | Pacote L3 | Trailer WAN]  --> Meio físico WAN`,
      observacao:
        'O pacote de Camada 3 é preservado enquanto o encapsulamento de Camada 2 muda para se adequar a cada meio físico atravessado.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Duas Subcamadas do Padrão IEEE 802: LLC e MAC',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O IEEE (Instituto de Engenheiros Eletricistas e Eletrônicos) padroniza redes locais (LAN) e metropolitanas (MAN) por meio da família IEEE 802. Nesse padrão, a camada de enlace de dados é subdividida em duas subcamadas complementares: LLC (Logical Link Control) e MAC (Media Access Control).',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre as subcamadas LLC e MAC (IEEE 802)',
      cabecalhos: ['Subcamada', 'Padrão IEEE', 'Onde atua', 'Principais funções'],
      linhas: [
        [
          'LLC (Controle de Enlace Lógico)',
          'IEEE 802.2',
          'Interface superior (próxima ao software de rede)',
          'Realiza a comunicação entre o software das camadas superiores (ex.: IPv4, IPv6) e o hardware de rede abaixo, garantindo interoperabilidade.',
        ],
        [
          'MAC (Controle de Acesso ao Meio)',
          'Específico por tecnologia (802.3, 802.11, 802.15)',
          'Interface inferior (implementada em hardware/NIC)',
          'Realiza encapsulamento de pacotes em quadros, endereçamento físico (endereço MAC), detecção de erros e controle de acesso ao meio.',
        ],
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Principais padrões IEEE 802 para a subcamada MAC',
      cabecalhos: ['Padrão IEEE', 'Tipo de Rede', 'Exemplos de Tecnologias'],
      linhas: [
        ['IEEE 802.3', 'LAN cabeada', 'Ethernet (par trançado e fibra óptica)'],
        ['IEEE 802.11', 'WLAN (rede local sem fio)', 'Wi-Fi corporativo e doméstico'],
        ['IEEE 802.15', 'WPAN (rede pessoal sem fio)', 'Bluetooth, Zigbee e aplicações RFID'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Quando você usa um notebook com Wi-Fi e cabo Ethernet, o sistema operacional entrega o mesmo pacote IP para cima e para baixo graças à subcamada LLC (IEEE 802.2). O driver da placa Ethernet ou da placa Wi-Fi (subcamada MAC) é quem encapsula esse pacote no formato exato de quadro 802.3 ou 802.11 e decide como transmiti-lo pelo cabo ou pelo ar.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Fundação Cesgranrio frequentemente troca os papéis das subcamadas LLC e MAC e embaralha os números dos padrões IEEE 802. Memorize o quarteto essencial: 802.2 = LLC (interface com software de rede); 802.3 = Ethernet cabeada; 802.11 = WLAN (Wi-Fi); e 802.15 = WPAN (Bluetooth). Lembre-se também de que a Camada 2 detecta e descarta quadros corrompidos.',
    },
  ],
  practiceQuestions: questoes6_1,
};
