import type { LessonSection } from '../../types/course';
import { questoes12_5 } from './questoes/q12_5';

export const secao12_5: LessonSection = {
  id: 'mod12-sec5',
  numero: '12.5',
  titulo: 'Endereços Multicast IPv6 Bem Conhecidos e Nó Solicitado',
  tempoLeituraMin: 7,
  palavrasChave: [
    'multicast ipv6',
    'ff00::/8',
    'ff02::1',
    'ff02::2',
    'solicited-node',
    'no solicitado',
    '33-33',
    'camada 2',
  ],
  resumoCurto:
    'Estrutura FF00::/8, uso exclusivo como endereço de destino, grupos bem conhecidos FF02::1 (todos os nós) e FF02::2 (todos os roteadores), endereço multicast de nó solicitado (FF02::1:FF00:0/104) e mapeamento Ethernet 33-33-.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'No IPv6, todo endereço multicast inicia com o prefixo **FF00::/8** (oito primeiros bits iguais a 1). Assim como no IPv4, endereços multicast **só podem aparecer como endereço de destino** no cabeçalho IPv6 — o endereço de origem é obrigatoriamente um endereço unicast (ou :: em casos específicos iniciais como DAD).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Endereços Multicast IPv6 Bem Conhecidos (Well-Known)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Endereços multicast bem conhecidos são reservados pela IANA para grupos predefinidos de dispositivos. O dígito 2 em FF02 indica escopo de **link local** (os pacotes não são encaminhados por roteadores para fora do enlace).',
    },
    {
      tipo: 'tabela',
      legenda: 'Principais endereços multicast IPv6 bem conhecidos (escopo link-local FF02)',
      cabecalhos: ['Endereço Multicast', 'Grupo de Destino', 'Aplicação Típica'],
      linhas: [
        [
          'FF02::1',
          'Todos os nós IPv6 (All-Nodes)',
          'Recebido por todas as interfaces IPv6 no link (hosts e roteadores). Usado em mensagens RA periódicas.',
        ],
        [
          'FF02::2',
          'Todos os roteadores IPv6 (All-Routers)',
          'Recebido apenas por roteadores com ipv6 unicast-routing ativo. Usado em mensagens RS enviadas por hosts.',
        ],
        [
          'FF02::1:2',
          'Todos os servidores e agentes de relay DHCPv6',
          'Descoberta e solicitação de parâmetros ao servidor ou relay DHCPv6 no link.',
        ],
        [
          'FF02::5 / FF02::6',
          'Roteadores OSPFv3 (Todos / DR e BDR)',
          'Troca de pacotes Hellos e atualizações de roteamento OSPFv3.',
        ],
        [
          'FF02::9 / FF02::A',
          'Roteadores RIPng / EIGRPv6',
          'Anúncios e vizinhança para RIPng (FF02::9) e EIGRPv6 (FF02::A).',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Multicast de Nó Solicitado (Solicited-Node Multicast)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O endereço multicast de nó solicitado (Solicited-Node) tem papel fundamental na resolução de endereços (substituindo o ARP broadcast do IPv4) e na detecção de endereços duplicados (DAD). Em vez de enviar uma solicitação para todos os hosts (FF02::1), o dispositivo deriva um endereço multicast específico combinando o prefixo fixo **FF02::1:FF00:0/104** com os **24 bits menos significativos** (últimos 6 dígitos hexadecimais) do endereço unicast alvo (GUA ou LLA).',
    },
    {
      tipo: 'codigo',
      titulo: 'Derivação do Solicited-Node e do endereço MAC Ethernet multicast',
      linguagem: 'text',
      codigo:
        'Endereço Unicast IPv6 de destino:   2001:0db8:acad:0001:0000:0000:abcd:1234\n' +
        'Últimos 24 bits (6 dígitos hex):    cd:1234\n' +
        '\n' +
        'Prefixo fixo /104:                  FF02:0000:0000:0000:0000:0001:FF__\n' +
        'Endereço Solicited-Node (L3):       FF02::1:FFCD:1234\n' +
        '\n' +
        'Mapeamento Ethernet Multicast (L2): 33-33- + últimos 32 bits do IPv6 multicast\n' +
        'MAC Multicast resultante:           33-33-FF-CD-12-34',
      observacao:
        'A placa de rede (NIC) processa a filtragem diretamente na camada 2 (Ethernet) comparando o MAC 33-33-FF-CD-12-34. Hosts cujos 24 bits finais não coincidem descartam o quadro na NIC, evitando interromper a CPU e a camada 3.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Se dois hosts tiverem o mesmo final de 24 bits (situação muito rara, mas possível), ambos ingressam no mesmo grupo Solicited-Node. A NIC aceita o quadro em L2 e a camada 3 conclui a verificação comparando os 128 bits completos do endereço IPv6 destino. Na imensa maioria dos casos, porém, apenas o host realmente procurado sobe o pacote até a camada 3.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Memorize três números para questões de multicast IPv6: (1) FF02::1 = todos os nós; FF02::2 = todos os roteadores; (2) o Solicited-Node usa os últimos **24 bits** do unicast anexados a **FF02::1:FF00:0/104**; e (3) no Ethernet, endereços multicast IPv6 usam o prefixo MAC **33-33-** seguido dos últimos **32 bits** do endereço multicast IPv6 (diferente do IPv4, que usa 01-00-5E- + 23 bits).',
    },
  ],
  practiceQuestions: questoes12_5,
};
