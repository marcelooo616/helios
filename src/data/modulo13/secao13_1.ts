import type { LessonSection } from '../../types/course';
import { questoes13_1 } from './questoes/q13_1';

export const secao13_1: LessonSection = {
  id: 'mod13-sec1',
  numero: '13.1',
  titulo: 'Fundamentos do ICMP e Mensagens de Alcance (Echo)',
  tempoLeituraMin: 6,
  palavrasChave: [
    'icmp',
    'icmpv4',
    'icmpv6',
    'rfc 792',
    'rfc 4443',
    'melhor esforco',
    'echo request',
    'echo reply',
    'feedback',
    'camada de rede',
  ],
  resumoCurto:
    'Papel do ICMPv4 e do ICMPv6 como protocolos de controle e retorno na camada de rede, mensagens comuns e mecanismo Echo Request / Echo Reply.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O protocolo IP (tanto na versão 4 quanto na versão 6) opera sob o paradigma de melhor esforço (best-effort), o que significa que ele encaminha pacotes sem oferecer garantias de entrega, ordenação ou notificação nativa de falhas ao remetente. Para suprir a necessidade de retorno operacional e diagnóstico na camada de rede, a suíte TCP/IP utiliza o ICMP (Internet Control Message Protocol).',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O ICMP funciona como um serviço de feedback sobre problemas de entrega, roteamento e alcançabilidade de hosts, operando diretamente encapsulado dentro do pacote IP. Ele está disponível nas duas famílias de endereçamento: ICMPv4 (padronizado pela RFC 792, identificado pelo campo Protocol = 1 no cabeçalho IPv4) e ICMPv6 (padronizado pela RFC 4443, identificado pelo campo Next Header = 58 no cabeçalho IPv6).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estrutura Básica do Cabeçalho e Categorias Comuns',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Toda mensagem ICMP inicia com um cabeçalho mínimo de 4 bytes composto por três campos fundamentais: Tipo (Type, 8 bits), que identifica a classe da mensagem; Código (Code, 8 bits), que especifica a causa exata dentro daquele tipo; e Soma de Verificação (Checksum, 16 bits), que detecta corrupção de dados no cabeçalho e na carga ICMP.',
    },
    {
      tipo: 'lista',
      titulo: 'Mensagens comuns ao ICMPv4 e ao ICMPv6',
      itens: [
        {
          rotulo: 'Alcançabilidade do host (Host Reachability)',
          texto:
            'Utiliza o par Echo Request e Echo Reply para confirmar se um dispositivo de destino está ativo e acessível na rede local ou em uma rede remota.',
        },
        {
          rotulo: 'Destino ou serviço inalcançável (Destination Unreachable)',
          texto:
            'Notifica o remetente quando um roteador ou host de destino não consegue entregar o pacote devido à falta de rota, host inacessível, protocolo não suportado ou porta fechada.',
        },
        {
          rotulo: 'Tempo excedido (Time Exceeded)',
          texto:
            'Avisa a origem quando o contador de tempo de vida do pacote (TTL no IPv4 ou Hop Limit no IPv6) é decrementado até zero em trânsito, evitando loops infinitos de roteamento.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Mecanismo de Verificação de Alcance (Echo)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para testar se um dispositivo está ouvindo na rede, a origem envia uma mensagem Echo Request (solicitação de eco) contendo um identificador e um número de sequência. Caso o destino esteja alcançável e não bloqueie o tráfego ICMP, ele devolve uma mensagem Echo Reply (resposta de eco) espelhando os dados recebidos. Esse par de mensagens constitui a base operacional do utilitário ping.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo inicial entre ICMPv4 e ICMPv6',
      cabecalhos: ['Característica', 'ICMPv4 (RFC 792)', 'ICMPv6 (RFC 4443)'],
      linhas: [
        ['Protocolo de transporte IP', 'Encapsulado diretamente em IPv4', 'Encapsulado diretamente em IPv6'],
        ['Identificador no cabeçalho IP', 'Protocol = 1', 'Next Header = 58'],
        ['Tipo — Echo Request', 'Type 8, Code 0', 'Type 128, Code 0'],
        ['Tipo — Echo Reply', 'Type 0, Code 0', 'Type 129, Code 0'],
        ['Tipo — Destination Unreachable', 'Type 3', 'Type 1'],
        ['Tipo — Time Exceeded', 'Type 11', 'Type 3'],
        ['Recursos adicionais de descoberta', 'Não possui (usa ARP na camada 2)', 'Inclui NDP (RS, RA, NS, NA, Redirect)'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Formato lógico do cabeçalho ICMP (4 bytes iniciais)',
      linguagem: 'text',
      codigo:
        ' 0                   1                   2                   3\n 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1\n+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n|     Type      |     Code      |          Checksum             |\n+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+\n|              Conteúdo específico da mensagem                  |\n+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+',
      observacao:
        'Em mensagens Echo Request/Reply, os 4 bytes seguintes correspondem a Identifier (16 bits) e Sequence Number (16 bits), seguidos pelo payload de teste.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'As mensagens ICMP não são obrigatórias para o encaminhamento normal de dados em IPv4, e muitas organizações configuram firewalls e ACLs para bloquear ou limitar Echo Request e outras respostas de diagnóstico. O objetivo é dificultar o reconhecimento de ativos (varreduras de rede) e mitigar ataques de negação de serviço. No IPv6, entretanto, o bloqueio indiscriminado de todo o ICMPv6 quebra o funcionamento da rede, pois funções essenciais como o Neighbor Discovery dependem dele.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A banca Cesgranrio costuma cobrar duas distinções diretas: o ICMP não torna o IP confiável (ele apenas reporta erros e permite testes, sem retransmitir pacotes perdidos) e não utiliza portas TCP ou UDP, sendo encapsulado diretamente no cabeçalho IP (Protocol 1 no IPv4 e Next Header 58 no IPv6). Memorize também os tipos Echo Request/Reply: 8/0 no ICMPv4 e 128/129 no ICMPv6.',
    },
  ],
  practiceQuestions: questoes13_1,
};
