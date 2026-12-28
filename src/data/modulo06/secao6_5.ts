import type { LessonSection } from '../../types/course';
import { questoes6_5 } from './questoes/q6_5';

export const secao6_5: LessonSection = {
  id: 'mod6-sec5',
  numero: '6.5',
  titulo: 'Endereços de Camada 2 e Encaminhamento Salto a Salto',
  tempoLeituraMin: 8,
  palavrasChave: [
    'endereco mac',
    'endereco fisico',
    'camada 2',
    'salto a salto',
    'hop-by-hop',
    'roteador',
    'gateway padrao',
    'ppp',
    'hdlc',
    'frame relay',
    'arp',
    'show mac address-table',
  ],
  resumoCurto:
    'Escopo local do endereço MAC, diferença entre endereçamento L2 (salto a salto) e L3 (ponta a ponta) e escolha do protocolo de Camada 2 em função da topologia e do meio.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O endereço de Camada 2 — conhecido como endereço físico, endereço de enlace ou endereço MAC (Media Access Control) — é gravado no cabeçalho do quadro e serve exclusivamente para realizar a entrega local de quadros dentro de um mesmo segmento de rede (enlace). Diferentemente dos endereços IP (Camada 3), que têm escopo lógico ponta a ponta, os endereços MAC não atravessam roteadores.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Rastreando o Pacote Salto a Salto: PC1 até o Servidor Web',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Considere o cenário corporativo em que a estação PC1 (IP 192.168.1.110, MAC AA-AA) envia uma requisição ao servidor web (IP 172.16.1.99, MAC DD-DD), localizado em uma rede remota após dois roteadores intermediários (R1 e R2), sem uso de NAT no trajeto.',
    },
    {
      tipo: 'tabela',
      legenda: 'Evolução dos endereços L2 (MAC) e L3 (IP) nos 3 saltos do trajeto (sem NAT)',
      cabecalhos: [
        'Salto / Enlace',
        'IP Origem (L3)',
        'IP Destino (L3)',
        'MAC Origem (L2)',
        'MAC Destino (L2)',
      ],
      linhas: [
        [
          'Salto 1: PC1 -> R1 (LAN)',
          '192.168.1.110',
          '172.16.1.99',
          'NIC do PC1 (AA-AA)',
          'Interface de entrada do R1',
        ],
        [
          'Salto 2: R1 -> R2 (Enlace WAN/Inter-roteador)',
          '192.168.1.110',
          '172.16.1.99',
          'Interface de saída do R1',
          'Interface de entrada do R2',
        ],
        [
          'Salto 3: R2 -> Servidor Web (LAN)',
          '192.168.1.110',
          '172.16.1.99',
          'Interface de saída do R2',
          'NIC do Servidor Web (DD-DD)',
        ],
      ],
    },
    {
      tipo: 'lista',
      titulo: 'O que cada roteador executa ao encaminhar o pacote',
      ordenada: true,
      itens: [
        {
          rotulo: 'Desencapsulamento L2',
          texto:
            'O roteador recebe o quadro pela interface de entrada, valida a integridade no trailer e remove o cabeçalho e o trailer de Camada 2.',
        },
        {
          rotulo: 'Análise do pacote L3',
          texto:
            'Lê o endereço IP de destino no cabeçalho IP (que permanece inalterado) e consulta sua tabela de roteamento para definir a interface de saída e o próximo salto.',
        },
        {
          rotulo: 'Reencapsulamento em novo quadro L2',
          texto:
            'Constrói um novo quadro adequado à tecnologia da interface de saída, inserindo o MAC/endereço L2 dessa interface como origem, o do próximo salto como destino e um novo trailer FCS recalculado.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'A Topologia e o Meio Determinam o Protocolo de Camada 2',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A escolha do protocolo de Camada 2 — e, portanto, do formato do quadro e do método de controle de acesso ao meio — depende diretamente da topologia e do meio físico de cada enlace. Em redes locais são predominantes Ethernet (IEEE 802.3) e Wi-Fi (IEEE 802.11). Já em enlaces de longa distância (WANs), empregam-se protocolos específicos como PPP (Point-to-Point Protocol), HDLC (High-Level Data Link Control) e Frame Relay.',
    },
    {
      tipo: 'tabela',
      legenda: 'Relação entre ambiente, protocolo de Camada 2 e acesso ao meio',
      cabecalhos: ['Ambiente', 'Protocolo L2 típico', 'Características principais'],
      linhas: [
        [
          'LAN cabeada',
          'Ethernet (IEEE 802.3)',
          'Endereçamento MAC de 48 bits; full-duplex em switches modernos (CSMA/CD em hubs legados).',
        ],
        [
          'WLAN (sem fio)',
          'IEEE 802.11 (Wi-Fi)',
          'Meio de rádio compartilhado half-duplex; controle de acesso via CSMA/CA.',
        ],
        [
          'WAN serial ponto a ponto',
          'PPP / HDLC',
          'Quadros simplificados para apenas dois nós conectados; encapsulamento síncrono serial.',
        ],
        [
          'WAN comutada por pacotes (legada)',
          'Frame Relay',
          'Quadros adaptados a circuitos virtuais em enlaces WAN de longa distância.',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Inspecionando endereços L2 em equipamentos Cisco IOS',
      linguagem: 'text',
      codigo: `Switch# show mac address-table
          Mac Address Table
-------------------------------------------
Vlan    Mac Address       Type        Ports
----    -----------       --------    -----
   1    0050.7966.6801    DYNAMIC     Fa0/1
   1    0060.4706.572b    DYNAMIC     Gi0/1

Router# show arp
Protocol  Address          Age (min)  Hardware Addr   Type   Interface
Internet  192.168.1.1             -   0060.4706.572b  ARPA   GigabitEthernet0/0
Internet  192.168.1.110          12   0050.7966.6801  ARPA   GigabitEthernet0/0`,
      observacao:
        'O switch consulta a tabela MAC para encaminhar quadros localmente, enquanto o roteador usa a tabela ARP para associar endereços IP do enlace local aos respectivos endereços MAC.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Ao capturar pacotes no Wireshark durante um acesso a um site externo, você sempre verá o endereço IP público do servidor como destino, mas o endereço MAC de destino será sempre o da interface LAN do seu roteador doméstico ou gateway corporativo — jamais o MAC do servidor remoto na internet.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Esta é uma das questões mais clássicas do CCNA e da Cesgranrio: em uma comunicação entre redes diferentes (sem NAT), os endereços IP de origem e destino permanecem FIXOS de ponta a ponta, enquanto os endereços MAC de origem e destino são REESCRITOS a cada salto (em cada roteador atravessado). Não confunda a ação do switch (mantém o MAC e encaminha no enlace local) com a do roteador (desencapsula e reencapsula com novos endereços L2).',
    },
  ],
  practiceQuestions: questoes6_5,
};
