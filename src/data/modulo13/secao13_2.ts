import type { LessonSection } from '../../types/course';
import { questoes13_2 } from './questoes/q13_2';

export const secao13_2: LessonSection = {
  id: 'mod13-sec2',
  numero: '13.2',
  titulo: 'Mensagens de Destino Inalcançável e Tempo Excedido',
  tempoLeituraMin: 7,
  palavrasChave: [
    'destination unreachable',
    'time exceeded',
    'ttl',
    'hop limit',
    'type 3',
    'type 11',
    'codigo 0',
    'codigo 1',
    'codigo 2',
    'codigo 3',
    'codigo 4',
    'loop de roteamento',
  ],
  resumoCurto:
    'Códigos de Destination Unreachable no ICMPv4 e ICMPv6, funcionamento de Time Exceeded e papel preventivo do TTL e do Hop Limit contra loops de roteamento.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Quando um pacote IP não consegue alcançar seu destino final, o equipamento responsável pelo descarte — geralmente um roteador intermediário ou o próprio host de destino — pode enviar uma mensagem ICMP de notificação de erro de volta ao endereço IP de origem. As duas mensagens de erro mais cobradas em provas e diagnósticos de infraestrutura são Destination Unreachable e Time Exceeded.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Destination Unreachable: Códigos ICMPv4 e ICMPv6',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A mensagem Destination Unreachable informa que um destino, serviço, protocolo ou porta não pôde ser alcançado. Embora o propósito seja o mesmo em IPv4 e IPv6, o número do tipo e a codificação específica variam entre o ICMPv4 (Type 3, RFC 792) e o ICMPv6 (Type 1, RFC 4443).',
    },
    {
      tipo: 'tabela',
      legenda: 'Códigos principais de Destination Unreachable — ICMPv4 (Type 3)',
      cabecalhos: ['Código', 'Descrição (ICMPv4)', 'Causa Típica na Rede'],
      linhas: [
        ['0', 'Net Unreachable (Rede inalcançável)', 'Roteador não possui rota na tabela para a rede de destino.'],
        ['1', 'Host Unreachable (Host inalcançável)', 'Rede conhecida, mas o host final não responde ao ARP ou está offline.'],
        ['2', 'Protocol Unreachable (Protocolo inalcançável)', 'Host alcançado, mas não suporta o protocolo de camada superior indicado.'],
        ['3', 'Port Unreachable (Porta inalcançável)', 'Serviço UDP/aplicação não está escutando na porta de destino informada.'],
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Códigos principais de Destination Unreachable — ICMPv6 (Type 1)',
      cabecalhos: ['Código', 'Descrição (ICMPv6)', 'Causa Típica na Rede'],
      linhas: [
        ['0', 'No route to destination (Sem rota para o destino)', 'Inexistência de entrada na tabela de roteamento IPv6 para o prefixo.'],
        ['1', 'Communication administratively prohibited', 'Bloqueio explícito imposto por firewall ou lista de controle de acesso (ACL).'],
        ['2', 'Beyond scope of source address', 'Origem com escopo limitado (ex.: link-local) tentando alcançar destino fora do escopo.'],
        ['3', 'Address unreachable (Endereço inalcançável)', 'Falha na resolução de vizinho (NDP) ou host inacessível no link final.'],
        ['4', 'Port unreachable (Porta inalcançável)', 'Nenhuma aplicação escutando na porta UDP/camada superior especificada.'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Time Exceeded, TTL e Hop Limit',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para impedir que pacotes fiquem circulando indefinidamente em caso de loop de roteamento, todo pacote IP carrega um contador decrescente de saltos: o campo TTL (Time To Live, 8 bits) no cabeçalho IPv4 e o campo Hop Limit (Limite de Saltos, 8 bits) no cabeçalho IPv6. A cada roteador atravessado (salto), esse valor é decrementado em 1 unidade antes do reencaminhamento.',
    },
    {
      tipo: 'lista',
      titulo: 'Ciclo de descarte e notificação de tempo excedido',
      ordenada: true,
      itens: [
        {
          rotulo: 'Decremento por salto',
          texto:
            'Quando o roteador recebe um pacote cujo destino está em outra rede, reduz o TTL (ou Hop Limit) em 1 antes de encaminhá-lo à próxima interface.',
        },
        {
          rotulo: 'Atingimento do valor zero',
          texto:
            'Se o campo chegar a 0 após o decremento, o roteador não encaminha o pacote adiante e o descarta imediatamente.',
        },
        {
          rotulo: 'Envio do aviso à origem',
          texto:
            'O roteador gera uma mensagem Time Exceeded (ICMPv4 Type 11, Code 0; ou ICMPv6 Type 3, Code 0) e a envia de volta ao endereço IP de origem do pacote descartado.',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo de Time Exceeded entre ICMPv4 e ICMPv6',
      cabecalhos: ['Versão', 'Tipo', 'Código 0', 'Código 1'],
      linhas: [
        ['ICMPv4', 'Type 11', 'TTL excedido em trânsito (TTL = 0)', 'Tempo de remontagem de fragmento excedido'],
        ['ICMPv6', 'Type 3', 'Hop Limit excedido em trânsito (Hop Limit = 0)', 'Tempo de remontagem de fragmento excedido'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Interpretação de erro ICMPv4 no debug do Cisco IOS',
      linguagem: 'text',
      codigo:
        'R1# debug ip icmp\nICMP packet debugging is on\n\n*Mar  1 00:14:22.105: ICMP: dst (192.168.30.1) host unreachable rcv from 192.168.20.2\n*Mar  1 00:14:28.412: ICMP: time exceeded rcvd from 10.0.12.2\n*Mar  1 00:14:35.890: ICMP: dst (192.168.10.50) port unreachable sent to 192.168.10.1',
      observacao:
        'Na primeira linha, o roteador 192.168.20.2 enviou Type 3 Code 1. Na segunda, o salto 10.0.12.2 retornou Type 11 Code 0 por TTL zerado. Na terceira, R1 emitiu Type 3 Code 3 para uma porta UDP fechada.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'O mecanismo de TTL/Hop Limit também serve como base do utilitário traceroute/tracert. Ao enviar pacotes com TTL inicialmente igual a 1 e incrementá-lo progressivamente, a origem provoca intencionalmente mensagens Time Exceeded em cada roteador do caminho, descobrindo salto a salto toda a rota até o destino.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção à pegadinha clássica entre os códigos do Destination Unreachable ICMPv4: código 0 é rede, código 1 é host, código 2 é protocolo e código 3 é porta. Não confunda também o número do tipo entre versões: Type 3 é Destination Unreachable no ICMPv4, mas representa Time Exceeded no ICMPv6! E lembre-se de que TTL é medido em saltos (roteadores atravessados), não em segundos.',
    },
  ],
  practiceQuestions: questoes13_2,
};
