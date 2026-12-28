import type { CesgranrioQuestion } from '../../../types/course';

export const questoes8_4: CesgranrioQuestion[] = [
  {
    id: 'q8_4_1',
    topicTag: 'Decisão de Encaminhamento no Host e Gateway Padrão',
    sectionId: 'mod8-sec4',
    difficulty: 'Fácil',
    statement:
      'Um técnico precisa testar localmente a pilha TCP/IP de uma estação de trabalho recém-formatada, sem depender do switch ou do cabo de rede.\n\nOs endereços de loopback utilizados no IPv4 e no IPv6 para encaminhar o pacote ao próprio host são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '0.0.0.0 e fe80::1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '0.0.0.0 representa rota padrão/não especificado e fe80::1 é um exemplo de link-local, não loopback.',
      },
      {
        letter: 'B',
        text: '192.168.1.1 e ::0.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: '192.168.1.1 é endereço privado de host/gateway e ::0 indica endereço não especificado no IPv6.',
      },
      {
        letter: 'C',
        text: '127.0.0.1 e ::1.',
      },
      {
        letter: 'D',
        text: '255.255.255.255 e ff02::1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '255.255.255.255 é broadcast limitado e ff02::1 é multicast para todos os nós no link local.',
      },
      {
        letter: 'E',
        text: '127.0.0.1 e fe80::.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o loopback IPv4 (127.0.0.1), mas fe80:: é prefixo link-local e não loopback IPv6.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No IPv4, o endereço de loopback padrão é 127.0.0.1 (pertencente ao bloco 127.0.0.0/8). No IPv6, o endereço de loopback é ::1 (0:0:0:0:0:0:0:1). Ambos redirecionam o pacote à própria pilha do host.',
  },
  {
    id: 'q8_4_2',
    topicTag: 'Decisão de Encaminhamento no Host e Gateway Padrão',
    sectionId: 'mod8-sec4',
    difficulty: 'Média',
    statement:
      'Em uma estação Windows com IP 192.168.10.10/24, o usuário acessa a impressora 192.168.10.50, mas **NÃO** alcança o servidor 10.1.1.10 em outra filial.\n\nA causa mais provável desse comportamento isolado é:',
    options: [
      {
        letter: 'A',
        text: 'Gateway padrão ausente ou configurado incorretamente na estação.',
      },
      {
        letter: 'B',
        text: 'Falha física na placa de rede ou desconexão do cabo Ethernet.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Se o cabo ou a placa estivessem com falha física, o acesso à impressora local também falharia.',
      },
      {
        letter: 'C',
        text: 'Conflito do endereço de loopback 127.0.0.1 com a rede local.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'O bloco 127.0.0.0/8 não é roteado na LAN e não causa bloqueio seletivo para redes remotas.',
      },
      {
        letter: 'D',
        text: 'Desativação do protocolo IPv4 na interface ativa da estação.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Com o IPv4 desativado, a estação não conseguiria alcançar a impressora 192.168.10.50 via IPv4.',
      },
      {
        letter: 'E',
        text: 'Duplicidade do endereço IP da impressora na tabela ARP local.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Um problema na entrada da impressora não impediria o tráfego destinado ao servidor remoto 10.1.1.10.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A comunicação entre hosts da mesma rede local (192.168.10.0/24) ocorre diretamente sem roteador. Somente o acesso a redes remotas (10.1.1.10) exige um gateway padrão válido pertencente à mesma sub-rede da estação.',
  },
  {
    id: 'q8_4_3',
    topicTag: 'Decisão de Encaminhamento no Host e Gateway Padrão',
    sectionId: 'mod8-sec4',
    difficulty: 'Média',
    statement:
      'Um analista de suporte precisa inspecionar a tabela de roteamento IPv4 ativa em uma estação Windows para confirmar o gateway padrão recebido via DHCP.\n\nOs comandos nativos do Windows que exibem essa tabela de rotas e a rede que identifica a rota padrão são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'show ip route ou ipconfig e rede 127.0.0.0.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'show ip route é comando Cisco IOS, ipconfig não lista tabela de rotas completa e 127.0.0.0 é loopback.',
      },
      {
        letter: 'B',
        text: 'tracert ou nslookup e rede 255.255.255.255.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'tracert rastreia saltos, nslookup consulta DNS e 255.255.255.255 é broadcast limitado.',
      },
      {
        letter: 'C',
        text: 'netstat -r ou route print e rede 224.0.0.0.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Os comandos estão corretos, porém 224.0.0.0 identifica tráfego multicast e não a rota padrão.',
      },
      {
        letter: 'D',
        text: 'netstat -r ou route print e rede 0.0.0.0.',
      },
      {
        letter: 'E',
        text: 'ping -t ou arp -a e rede 0.0.0.0.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta a rede padrão 0.0.0.0, mas ping e arp -a não exibem a tabela de roteamento do host.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No Windows, netstat -r e route print exibem a tabela de roteamento do host. A rota padrão (gateway de último recurso) aparece identificada pelo endereço de rede 0.0.0.0 com máscara 0.0.0.0.',
  },
];
