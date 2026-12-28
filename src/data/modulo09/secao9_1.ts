import type { LessonSection } from '../../types/course';
import { questoes9_1 } from './questoes/q9_1';

export const secao9_1: LessonSection = {
  id: 'mod9-sec1',
  numero: '9.1',
  titulo: 'Endereços MAC vs. IP na Comunicação em Rede',
  tempoLeituraMin: 6,
  palavrasChave: [
    'mac address',
    'endereco ip',
    'camada 2',
    'camada 3',
    'mesma rede',
    'rede remota',
    'gateway padrao',
    'encapsulamento',
    'arp',
    'neighbor discovery',
  ],
  resumoCurto:
    'Diferenças funcionais entre o endereço físico (MAC, Camada 2) e o endereço lógico (IP, Camada 3), além do comportamento salto a salto em comunicações locais e remotas.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Para que um dispositivo se comunique em uma rede local ou através de múltiplas redes interligadas por roteadores, ele precisa operar com dois tipos complementares de endereçamento: o endereço físico (MAC, na Camada 2 — Enlace) e o endereço lógico (IPv4 ou IPv6, na Camada 3 — Rede). Enquanto o endereço IP conduz o pacote de ponta a ponta desde a origem até o destino final, o endereço MAC viabiliza a entrega do quadro entre duas interfaces de rede (NICs) conectadas ao mesmo segmento local.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo estrutural e funcional entre Endereço MAC e Endereço IP',
      cabecalhos: ['Característica', 'Endereço MAC (Físico)', 'Endereço IP (Lógico)'],
      linhas: [
        ['Camada do Modelo OSI', 'Camada 2 (Enlace de Dados)', 'Camada 3 (Rede)'],
        ['Tamanho e Notação', '48 bits (6 bytes) em hexadecimal', 'IPv4: 32 bits (decimal) | IPv6: 128 bits (hexadecimal)'],
        ['Escopo de Atuação', 'Mesmo segmento de rede (enlace local / LAN)', 'Ponta a ponta (origem final até destino final)'],
        ['Alteração durante o trajeto', 'Alterado (reescrito) a cada salto de roteador', 'Permanece inalterado de ponta a ponta (salvo NAT)'],
        ['Atribuição típica', 'Gravado de fábrica na NIC (BIA)', 'Configurado estática ou dinamicamente (DHCP/SLAAC)'],
        ['PDU correspondente', 'Quadro (Frame)', 'Pacote (Packet)'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Destino na Mesma Rede vs. Destino em Rede Remota',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Antes de montar o quadro Ethernet de saída, o host de origem compara o endereço IP de destino com o seu próprio endereço IP e máscara de sub-rede (ou comprimento de prefixo no IPv6). Essa verificação define qual endereço MAC será inserido no campo de destino do cabeçalho de Camada 2:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Destino na mesma rede local (LAN)',
          texto:
            'Quando origem e destino pertencem à mesma sub-rede, o quadro é entregue diretamente no enlace local. O endereço IP de destino é o do host final, e o endereço MAC de destino também pertence à placa de rede desse host final.',
        },
        {
          rotulo: 'Destino em rede remota',
          texto:
            'Quando o IP de destino pertence a outra sub-rede, o host não pode enviar o quadro diretamente ao servidor remoto. O endereço IP de destino continua sendo o do servidor final, mas o endereço MAC de destino passa a ser o da interface do gateway padrão (roteador local).',
        },
        {
          rotulo: 'Mapeamento L3 para L2',
          texto:
            'Para descobrir o endereço MAC correspondente ao IP do próximo salto (host local ou gateway padrão), redes IPv4 usam o protocolo ARP (Address Resolution Protocol) e redes IPv6 usam o ICMPv6 Neighbor Discovery (ND).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comportamento Salto a Salto em um Trajeto Roteado',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Considere o envio de um pacote do host PCA (192.168.1.10, MAC AA-AA-AA-AA-AA-AA) na LAN A até o servidor SRV1 (10.0.0.50, MAC DD-DD-DD-DD-DD-DD) na LAN B, atravessando o roteador R1 (interface G0/0: 192.168.1.1, MAC BB-BB-BB-BB-BB-BB; interface G0/1: 10.0.0.1, MAC CC-CC-CC-CC-CC-CC).',
    },
    {
      tipo: 'tabela',
      legenda: 'Evolução dos cabeçalhos de Camada 2 e Camada 3 entre dois segmentos roteados',
      cabecalhos: ['Trecho do Percurso', 'MAC Origem (L2)', 'MAC Destino (L2)', 'IP Origem (L3)', 'IP Destino (L3)'],
      linhas: [
        [
          'PCA -> R1 (G0/0)',
          'AA-AA-AA-AA-AA-AA (PCA)',
          'BB-BB-BB-BB-BB-BB (R1 G0/0)',
          '192.168.1.10',
          '10.0.0.50',
        ],
        [
          'R1 (G0/1) -> SRV1',
          'CC-CC-CC-CC-CC-CC (R1 G0/1)',
          'DD-DD-DD-DD-DD-DD (SRV1)',
          '192.168.1.10',
          '10.0.0.50',
        ],
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Ao receber o quadro em G0/0, o roteador R1 desencapsula o cabeçalho de Camada 2, consulta sua tabela de roteamento usando o IP de destino (10.0.0.50), identifica a rede diretamente conectada em G0/1 e reencapsula o pacote em um novo quadro Ethernet com os endereços MAC do segundo segmento. Os endereços IP de origem e destino permanecem intactos.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em uma captura do Wireshark feita em uma estação de trabalho acessando um site na internet, é perfeitamente normal ver o IP de destino público do servidor web acompanhado do MAC de destino do seu roteador (gateway padrão). As interfaces do servidor remoto ficam em outra LAN e seus endereços MAC nunca atravessam os roteadores da internet.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Questões da Cesgranrio exploram com frequência o comportamento salto a salto em topologias com dois ou três roteadores. Memorize a regra de ouro: sem NAT, o par de endereços IP (origem e destino) não muda do início ao fim; já o par de endereços MAC (origem e destino) é substituído em cada enlace entre dispositivos de Camada 3.',
    },
  ],
  practiceQuestions: questoes9_1,
};
