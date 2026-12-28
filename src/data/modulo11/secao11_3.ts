import type { LessonSection } from '../../types/course';
import { questoes11_3 } from './questoes/q11_3';

export const secao11_3: LessonSection = {
  id: 'mod11-sec3',
  numero: '11.3',
  titulo: 'Endereços Públicos, Privados (RFC 1918), Especiais e IANA/RIRs',
  tempoLeituraMin: 7,
  palavrasChave: [
    'ip publico',
    'ip privado',
    'rfc 1918',
    'nat',
    'loopback',
    'apipa',
    '169.254.0.0/16',
    'cgnat',
    '100.64.0.0/10',
    'iana',
    'lacnic',
  ],
  resumoCurto:
    'Distinção entre IPv4 públicos e privados (RFC 1918), papel do NAT, blocos especiais reservados pela IETF (loopback, APIPA, CGNAT, TEST-NET), legado classful e governança global IANA/RIRs.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Com cerca de 4,3 bilhões de endereços possíveis (2^32), o espaço IPv4 mostrou-se insuficiente diante do crescimento exponencial de dispositivos conectados à internet. Para retardar o esgotamento e organizar a alocação mundial, a engenharia de redes combinou três frentes: a reserva de blocos privados reutilizáveis internamente (RFC 1918), o uso de tradução de endereços (NAT) e a governança hierárquica liderada pela IANA e pelos registros regionais (RIRs).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Endereços Públicos vs. Endereços Privados (RFC 1918)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Endereços IPv4 públicos',
          texto:
            'São globalmente únicos e roteáveis diretamente na internet pública. Nenhum equipamento ou organização pode utilizar um endereço público pertencente a terceiros na internet sem autorização.',
        },
        {
          rotulo: 'Endereços IPv4 privados (RFC 1918)',
          texto:
            'São reservados exclusivamente para uso interno em redes corporativas e domésticas. Não são roteáveis na internet global — os roteadores de provedores descartam pacotes cuja origem ou destino seja um endereço privado.',
        },
        {
          rotulo: 'Papel do NAT (RFC 3022)',
          texto:
            'O Network Address Translation permite que milhares de hosts com endereços privados internos acessem a internet compartilhando um ou poucos endereços IPv4 públicos no roteador de borda ou firewall.',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Os três blocos de endereços IPv4 privados definidos pela RFC 1918',
      cabecalhos: ['Prefixo CIDR', 'Faixa de Endereços', 'Máscara de Sub-rede', 'Total de Endereços', 'Equivalente em Redes /24'],
      linhas: [
        ['10.0.0.0/8', '10.0.0.0 até 10.255.255.255', '255.0.0.0', '16.777.216', '65.536 redes /24'],
        ['172.16.0.0/12', '172.16.0.0 até 172.31.255.255', '255.240.0.0', '1.048.576', '4.096 redes /24'],
        ['192.168.0.0/16', '192.168.0.0 até 192.168.255.255', '255.255.0.0', '65.536', '256 redes /24'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Endereços IPv4 de Uso Especial (RFC 6890)',
    },
    {
      tipo: 'tabela',
      legenda: 'Blocos IPv4 reservados com finalidades operacionais específicas',
      cabecalhos: ['Bloco CIDR', 'Denominação / RFC', 'Finalidade e Comportamento'],
      linhas: [
        ['0.0.0.0/8', 'Esta rede / Rota padrão (RFC 1122)', 'Origem temporária em DHCP; 0.0.0.0/0 representa a rota padrão (default route).'],
        ['100.64.0.0/10', 'CGNAT / Shared Address Space (RFC 6598)', 'Faixa de 100.64.0.0 a 100.127.255.255 usada por operadoras (Carrier-Grade NAT) entre roteador do assinante e core do ISP.'],
        ['127.0.0.0/8', 'Loopback (RFC 1122)', 'Testes internos da pilha TCP/IP local (tipicamente 127.0.0.1). O pacote não sai para o meio físico.'],
        ['169.254.0.0/16', 'Link-Local / APIPA (RFC 3927)', 'Autoconfiguração automática pelo SO (169.254.0.1 a 169.254.255.254) quando o cliente não consegue contatar o servidor DHCP.'],
        ['192.0.2.0/24', 'TEST-NET-1 (RFC 5737)', 'Reservado exclusivamente para documentação, livros e exemplos didáticos (não roteável na internet).'],
        ['198.51.100.0/24', 'TEST-NET-2 (RFC 5737)', 'Reservado para documentação e laboratórios técnicos.'],
        ['203.0.113.0/24', 'TEST-NET-3 (RFC 5737)', 'Reservado para documentação e exemplos de configuração.'],
        ['224.0.0.0/4', 'Multicast (RFC 5771)', 'Faixa de 224.0.0.0 a 239.255.255.255 destinada a grupos multicast.'],
        ['240.0.0.0/4', 'Reservado / Experimental (RFC 1112)', 'Faixa de 240.0.0.0 a 255.255.255.254 reservada para uso futuro (exceto 255.255.255.255, broadcast limitado).'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Endereçamento Classful Legado (Referência Histórica)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Antes da adoção do CIDR em 1993 (RFC 1518/1519), os endereços IPv4 eram rigidamente divididos em classes fixas determinadas pelos bits mais significativos do primeiro octeto. Embora o roteamento atual seja sem classes (classless), o reconhecimento dessas faixas ainda aparece em questões de concurso.',
    },
    {
      tipo: 'tabela',
      legenda: 'Classes históricas do endereçamento IPv4 classful',
      cabecalhos: ['Classe', 'Bits Iniciais', 'Faixa do 1º Octeto', 'Máscara Padrão', 'Uso Principal'],
      linhas: [
        ['A', '0xxxxxxx', '1 a 126 (0 e 127 reservados)', '255.0.0.0 (/8)', 'Unicast — redes muito grandes'],
        ['B', '10xxxxxx', '128 a 191', '255.255.0.0 (/16)', 'Unicast — redes médias a grandes'],
        ['C', '110xxxxx', '192 a 223', '255.255.255.0 (/24)', 'Unicast — redes pequenas'],
        ['D', '1110xxxx', '224 a 239', 'Não se aplica', 'Multicast'],
        ['E', '1111xxxx', '240 a 255', 'Não se aplica', 'Experimental / reservado'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Governança Global: IANA e Registros Regionais (RIRs)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'IANA (Internet Assigned Numbers Authority)',
          texto:
            'Órgão global responsável pela coordenação dos blocos IPv4 e IPv6, números de sistemas autônomos (ASNs) e parâmetros de protocolo. Distribui grandes blocos aos cinco RIRs.',
        },
        {
          rotulo: 'ARIN (American Registry for Internet Numbers)',
          texto: 'Atende América do Norte (EUA, Canadá e parte do Caribe).',
        },
        {
          rotulo: 'RIPE NCC (Réseaux IP Européens Network Coordination Centre)',
          texto: 'Atende Europa, Oriente Médio e partes da Ásia Central.',
        },
        {
          rotulo: 'APNIC (Asia-Pacific Network Information Centre)',
          texto: 'Atende região da Ásia-Pacífico e Oceania.',
        },
        {
          rotulo: 'LACNIC (Latin America and Caribbean Network Information Centre)',
          texto:
            'Atende América Latina e Caribe. No Brasil, a delegação nacional de blocos IP e ASNs ocorre por meio do NIC.br / Registro.br.',
        },
        {
          rotulo: 'AFRINIC (African Network Information Centre)',
          texto: 'Atende o continente africano.',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Diagnóstico rápido de loopback e APIPA em estação Windows/Linux',
      linguagem: 'text',
      codigo: `1) Teste da pilha TCP/IP local (Loopback):
> ping 127.0.0.1
Resposta de 127.0.0.1: bytes=32 tempo<1ms TTL=128
(Se responder, a pilha TCP/IP local está íntegra — mesmo sem cabo conectado.)

2) Indício típico de falha de comunicação com DHCP (APIPA):
Endereço IPv4. . . . . . . . : 169.254.83.142
Máscara de Sub-rede . . . . . : 255.255.0.0
Gateway Padrão. . . . . . . . : (vazio)
(O host se autoconfigurou na faixa 169.254.0.0/16 e não alcança redes externas.)`,
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em provedores de internet residenciais brasileiros, é muito comum que o roteador WAN do cliente receba um endereço na faixa 100.64.0.0/10 (CGNAT, RFC 6598). Isso explica por que redirecionamento de portas (port forwarding) na residência falha quando o assinante não possui um endereço IPv4 público exclusivo.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Pegadinha recorrente da Cesgranrio: testar se o candidato conhece o limite exato do bloco 172.16.0.0/12. O endereço 172.15.255.1 e o endereço 172.32.0.1 são PÚBLICOS, e não privados! Somente de 172.16.0.0 até 172.31.255.255 (16 valores no segundo octeto) pertencem à RFC 1918.',
    },
  ],
  practiceQuestions: questoes11_3,
};
