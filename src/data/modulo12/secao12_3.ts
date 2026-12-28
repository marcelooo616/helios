import type { LessonSection } from '../../types/course';
import { questoes12_3 } from './questoes/q12_3';

export const secao12_3: LessonSection = {
  id: 'mod12-sec3',
  numero: '12.3',
  titulo: 'Configuração Estática de GUA e LLA no Cisco IOS e em Hosts',
  tempoLeituraMin: 7,
  palavrasChave: [
    'configuracao estatica',
    'ipv6 address',
    'link-local',
    'ipv6 unicast-routing',
    'cisco ios',
    'show ipv6 interface brief',
    'gateway padrao',
  ],
  resumoCurto:
    'Sintaxe real Cisco IOS para configuração manual de GUA e LLA, papel do comando global ipv6 unicast-routing, configuração em hosts finais e comandos essenciais de verificação.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A configuração estática de endereços IPv6 no Cisco IOS segue uma lógica muito próxima da utilizada no IPv4: basta substituir a palavra-chave ip por ipv6 e informar o comprimento do prefixo em notação barra (/64) em vez de uma máscara decimal pontuada. Em contrapartida, para que um roteador encaminhe pacotes IPv6 e envie anúncios RA, é obrigatório ativar o roteamento unicast globalmente.',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração estática de GUA e LLA em um roteador Cisco IOS',
      linguagem: 'cisco',
      codigo:
        'R1(config)# ipv6 unicast-routing\n' +
        '!\n' +
        'R1(config)# interface gigabitethernet 0/0/0\n' +
        'R1(config-if)# ipv6 address 2001:db8:acad:1::1/64\n' +
        'R1(config-if)# ipv6 address fe80::1:1 link-local\n' +
        'R1(config-if)# no shutdown\n' +
        '!\n' +
        'R1(config)# interface gigabitethernet 0/0/1\n' +
        'R1(config-if)# ipv6 address 2001:db8:acad:2::1/64\n' +
        'R1(config-if)# ipv6 address fe80::1:2 link-local\n' +
        'R1(config-if)# no shutdown',
      observacao:
        'Observe que o parâmetro link-local diferencia a configuração de um LLA da de um GUA e dispensa o comprimento de prefixo (/64). Além disso, um mesmo LLA (ex.: fe80::1) pode ser reutilizado em interfaces distintas do mesmo roteador, pois seu escopo é restrito a cada enlace.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Por que configurar o LLA manualmente?',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Legibilidade e documentação',
          texto:
            'LLAs automáticos baseados em EUI-64 ou aleatórios são longos e difíceis de memorizar (ex.: fe80::fe99:47ff:fe75:cee0). Configurar fe80::1:1 ou fe80::1 facilita troubleshooting e documentação.',
        },
        {
          rotulo: 'Consistência de gateway padrão',
          texto:
            'Como hosts em uma LAN utilizam o LLA do roteador como gateway padrão, um LLA curto e previsível simplifica a auditoria da tabela de vizinhos e de configurações estáticas.',
        },
        {
          rotulo: 'Reutilização permitida entre enlaces',
          texto:
            'Por não ser roteável e ter significado apenas no enlace conectado à interface, o mesmo LLA (ex.: fe80::1) pode ser configurado tanto em G0/0/0 quanto em G0/0/1 sem gerar conflito de endereço.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Configuração Estática em Hosts e Verificação no IOS',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em um host final (como Windows ou Linux), a configuração manual IPv6 requer três campos básicos: o endereço GUA (ex.: 2001:db8:acad:1::10), o comprimento do prefixo de sub-rede (64) e o endereço do gateway padrão — que normalmente é o LLA do roteador local (fe80::1:1), embora também possa ser seu GUA. Quando o host usa atribuição dinâmica (SLAAC/DHCPv6), o LLA do roteador é aprendido automaticamente como gateway.',
    },
    {
      tipo: 'codigo',
      titulo: 'Verificação das interfaces IPv6 e endereços MAC no roteador R1',
      linguagem: 'cisco',
      codigo:
        'R1# show ipv6 interface brief\n' +
        'GigabitEthernet0/0/0   [up/up]\n' +
        '    FE80::1:1\n' +
        '    2001:DB8:ACAD:1::1\n' +
        'GigabitEthernet0/0/1   [up/up]\n' +
        '    FE80::1:2\n' +
        '    2001:DB8:ACAD:2::1\n' +
        '\n' +
        'R1# show ipv6 interface gigabitethernet 0/0/0\n' +
        'GigabitEthernet0/0/0 is up, line protocol is up\n' +
        '  IPv6 is enabled, link-local address is FE80::1:1\n' +
        '  Global unicast address(es):\n' +
        '    2001:DB8:ACAD:1::1, subnet is 2001:DB8:ACAD:1::/64\n' +
        '  Joined group address(es):\n' +
        '    FF02::1\n' +
        '    FF02::2\n' +
        '    FF02::1:FF01:1',
      observacao:
        'Note os grupos multicast exibidos na saída: FF02::1 (todos os nós), FF02::2 (todos os roteadores, presente porque ipv6 unicast-routing está ativo) e os endereços de nó solicitado correspondentes ao LLA e GUA.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em Cisco IOS, o comando ipv6 unicast-routing vem desabilitado por padrão em roteadores. Esquecer esse comando é um dos erros mais frequentes em laboratórios: a interface pode até exibir [up/up] e aceitar o GUA, mas o roteador não encaminhará pacotes IPv6 entre sub-redes nem ingressará no grupo FF02::2 para enviar mensagens RA aos hosts.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Questões de CLI Cisco IOS costumam trocar a palavra-chave link-local por local-link ou exigir incorretamente máscara /64 ao final do comando de LLA. A sintaxe exata é: ipv6 address fe80::1 link-local. Lembre-se também de que show ipv6 interface brief lista tanto o LLA quanto o GUA em linhas separadas sob o nome da interface.',
    },
  ],
  practiceQuestions: questoes12_3,
};
