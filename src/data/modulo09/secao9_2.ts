import type { LessonSection } from '../../types/course';
import { questoes9_2 } from './questoes/q9_2';

export const secao9_2: LessonSection = {
  id: 'mod9-sec2',
  numero: '9.2',
  titulo: 'Protocolo ARP: Solicitação, Resposta e Encapsulamento',
  tempoLeituraMin: 7,
  palavrasChave: [
    'arp',
    'rfc 826',
    'arp request',
    'arp reply',
    'broadcast',
    'unicast',
    'ethertype 0x0806',
    'ff-ff-ff-ff-ff-ff',
    'flooding',
    'gateway padrao',
  ],
  resumoCurto:
    'Funcionamento completo do protocolo ARP em redes IPv4 (RFC 826): encapsulamento Ethernet, fluxo Request em broadcast, Reply em unicast e resolução para redes remotas.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Em redes IPv4, quando um host precisa enviar um pacote, ele conhece o endereço IP de destino (fornecido pelo usuário, por uma aplicação ou por DNS), mas precisa do endereço MAC correspondente para preencher o cabeçalho do quadro Ethernet. O protocolo ARP (Address Resolution Protocol), padronizado pela RFC 826, resolve essa necessidade operando na fronteira entre as camadas 2 e 3.',
    },
    {
      tipo: 'lista',
      titulo: 'As duas funções principais do ARP',
      itens: [
        {
          rotulo: 'Resolução de endereço IPv4 para MAC',
          texto:
            'Descobrir dinamicamente o endereço físico (48 bits) associado a um endereço IPv4 conhecido dentro do mesmo segmento de rede local.',
        },
        {
          rotulo: 'Manutenção da tabela ARP (cache ARP)',
          texto:
            'Armazenar em memória RAM os mapeamentos IPv4-para-MAC aprendidos recentemente, evitando disparar solicitações ARP em broadcast a cada pacote enviado.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Fluxo Passo a Passo: ARP Request e ARP Reply',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Suponha uma rede local 192.168.1.0/24 em que o PC1 (192.168.1.5, MAC 00-11-11-11-11-AA) precisa enviar um ping (ICMP Echo Request) para o PC2 (192.168.1.7, MAC 00-22-22-22-22-CC), mas sua tabela ARP ainda não possui entrada para 192.168.1.7:',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Consulta inicial e espera',
          texto:
            'PC1 consulta sua tabela ARP e não encontra 192.168.1.7. Como não há MAC destino para encapsular o quadro, o pacote ICMP é colocado temporariamente em espera (hold/buffer).',
        },
        {
          rotulo: 'Envio do ARP Request (Broadcast)',
          texto:
            'PC1 gera uma solicitação ARP informando seu próprio IP/MAC e perguntando quem possui o IP alvo 192.168.1.7. A mensagem é encapsulada em um quadro Ethernet com MAC de destino de broadcast (FF-FF-FF-FF-FF-FF) e EtherType 0x0806.',
        },
        {
          rotulo: 'Inundação (flooding) pelo switch',
          texto:
            'Ao receber um quadro com destino FF-FF-FF-FF-FF-FF, o switch Camada 2 inunda o quadro por todas as portas pertencentes à mesma VLAN/rede local, exceto pela porta de entrada por onde o recebeu.',
        },
        {
          rotulo: 'Avaliação nos demais hosts',
          texto:
            'Por se tratar de broadcast de Camada 2, todas as NICs do segmento aceitam o quadro e o repassam ao sistema operacional. Os hosts cujo IPv4 não coincide com 192.168.1.7 descartam a solicitação ARP.',
        },
        {
          rotulo: 'Envio do ARP Reply (Unicast)',
          texto:
            'Apenas PC2 reconhece seu IPv4 alvo (192.168.1.7) e responde com uma mensagem ARP Reply contendo seu endereço MAC (00-22-22-22-22-CC). Diferentemente da solicitação, a resposta é enviada em unicast diretamente ao MAC de PC1.',
        },
        {
          rotulo: 'Atualização do cache e liberação do pacote',
          texto:
            'PC1 recebe o ARP Reply, grava o mapeamento 192.168.1.7 -> 00-22-22-22-22-CC em sua tabela ARP, retira o pacote ICMP da fila de espera, preenche o MAC de destino do quadro Ethernet e efetiva a transmissão.',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo técnico entre as mensagens ARP Request e ARP Reply',
      cabecalhos: ['Campo / Propriedade', 'ARP Request (Solicitação)', 'ARP Reply (Resposta)'],
      linhas: [
        ['Tipo de transmissão L2', 'Broadcast (FF-FF-FF-FF-FF-FF)', 'Unicast (MAC do solicitante)'],
        ['Campo EtherType Ethernet', '0x0806', '0x0806'],
        ['Código Opcode ARP', '1 (Request)', '2 (Reply)'],
        ['MAC alvo no payload ARP', '00-00-00-00-00-00 (desconhecido)', 'MAC do host que solicitou'],
        ['Quem processa na LAN', 'Todos os hosts do domínio de broadcast', 'Apenas o host solicitante'],
        ['Encaminhamento por roteador', 'Não atravessa roteadores', 'Não atravessa roteadores (tráfego local)'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Estrutura simplificada dos quadros ARP no cenário 192.168.1.5 -> 192.168.1.7',
      linguagem: 'text',
      codigo:
        '=== 1. ARP Request (PC1 -> Todos na LAN) ===\n' +
        'Ethernet II:  Dst MAC = FF-FF-FF-FF-FF-FF | Src MAC = 00-11-11-11-11-AA | Type = 0x0806\n' +
        'ARP Payload:  Opcode = 1 (Request)\n' +
        '              Sender IP = 192.168.1.5   | Sender MAC = 00-11-11-11-11-AA\n' +
        '              Target IP = 192.168.1.7   | Target MAC = 00-00-00-00-00-00\n\n' +
        '=== 2. ARP Reply (PC2 -> PC1 em Unicast) ===\n' +
        'Ethernet II:  Dst MAC = 00-11-11-11-11-AA | Src MAC = 00-22-22-22-22-CC | Type = 0x0806\n' +
        'ARP Payload:  Opcode = 2 (Reply)\n' +
        '              Sender IP = 192.168.1.7   | Sender MAC = 00-22-22-22-22-CC\n' +
        '              Target IP = 192.168.1.5   | Target MAC = 00-11-11-11-11-AA',
      observacao:
        'O quadro ARP é encapsulado diretamente no quadro Ethernet (não utiliza cabeçalho IP nem TCP/UDP), sendo identificado pelo EtherType 0x0806 (IPv4 usa 0x0800).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'E Quando o Destino Está em uma Rede Remota?',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Se PC1 (192.168.1.5/24) tentar enviar um ping para um servidor em outra rede (ex.: 172.16.10.20), o mecanismo ARP Request/Reply permanece exatamente igual, mas muda o IP alvo consultado: PC1 não faz ARP pelo IP 172.16.10.20 (que não está em sua LAN), e sim pelo IP do seu gateway padrão (ex.: 192.168.1.1, interface local do roteador R1). Caso o PC1 não possua gateway padrão configurado, a comunicação para redes remotas falhará.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'É comum o primeiro pacote de um comando ping para um host recém-ligado ou nunca acessado sofrer timeout (tempo esgotado) ou maior latência no Windows e no Cisco IOS (ex.: ".!!!!" no roteador). O ponto inicial ocorre exatamente porque o primeiro ICMP Echo Request ficou aguardando a conclusão da troca ARP Request/Reply.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Duas pegadinhas clássicas sobre ARP: afirmar que o ARP Reply também é enviado em broadcast (incorreto — o Reply é unicast) e afirmar que o ARP utiliza pacotes IPv4/UDP para transportar solicitações (incorreto — o ARP é encapsulado diretamente no quadro Ethernet com EtherType 0x0806 e não atravessa roteadores).',
    },
  ],
  practiceQuestions: questoes9_2,
};
