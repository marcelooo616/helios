import type { LessonSection } from '../../types/course';
import { questoes9_3 } from './questoes/q9_3';

export const secao9_3: LessonSection = {
  id: 'mod9-sec3',
  numero: '9.3',
  titulo: 'Tabela ARP, Comandos de Verificação e Segurança',
  tempoLeituraMin: 7,
  palavrasChave: [
    'tabela arp',
    'cache arp',
    'show ip arp',
    'arp -a',
    'arp spoofing',
    'arp poisoning',
    'broadcast overhead',
    'dai',
    'dhcp snooping',
    'arp timeout',
  ],
  resumoCurto:
    'Inspeção e manutenção da tabela ARP em Cisco IOS, Windows e Linux, expiração de entradas dinâmicas, problemas de sobrecarga de broadcast e ataques de ARP Poisoning/Spoofing com mitigação via DAI.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'As entradas aprendidas pelo protocolo ARP são mantidas na tabela ARP (também chamada de ARP cache) na memória RAM de hosts e roteadores. Cada entrada dinâmica possui um temporizador de expiração: se o mapeamento não for renovado dentro desse intervalo, a entrada é removida automaticamente para evitar registros obsoletos caso uma placa de rede ou endereço IP seja alterado.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Entradas Dinâmicas vs. Estáticas e Temporizadores',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Entradas dinâmicas',
          texto:
            'Aprendidas automaticamente via ARP Request/Reply e removidas após o vencimento do temporizador de cache. O tempo padrão varia conforme o sistema operacional: no Cisco IOS, o arp timeout padrão é de 14.400 segundos (4 horas); em sistemas Windows e Linux modernos, a expiração costuma ocorrer em segundos ou poucos minutos.',
        },
        {
          rotulo: 'Entradas estáticas',
          texto:
            'Configuradas manualmente pelo administrador de rede (por exemplo, arp 192.168.1.50 0050.56ab.1234 arpa no Cisco IOS ou arp -s no Windows). Não expiram por temporizador e só são removidas manualmente ou após reinicialização (se não persistidas na configuração).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comandos Reais para Inspeção e Limpeza da Tabela ARP',
    },
    {
      tipo: 'tabela',
      legenda: 'Principais comandos de visualização e gerenciamento ARP por plataforma',
      cabecalhos: ['Sistema / Plataforma', 'Visualizar Tabela ARP', 'Limpar / Remover Cache', 'Inserir Entrada Estática'],
      linhas: [
        ['Cisco IOS (Roteador / Switch L3)', 'show ip arp (ou show arp)', 'clear arp-cache', 'arp <ip> <mac> arpa'],
        ['Windows (CMD / PowerShell)', 'arp -a', 'arp -d * (ou netsh)', 'arp -s <ip> <mac>'],
        ['Linux (iproute2 moderno)', 'ip neigh show', 'ip neigh flush all', 'ip neigh add <ip> lladdr <mac> dev <if>'],
        ['Linux (net-tools legado)', 'arp -a (ou arp -n)', 'arp -d <ip>', 'arp -s <ip> <mac>'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Saídas reais de diagnóstico: Cisco IOS (show ip arp) e Windows (arp -a)',
      linguagem: 'text',
      codigo:
        'R1# show ip arp\n' +
        'Protocol  Address          Age (min)  Hardware Addr   Type   Interface\n' +
        'Internet  192.168.1.1             -   001a.2b3c.4d5e  ARPA   GigabitEthernet0/0\n' +
        'Internet  192.168.1.5            12   0011.1111.11aa  ARPA   GigabitEthernet0/0\n' +
        'Internet  192.168.1.7             0   0022.2222.22cc  ARPA   GigabitEthernet0/0\n\n' +
        'C:\\> arp -a\n' +
        'Interface: 192.168.1.5 --- 0x6\n' +
        '  Endereço de Internet   Endereço físico      Tipo\n' +
        '  192.168.1.1            00-1a-2b-3c-4d-5e    dinâmico\n' +
        '  192.168.1.7            00-22-22-22-22-cc    dinâmico\n' +
        '  192.168.1.255          ff-ff-ff-ff-ff-ff    estático\n' +
        '  224.0.0.22             01-00-5e-00-00-16    estático',
      observacao:
        'Na saída Cisco IOS, o hífen (-) na coluna Age (min) indica o endereço IP e MAC da própria interface local do roteador. Não confunda show ip arp (tabela IP <-> MAC) com show mac address-table (tabela CAM de switches L2: MAC <-> porta/VLAN).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Problemas de Desempenho e Vulnerabilidades do ARP',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Apesar de simples e eficiente em redes pequenas, o ARP foi projetado na década de 1980 sem preocupações com autenticação ou escala. Em redes corporativas atuais, isso gera dois grupos críticos de problemas:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Sobrecarga (overhead) de processamento',
          texto:
            'Cada ARP Request é enviado para o MAC de broadcast (FF-FF-FF-FF-FF-FF). Como todos os hosts do segmento recebem e precisam processar quadros broadcast até o sistema operacional, um alto volume de solicitações consome CPU de equipamentos que sequer são o destino.',
        },
        {
          rotulo: 'Degradação de desempenho da rede local',
          texto:
            'Em domínios de broadcast muito grandes, muitas mensagens ARP simultâneas inundam todas as portas do switch e reduzem a largura de banda útil disponível para o tráfego de aplicações.',
        },
        {
          rotulo: 'Falsificação e envenenamento (ARP Spoofing / Poisoning)',
          texto:
            'O ARP não valida a identidade do remetente. Um atacante na LAN pode enviar mensagens ARP Reply falsificadas (ou ARP gratuito não solicitado) associando o IP do gateway padrão ao seu próprio endereço MAC. Os hosts vítimas passam a enviar seu tráfego ao atacante, viabilizando ataques Man-in-the-Middle (MitM), captura de dados ou negação de serviço (DoS).',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Switches corporativos gerenciáveis mitigam o ARP Poisoning com o recurso Dynamic ARP Inspection (DAI). O DAI intercepta pacotes ARP nas portas não confiáveis (onde ficam os usuários finais) e valida cada par IP-MAC contra o banco de dados construído pelo DHCP Snooping (ou ACLs ARP estáticas). Pacotes divergentes são descartados imediatamente.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção à distinção recorrente em provas de infraestrutura: show ip arp exibe o mapeamento de Camada 3 para Camada 2 (IPv4 -> MAC) mantido em roteadores, hosts e switches L3; já show mac address-table exibe a tabela de comutação do switch L2 (MAC -> Porta + VLAN). Em segurança, associe ARP Spoofing diretamente ao risco de Man-in-the-Middle e à contramedida DAI + DHCP Snooping.',
    },
  ],
  practiceQuestions: questoes9_3,
};
