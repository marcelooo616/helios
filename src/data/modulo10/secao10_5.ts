import type { LessonSection } from '../../types/course';
import { questoes10_5 } from './questoes/q10_5';

export const secao10_5: LessonSection = {
  id: 'mod10-sec5',
  numero: '10.5',
  titulo: 'Gateway Padrão em Hosts e Switches Gerenciáveis',
  tempoLeituraMin: 6,
  palavrasChave: [
    'default gateway',
    'gateway padrao',
    'ip default-gateway',
    'svi',
    'interface vlan 1',
    'gerenciamento remoto',
    'switch camada 2',
    'mesma rede',
    'ip route 0.0.0.0',
  ],
  resumoCurto:
    'Papel do gateway padrão no encaminhamento de pacotes para redes remotas, obrigatoriedade de estar na mesma sub-rede do host e configuração de ip default-gateway em switches de Camada 2 para gerenciamento remoto.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O gateway padrão (default gateway) é o endereço IP da interface do roteador local responsável por receber e encaminhar pacotes destinados a redes remotas. Sem ele, um dispositivo consegue comunicar-se perfeitamente com equipamentos dentro da própria sub-rede local (via ARP e comutação de Camada 2), mas fica isolado de qualquer outra rede IP.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Fluxo de Comunicação: PC1 (Rede Local) até PC3 (Rede Remota)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para que o PC1 (192.168.10.10/24) alcance o PC3 em uma rede remota (por exemplo, 192.168.11.10/24), ele compara o IP de destino com sua própria rede usando a máscara /24. Ao constatar que o destino pertence a outra rede, o PC1 executa o encaminhamento conforme as etapas abaixo.',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Identificação de rede remota',
          texto:
            'O host aplica a operação AND lógica com sua máscara de sub-rede e confirma que o endereço IP de destino (PC3) não pertence à rede local 192.168.10.0/24.',
        },
        {
          rotulo: 'Endereçamento IPv4 preservado',
          texto:
            'O pacote IP mantém como origem o IP do PC1 (192.168.10.10) e como destino final o IP do PC3 (192.168.11.10).',
        },
        {
          rotulo: 'Quadro Ethernet destinado ao gateway',
          texto:
            'Como o próximo salto é o roteador local, o PC1 descobre via ARP o endereço MAC da interface G0/0/0 do R1 (192.168.10.1) e o coloca como MAC de destino no quadro Ethernet.',
        },
        {
          rotulo: 'Requisito obrigatório de mesma sub-rede',
          texto:
            'O endereço do gateway padrão configurado no host deve obrigatoriamente pertencer à mesma sub-rede IP do próprio host. Se apontar para um IP de outra rede (como a interface G0/0/1 do R1), a comunicação remota falhará.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Configurando o Gateway Padrão em um Switch de Camada 2',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Um erro frequente é supor que switches de Camada 2 não precisam de gateway padrão. Na prática, o switch não usa o gateway para comutar quadros entre portas da mesma LAN, mas precisa obrigatoriamente de um endereço IP (na Interface Virtual de Switch — SVI) e de um gateway padrão para responder a sessões de gerenciamento remoto (SSH, Telnet, SNMP ou syslog) originadas em outra rede.',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração de IP de gerenciamento (SVI) e gateway padrão no switch S1',
      linguagem: 'cisco',
      codigo: `S1> enable
S1# configure terminal
S1(config)# interface vlan 1
S1(config-if)# ip address 192.168.10.2 255.255.255.0
S1(config-if)# no shutdown
S1(config-if)# exit
S1(config)# ip default-gateway 192.168.10.1
S1(config)# end
S1# copy running-config startup-config

S1# show running-config | include ip default-gateway
ip default-gateway 192.168.10.1`,
      observacao:
        'O comando ip default-gateway é inserido no modo de configuração global — e não dentro de interface vlan 1. O endereço 192.168.10.1 corresponde à interface G0/0/0 do roteador R1, na mesma sub-rede 192.168.10.0/24 da SVI do switch.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comparativo: Host, Switch L2 e Roteador',
    },
    {
      tipo: 'tabela',
      legenda: 'Como cada tipo de dispositivo encaminha tráfego destinado a redes remotas',
      cabecalhos: ['Dispositivo', 'Precisa de Gateway?', 'Comando / Configuração', 'Escopo de Uso'],
      linhas: [
        [
          'Host final (PC / Servidor)',
          'Sim, para acessar redes remotas.',
          'Campo Default Gateway no SO ou via DHCP.',
          'Tráfego gerado pelo próprio host para destinos fora da sub-rede local.',
        ],
        [
          'Switch de Camada 2 gerenciável',
          'Sim, apenas para gerenciamento remoto entre redes.',
          'ip default-gateway <ip> (modo config global).',
          'Respostas de SSH/Telnet/SNMP/ping originados em outras sub-redes; não afeta comutação L2.',
        ],
        [
          'Roteador (Camada 3)',
          'Usa rota padrão (não ip default-gateway).',
          'ip route 0.0.0.0 0.0.0.0 <next-hop | saída>.',
          'Encaminhamento de pacotes de clientes quando não há rota específica na tabela.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Um sintoma clássico em ambientes corporativos é o analista conseguir fazer ping e SSH em um switch S1 quando está conectado à mesma VLAN, mas perder completamente o acesso quando tenta gerenciá-lo da estação de monitoramento localizada em outra sub-rede. Nove em cada dez vezes, a SVI tem IP válido, mas falta configurar ip default-gateway apontando para o roteador local (ou o IP foi digitado no modo errado / com octeto trocado).',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A banca costuma testar duas pegadinhas diretas: (1) afirmar que um switch L2 sem ip default-gateway deixa de encaminhar quadros Ethernet entre PCs da mesma LAN (FALSO — a comutação L2 continua normal; apenas o gerenciamento remoto do switch por outras redes falha); e (2) trocar o comando de gateway padrão do switch (ip default-gateway, em modo config global) por um comando de roteador ou de modo interface.',
    },
  ],
  practiceQuestions: questoes10_5,
};
