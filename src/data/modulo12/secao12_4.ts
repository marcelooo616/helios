import type { LessonSection } from '../../types/course';
import { questoes12_4 } from './questoes/q12_4';

export const secao12_4: LessonSection = {
  id: 'mod12-sec4',
  numero: '12.4',
  titulo: 'Atribuição Dinâmica de GUA e LLA: SLAAC, DHCPv6 e EUI-64',
  tempoLeituraMin: 9,
  palavrasChave: [
    'icmpv6',
    'ndp',
    'rs',
    'ra',
    'slaac',
    'dhcpv6 stateless',
    'dhcpv6 stateful',
    'eui-64',
    'bit u/l',
    'dad',
  ],
  resumoCurto:
    'Descoberta de roteador via ICMPv6 (RS/RA a cada 200 s), os três métodos dinâmicos (SLAAC, SLAAC + DHCPv6 Stateless e DHCPv6 Stateful), cálculo EUI-64 passo a passo com inversão do 7º bit, geração aleatória e DAD.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Na atribuição dinâmica de endereços IPv6, o roteador assume papel central por meio do protocolo **ICMPv6** (mensagens do NDP — Neighbor Discovery Protocol). Duas mensagens conduzem a configuração inicial de um host:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'RS — Router Solicitation (ICMPv6 tipo 133)',
          texto:
            'Enviada pelo host recém-iniciado para o grupo multicast de todos os roteadores (FF02::2), solicitando imediatamente um anúncio de roteador sem aguardar o intervalo periódico.',
        },
        {
          rotulo: 'RA — Router Advertisement (ICMPv6 tipo 134)',
          texto:
            'Enviada pelos roteadores IPv6 (com ipv6 unicast-routing ativo) para todos os nós (FF02::1) a cada 200 segundos ou em resposta a um RS. Informa o prefixo da rede, comprimento do prefixo, LLA do roteador (gateway padrão) e qual método o host deve usar para obter seu GUA e demais parâmetros.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Os Três Métodos Dinâmicos Anunciados na Mensagem RA',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo dos métodos de autoconfiguração dinâmica IPv6 (flags M e O no RA)',
      cabecalhos: ['Método', 'Flags no RA', 'Origem do GUA', 'Origem do DNS / Domínio', 'Gateway Padrão'],
      linhas: [
        [
          'SLAAC somente (Padrão)',
          'M = 0, O = 0',
          'Host gera sozinho (prefixo do RA + IID local)',
          'Opcional via RDNSS no RA (ou não fornecido)',
          'LLA do roteador (do RA)',
        ],
        [
          'SLAAC + DHCPv6 Stateless',
          'M = 0, O = 1',
          'Host gera sozinho (prefixo do RA + IID local)',
          'Servidor DHCPv6 stateless (não mantém tabela de concessões)',
          'LLA do roteador (do RA)',
        ],
        [
          'DHCPv6 Stateful',
          'M = 1, O = 0 ou 1',
          'Servidor DHCPv6 stateful (mantém estado/concessões)',
          'Servidor DHCPv6 stateful',
          'LLA do roteador (do RA)',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Geração do ID de Interface (64 bits): EUI-64 vs. Aleatório',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando o host utiliza SLAAC (ou quando um roteador Cisco IOS gera um LLA automaticamente), ele precisa criar um ID de interface de 64 bits. Há dois métodos principais: geração aleatória (padrão no Windows desde o Vista/Windows 10 e em sistemas modernos, visando privacidade ao evitar expor o endereço MAC) e o processo **IEEE EUI-64** (Extended Unique Identifier de 64 bits), padrão para geração automática de LLA no Cisco IOS e configurável em GUA com a palavra-chave eui-64.',
    },
    {
      tipo: 'codigo',
      titulo: 'Passo a passo do cálculo EUI-64 (exemplo: MAC FC-99-47-75-CE-E0)',
      linguagem: 'text',
      codigo:
        'Endereço MAC original (48 bits):  FC-99-47-75-CE-E0\n' +
        'Passo 1 — Dividir ao meio (24 + 24 bits):  FC:99:47  |  75:CE:E0\n' +
        'Passo 2 — Inserir FFFE (16 bits) no meio:  FC:99:47  |  FF:FE  |  75:CE:E0\n' +
        'Passo 3 — Inverter o 7º bit (bit U/L) do 1º octeto (FC):\n' +
        '   FC em binário:  1111 11[0]0\n' +
        '   Invertido:      1111 11[1]0  =  FE em hexadecimal\n' +
        'Passo 4 — Agrupar em 4 hextetos:\n' +
        '   ID de Interface EUI-64: fe99:47ff:fe75:cee0\n' +
        '   LLA resultante:         fe80::fe99:47ff:fe75:cee0',
      observacao:
        'Outros exemplos práticos validados: 00-1A-2B-3C-4D-5E gera 021a:2bff:fe3c:4d5e (00 -> 02); já 02-00-5E-10-00-01 gera 0000:5eff:fe10:0001 (02 -> 00, pois o 7º bit passa de 1 para 0).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Detecção de Endereço Duplicado (DAD)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Independentemente de o endereço unicast ter sido atribuído estaticamente, por SLAAC (aleatório ou EUI-64) ou por DHCPv6, o dispositivo executa o processo **DAD (Duplicate Address Detection)** antes de ativá-lo. O host envia uma mensagem ICMPv6 Neighbor Solicitation (NS) tendo o próprio endereço candidato como alvo. Caso receba uma resposta Neighbor Advertisement (NA) de outro nó, conclui que o endereço está duplicado e não o utiliza; se não houver resposta, o endereço é considerado exclusivo. Esse mecanismo cumpre papel análogo ao ARP gratuito do IPv4.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em Cisco IOS, ao executar ipv6 address 2001:db8:acad:1::/64 eui-64 em uma interface, o roteador preenche os 64 bits finais usando o MAC queimado na placa (burned-in address). Já em estações Windows, o uso de IID aleatório evita que servidores externos rastreiem a placa física do usuário pela internet.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção a duas pegadinhas recorrentes da Cesgranrio: (1) no EUI-64, o bit invertido é o **7º bit** (bit U/L, contando da esquerda para a direita no primeiro byte), e o valor somado/subtraído é 2 (XOR com 0x02), **não** 1; (2) no método DHCPv6 Stateful, o servidor entrega o GUA e o DNS, mas o **gateway padrão continua sendo fornecido pelo roteador via mensagem RA** (seu próprio LLA).',
    },
  ],
  practiceQuestions: questoes12_4,
};
