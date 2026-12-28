import type { CesgranrioQuestion } from '../../../types/course';

export const questoes9_3: CesgranrioQuestion[] = [
  {
    id: 'q9_3_1',
    topicTag: 'Tabela ARP, Comandos de Verificação e Segurança',
    sectionId: 'mod9-sec3',
    difficulty: 'Fácil',
    statement:
      'Durante o diagnóstico de conectividade em um roteador Cisco IOS e em uma estação Windows, o analista precisa listar os mapeamentos IPv4-para-MAC aprendidos dinamicamente.\n\nOs comandos corretos para o roteador Cisco IOS e para o prompt do Windows são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'show mac address-table e ipconfig /displaydns.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O primeiro mostra a tabela CAM (MAC-porta) do switch e o segundo exibe o cache DNS do Windows.',
      },
      {
        letter: 'B',
        text: 'show ip route e arp -d.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'show ip route exibe a tabela de roteamento e arp -d remove entradas da tabela ARP em vez de exibi-la.',
      },
      {
        letter: 'C',
        text: 'show ipv6 neighbors e netsh arp show.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'show ipv6 neighbors exibe vizinhos IPv6 (não IPv4) e netsh arp show não é a sintaxe padrão para tabela ARP.',
      },
      {
        letter: 'D',
        text: 'show ip arp e arp -a.',
      },
      {
        letter: 'E',
        text: 'show interfaces status e arp -s.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'show interfaces status lista estado das portas e arp -s adiciona entrada estática na tabela ARP.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No Cisco IOS o comando show ip arp (ou show arp) exibe os mapeamentos IPv4-para-MAC na tabela ARP, enquanto no Windows (e no net-tools legado do Linux) o comando arp -a lista o cache ARP.',
  },
  {
    id: 'q9_3_2',
    topicTag: 'Tabela ARP, Comandos de Verificação e Segurança',
    sectionId: 'mod9-sec3',
    difficulty: 'Média',
    statement:
      'Em uma LAN corporativa com centenas de estações, o monitoramento detectou alta de CPU em hosts comuns e lentidão causada por excesso de requisições ARP.\n\nO motivo técnico pelo qual o protocolo ARP gera esse overhead nos demais dispositivos é que:',
    options: [
      {
        letter: 'A',
        text: 'O ARP Request usa broadcast L2, forçando cada NIC da LAN a enviar o quadro ao SO.',
      },
      {
        letter: 'B',
        text: 'O ARP Reply usa multicast global, sendo replicado pelos roteadores para todas as sub-redes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O ARP Reply é unicast local e nunca atravessa roteadores para outras sub-redes.',
      },
      {
        letter: 'C',
        text: 'O ARP armazena entradas estáticas por padrão, impedindo a renovação automática de cache.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Entradas aprendidas por ARP Request/Reply são dinâmicas e expiram automaticamente após um temporizador.',
      },
      {
        letter: 'D',
        text: 'O ARP encapsula pacotes TCP em cada solicitação, elevando o custo de controle de sessão.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ARP não usa TCP nem estabelece sessões de transporte; roda diretamente sobre o quadro Ethernet.',
      },
      {
        letter: 'E',
        text: 'O ARP expira entradas dinâmicas a cada segundo no Cisco IOS, multiplicando consultas.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'No Cisco IOS o temporizador padrão arp timeout é de 14.400 segundos (4 horas), não 1 segundo.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Como o ARP Request é enviado para o MAC de broadcast (FF-FF-FF-FF-FF-FF), todas as placas de rede da VLAN aceitam o quadro e interrompem o sistema operacional para comparar o IP alvo, gerando overhead.',
  },
  {
    id: 'q9_3_3',
    topicTag: 'Tabela ARP, Comandos de Verificação e Segurança',
    sectionId: 'mod9-sec3',
    difficulty: 'Difícil',
    statement:
      'Em uma porta de acesso da LAN, um atacante envia respostas ARP falsificadas associando o IP do gateway padrão ao próprio MAC.\n\nCom isso, o invasor intercepta o tráfego dos usuários.\n\nConsiderando o tipo de ataque descrito e a contramedida nativa recomendada em switches gerenciáveis Cisco, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Ataque DNS Amplification, mitigado por entradas estáticas no comando clear arp-cache.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'DNS Amplification é ataque de reflexão/DDoS e clear arp-cache apenas limpa entradas sem prevenir falsificação.',
      },
      {
        letter: 'B',
        text: 'Ataque VLAN Hopping, mitigado pela troca do temporizador arp timeout para 10 segundos.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'VLAN Hopping explora trunking DTP/double tagging e reduzir arp timeout aumenta tráfego ARP sem bloquear spoofing.',
      },
      {
        letter: 'C',
        text: 'Ataque ARP Poisoning, mitigado pelo envio periódico de quadros ICMPv6 Redirect no roteador.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Identifica corretamente o ataque, mas ICMPv6 Redirect é do IPv6 e não valida pacotes ARP IPv4.',
      },
      {
        letter: 'D',
        text: 'Ataque MAC Flooding, mitigado por filtragem baseada em portas TCP no banco DHCP Snooping.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'MAC Flooding esgota a tabela CAM do switch e DHCP Snooping não atua filtrando portas TCP.',
      },
      {
        letter: 'E',
        text: 'Ataque ARP Spoofing, mitigado por Dynamic ARP Inspection validado via DHCP Snooping.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O envio de respostas ARP falsificadas configura ARP Spoofing (ou ARP Poisoning), viabilizando ataques Man-in-the-Middle. Em switches corporativos, a mitigação padrão combina Dynamic ARP Inspection (DAI) com o banco de vínculos do DHCP Snooping.',
  },
];
