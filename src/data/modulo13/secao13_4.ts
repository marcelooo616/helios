import type { LessonSection } from '../../types/course';
import { questoes13_4 } from './questoes/q13_4';

export const secao13_4: LessonSection = {
  id: 'mod13-sec4',
  numero: '13.4',
  titulo: 'Testes de Conectividade com o Utilitário Ping',
  tempoLeituraMin: 6,
  palavrasChave: [
    'ping',
    'loopback',
    '127.0.0.1',
    '::1',
    'gateway padrao',
    'host remoto',
    'rtt',
    'arp',
    'ndp',
    'codigos ios',
  ],
  resumoCurto:
    'Funcionamento do utilitário ping em IPv4 e IPv6, perda típica do primeiro pacote, roteiro progressivo (loopback, gateway e remoto) e códigos de saída do Cisco IOS.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O utilitário ping é a ferramenta mais imediata para testar a alcançabilidade em camada 3 tanto em redes IPv4 quanto em IPv6. Ele gera uma sequência de mensagens ICMP Echo Request destinadas ao endereço informado e aguarda as respectivas mensagens ICMP Echo Reply. Ao final do teste, exibe a taxa de sucesso ou perda de pacotes e o tempo de ida e volta (RTT — Round-Trip Time).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Metodologia Progressiva de Diagnóstico com Ping',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em um atendimento de incidente corporativo, executar pings de forma estruturada — do local para o remoto — permite isolar rapidamente se a falha está no próprio host, na rede local (LAN) ou no roteamento externo.',
    },
    {
      tipo: 'lista',
      titulo: 'Ordem recomendada dos testes de conectividade',
      ordenada: true,
      itens: [
        {
          rotulo: 'Ping no endereço de loopback local (127.0.0.1 ou ::1)',
          texto:
            'Confirma que a pilha de protocolos TCP/IP interna do próprio sistema operacional está corretamente instalada e operacional, sem enviar quadros pela interface física de rede.',
        },
        {
          rotulo: 'Ping no gateway padrão (default gateway)',
          texto:
            'Valida a conectividade física e lógica na rede local até a interface do roteador de saída. Se responder, confirma enlace, endereçamento IP/máscara locais e operação básica do gateway.',
        },
        {
          rotulo: 'Ping no host remoto',
          texto:
            'Testa o roteamento através de uma ou mais sub-redes intermediárias até o destino final. O sucesso nesse teste elimina problemas na rede interna e na configuração básica de saída do host.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Por que o Primeiro Pacote Costuma Falhar?',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Ao disparar um ping para um destino recém-acessado no mesmo enlace ou para o gateway padrão, é comum observar a perda do primeiro pacote (por exemplo, taxa de sucesso de 80% no Cisco IOS, exibida como .!!!!). Isso ocorre porque, antes de encapsular o primeiro Echo Request em um quadro Ethernet, o host precisa descobrir o endereço MAC correspondente via ARP (no IPv4) ou via NDP com NS/NA (no IPv6). Enquanto essa resolução de camada 2 acontece, o temporizador de resposta do primeiro ping pode expirar.',
    },
    {
      tipo: 'tabela',
      legenda: 'Principais caracteres de saída do comando ping no Cisco IOS',
      cabecalhos: ['Símbolo', 'Significado no Cisco IOS'],
      linhas: [
        ['!', 'Resposta Echo Reply recebida com sucesso.'],
        ['.', 'Tempo limite excedido (timeout) antes de receber a resposta.'],
        ['U', 'Mensagem Destination Unreachable recebida de um roteador ou destino.'],
        ['Q', 'Destino ocupado demais (Source Quench).'],
        ['M', 'Pacote não pôde ser fragmentado (bit DF ativo e MTU excedido).'],
        ['?', 'Tipo de pacote desconhecido.'],
        ['&', 'Tempo de vida do pacote (TTL) excedido em trânsito.'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplos reais de execução do ping no Windows e no Cisco IOS',
      linguagem: 'text',
      codigo:
        'C:\\> ping 192.168.30.1\n\nDisparando 192.168.30.1 com 32 bytes de dados:\nResposta de 192.168.30.1: bytes=32 tempo=2ms TTL=126\nResposta de 192.168.30.1: bytes=32 tempo=1ms TTL=126\nResposta de 192.168.30.1: bytes=32 tempo=1ms TTL=126\nResposta de 192.168.30.1: bytes=32 tempo=1ms TTL=126\n\nEstatísticas do Ping para 192.168.30.1:\n    Pacotes: Enviados = 4, Recebidos = 4, Perdidos = 0 (0% de perda),\n\nR1# ping 192.168.30.1\nType escape sequence to abort.\nSending 5, 100-byte ICMP Echos to 192.168.30.1, timeout is 2 seconds:\n.!!!!\nSuccess rate is 80 percent (4/5), round-trip min/avg/max = 1/2/4 ms\n\nR1# ping ipv6 2001:DB8:ACAD:30::1\nType escape sequence to abort.\nSending 5, 100-byte ICMP Echos to 2001:DB8:ACAD:30::1, timeout is 2 seconds:\n!!!!!\nSuccess rate is 100 percent (5/5), round-trip min/avg/max = 1/2/4 ms',
      observacao:
        'Por padrão, o Windows envia 4 solicitações Echo Request de 32 bytes, enquanto o Cisco IOS envia 5 solicitações de 100 bytes com timeout de 2 segundos cada.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Na saída do ping no Windows, o valor de TTL exibido (como TTL=126) indica o TTL restante do Echo Reply recebido após atravessar os roteadores no retorno. Se um host Windows de destino inicia respostas com TTL padrão 128 e retorna 126, significa que o pacote de resposta passou por 2 roteadores antes de chegar à origem. Já no Linux/Cisco IOS, os TTLs iniciais padrão costumam ser 64 e 255, respectivamente.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Por razões de segurança, muitos administradores bloqueiam respostas ICMP em gateways padrão, firewalls e servidores de produção. Portanto, um ping sem resposta não comprova isoladamente que o host esteja desligado ou que o serviço web/TCP esteja fora do ar. Além disso, lembre-se de que o ping no loopback (127.0.0.1 ou ::1) não valida o cabo de rede nem o funcionamento do switch.',
    },
  ],
  practiceQuestions: questoes13_4,
};
