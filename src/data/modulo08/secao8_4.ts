import type { LessonSection } from '../../types/course';
import { questoes8_4 } from './questoes/q8_4';

export const secao8_4: LessonSection = {
  id: 'mod8-sec4',
  numero: '8.4',
  titulo: 'Decisão de Encaminhamento no Host e Gateway Padrão',
  tempoLeituraMin: 7,
  palavrasChave: [
    'host',
    'loopback',
    '127.0.0.1',
    '::1',
    'host local',
    'host remoto',
    'gateway padrao',
    'default gateway',
    'netstat -r',
    'route print',
  ],
  resumoCurto:
    'Como um host determina se o destino é loopback, local ou remoto, requisitos do gateway padrão e inspeção da tabela de rotas no Windows.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Todo pacote IP nasce em um dispositivo final de origem. Antes mesmo de transmitir o quadro na rede física, cada host mantém sua própria tabela de roteamento local para decidir para onde encaminhar o pacote recém-criado.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Os Três Destinos Possíveis de um Pacote Originado no Host',
    },
    {
      tipo: 'tabela',
      legenda: 'Classificação do destino pelo dispositivo de origem',
      cabecalhos: ['Tipo de Destino', 'Critério de Identificação', 'Ação de Encaminhamento'],
      linhas: [
        [
          'Si mesmo (Loopback)',
          'IPv4: 127.0.0.1 (rede 127.0.0.0/8) | IPv6: ::1',
          'O pacote é redirecionado para a própria pilha TCP/IP do host (útil para testes internos), sem sair pela placa de rede.',
        ],
        [
          'Host Local',
          'Destino pertence à mesma rede/sub-rede (LAN) da origem.',
          'Encaminhado diretamente pela interface do host até o destino na LAN, sem depender de roteador.',
        ],
        [
          'Host Remoto',
          'Destino pertence a uma rede lógica distinta da origem.',
          'Encaminhado ao gateway padrão (default gateway), que se encarrega de roteá-lo para fora da LAN.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Como o Host Decide se o Destino é Local ou Remoto',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Em redes IPv4',
          texto:
            'O host usa seu próprio endereço IPv4 e sua máscara de sub-rede (operação lógica AND) para extrair o endereço de rede local e compará-lo com o endereço IPv4 de destino. Se coincidirem, o destino é local; caso contrário, é remoto.',
        },
        {
          rotulo: 'Em redes IPv6',
          texto:
            'O host utiliza o endereço de rede e o comprimento do prefixo anunciados pelo roteador local para determinar se o endereço IPv6 de destino pertence ao mesmo link local ou a uma rede remota.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Gateway Padrão (Default Gateway): Função e Requisitos',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O gateway padrão é o dispositivo de camada 3 (roteador ou switch Layer 3) que atua como porta de saída da rede local para outras redes. Na tabela de roteamento do host, ele corresponde à rota padrão — também conhecida como rota de último recurso (0.0.0.0 com máscara 0.0.0.0 em IPv4).',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Mesma rede local',
          texto:
            'O endereço IP do gateway padrão deve estar obrigatoriamente dentro do mesmo intervalo de sub-rede que o host.',
        },
        {
          rotulo: 'Encaminhamento externo',
          texto:
            'O gateway precisa estar habilitado para aceitar pacotes destinados a redes externas e encaminhá-los para fora da LAN.',
        },
        {
          rotulo: 'Conhecimento de roteamento',
          texto:
            'O gateway deve conseguir rotear os pacotes em direção às redes remotas (por rotas estáticas, dinâmicas ou outra rota padrão).',
        },
        {
          rotulo: 'Formas de configuração no host',
          texto:
            'Em IPv4, o gateway é definido manualmente (estático) ou recebido automaticamente via DHCP. Em IPv6, pode ser configurado manualmente ou obtido via anúncio do roteador local (RA / Router Advertisement).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Inspecionando a Tabela de Rotas do Host no Windows',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em estações Windows, a tabela de roteamento local pode ser visualizada com os comandos netstat -r ou route print. Ambas as saídas exibem a rota padrão, o endereço de loopback, a rede local, o próprio endereço da interface e endereços de broadcast/multicast.',
    },
    {
      tipo: 'codigo',
      titulo: 'Saída típica do comando route print (ou netstat -r) no Windows',
      linguagem: 'text',
      codigo:
        'C:\\> netstat -r\n' +
        '===========================================================================\n' +
        'IPv4 Tabela de Rotas\n' +
        '===========================================================================\n' +
        'Rotas ativas:\n' +
        'Endereço de Rede          Máscara   Ender. Gateway       Interface   Custo\n' +
        '          0.0.0.0          0.0.0.0     192.168.10.1    192.168.10.10     25\n' +
        '        127.0.0.0        255.0.0.0      No vínculo         127.0.0.1    331\n' +
        '        127.0.0.1  255.255.255.255      No vínculo         127.0.0.1    331\n' +
        '     192.168.10.0    255.255.255.0      No vínculo     192.168.10.10    281\n' +
        '    192.168.10.10  255.255.255.255      No vínculo     192.168.10.10    281\n' +
        '   192.168.10.255  255.255.255.255      No vínculo     192.168.10.10    281\n' +
        '        224.0.0.0        240.0.0.0      No vínculo     192.168.10.10    281\n' +
        '  255.255.255.255  255.255.255.255      No vínculo     192.168.10.10    281',
      observacao:
        'A primeira linha (0.0.0.0 / 0.0.0.0) aponta para 192.168.10.1 — o gateway padrão configurado no host cuja interface local possui IP 192.168.10.10.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Se um usuário consegue acessar impressoras e servidores na mesma sala (LAN), mas não abre sites externos nem alcança servidores da matriz, uma das primeiras verificações é checar se o gateway padrão está configurado corretamente e pertence à mesma sub-rede do host.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Fique atento a questões que descrevem um host sem gateway padrão (ou com gateway incorreto): a comunicação interna dentro da mesma LAN continua funcionando normalmente, pois não usa o roteador; somente o tráfego destinado a redes remotas falha.',
    },
  ],
  practiceQuestions: questoes8_4,
};
