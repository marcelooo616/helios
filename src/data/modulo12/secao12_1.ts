import type { LessonSection } from '../../types/course';
import { questoes12_1 } from './questoes/q12_1';

export const secao12_1: LessonSection = {
  id: 'mod12-sec1',
  numero: '12.1',
  titulo: 'Transição IPv4 para IPv6, Estrutura e Representação (RFC 5952)',
  tempoLeituraMin: 8,
  palavrasChave: [
    'ipv6',
    'dual-stack',
    'pilha dupla',
    'tunelamento',
    'nat64',
    '128 bits',
    'hexteto',
    'rfc 5952',
    'compressao',
    'expansao',
  ],
  resumoCurto:
    'Esgotamento do IPv4, estratégias de coexistência (pilha dupla, tunelamento e tradução NAT64), estrutura de 128 bits em 8 hextetos e regras canônicas de compressão e expansão RFC 5952.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Com cerca de 4,3 bilhões de endereços (2^32), o IPv4 tornou-se insuficiente diante da explosão de dispositivos móveis, computação em nuvem e Internet das Coisas (IoT). O IPv6 foi projetado pela IETF com endereços de 128 bits — aproximadamente 3,4 × 10^38 endereços (340 undecilhões) — eliminando a escassez de endereços públicos e simplificando o cabeçalho de camada 3.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Técnicas de Migração e Coexistência IPv4/IPv6',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Como não é viável substituir toda a infraestrutura IPv4 da internet simultaneamente, a IETF definiu três grandes categorias de coexistência e transição:',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo das técnicas de transição IPv4 para IPv6',
      cabecalhos: ['Técnica', 'Mecanismo de Funcionamento', 'Cenário Típico de Uso'],
      linhas: [
        [
          'Pilha Dupla (Dual-Stack)',
          'Os dispositivos e roteadores executam as pilhas IPv4 e IPv6 simultaneamente, escolhendo a versão conforme o destino e o DNS.',
          'Método mais comum e recomendado em redes corporativas e provedores durante a convivência gradual.',
        ],
        [
          'Tunelamento (Tunneling)',
          'Encapsula pacotes IPv6 inteiros dentro de pacotes IPv4 para atravessar redes intermediárias que ainda não suportam IPv6 nativamente.',
          'Interligação de ilhas IPv6 através de um backbone ou operadora exclusivamente IPv4.',
        ],
        [
          'Tradução (NAT64)',
          'Traduz cabeçalhos e endereços entre protocolos diferentes, permitindo que clientes exclusivamente IPv6 acessem servidores exclusivamente IPv4.',
          'Redes móveis e ambientes IPv6-only que precisam manter compatibilidade com serviços legados IPv4.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estrutura do Endereço IPv6 em Hextetos',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Comprimento total',
          texto:
            'Um endereço IPv6 possui 128 bits (16 bytes), quatro vezes mais bits que o IPv4 (32 bits / 4 bytes).',
        },
        {
          rotulo: 'Divisão em 8 hextetos',
          texto:
            'É organizado em 8 grupos de 16 bits chamados hextetos (não oficial, mas amplamente adotado no CCNA), separados por dois-pontos (:).',
        },
        {
          rotulo: 'Representação hexadecimal',
          texto:
            'Cada dígito hexadecimal representa exatamente 4 bits (um nibble). Assim, cada hexteto contém 4 dígitos hexadecimais (4 × 4 = 16 bits), variando de 0000 a ffff.',
        },
        {
          rotulo: 'Sensibilidade a caixa',
          texto:
            'Os endereços IPv6 são insensíveis a maiúsculas e minúsculas (case-insensitive). A RFC 5952 recomenda utilizar letras minúsculas (a–f) para padronização visual.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Regras de Compressão e Representação Canônica (RFC 5952)',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Regra 1 — Omitir zeros à esquerda',
          texto:
            'Em qualquer hexteto, zeros à esquerda podem e devem ser omitidos (ex.: 0db8 torna-se db8; 0000 torna-se 0; 0200 torna-se 200). Zeros à direita ou no meio nunca podem ser removidos (0ab0 vira ab0, jamais ab).',
        },
        {
          rotulo: 'Regra 2 — Dois-pontos duplos (::)',
          texto:
            'Uma única sequência contígua de dois ou mais hextetos compostos apenas por zeros (0000) pode ser substituída por ::. Na RFC 5952, não se usa :: para comprimir um único hexteto 0000 isolado.',
        },
        {
          rotulo: 'Desempate e uso único',
          texto:
            'O operador :: só pode aparecer uma única vez por endereço, pois dois usos tornariam a expansão ambígua. Havendo duas sequências de zeros com tamanhos distintos, comprime-se a mais longa; havendo empate no comprimento, a RFC 5952 determina comprimir a primeira sequência (mais à esquerda).',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Exemplos práticos de compressão canônica (RFC 5952) e expansão',
      cabecalhos: ['Formato Completo (Expandido)', 'Formato Comprimido (RFC 5952)', 'Regra em Destaque'],
      linhas: [
        [
          '2001:0db8:0000:1111:0000:0000:0000:0200',
          '2001:db8:0:1111::200',
          'Zeros à esquerda omitidos; :: substitui a sequência mais longa (3 hextetos).',
        ],
        [
          '2001:0db8:0000:0000:0001:0000:0000:0001',
          '2001:db8::1:0:0:1',
          'Empate de duas sequências de 2 hextetos: RFC 5952 comprime a mais à esquerda.',
        ],
        [
          '2001:0db8:0000:0000:0ab0:0000:0000:0001',
          '2001:db8::ab0:0:0:1',
          'O zero à direita em 0ab0 é preservado; :: na primeira sequência.',
        ],
        [
          '2001:0db8:0000:0001:0001:0001:0001:0001',
          '2001:db8:0:1:1:1:1:1',
          'Apenas um hexteto zero isolado: RFC 5952 mantém 0 em vez de usar ::.',
        ],
        [
          '2001:0db8:00a0:0000:0000:0100:0000:0002',
          '2001:db8:a0::100:0:2',
          'Preserva zeros finais de a0 e 100; remove apenas zeros à esquerda.',
        ],
        [
          '0000:0000:0000:0000:0000:0000:0000:0001',
          '::1',
          'Endereço de loopback: sete hextetos nulos substituídos por ::.',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Como expandir um endereço comprimido sem errar',
      linguagem: 'text',
      codigo:
        'Comprimido: 2001:db8::abcd:0:0:1\n' +
        'Passo 1 — Contar hextetos presentes: 2001, db8, abcd, 0, 0, 1  (total = 6 hextetos)\n' +
        'Passo 2 — Calcular hextetos omitidos pelo :: : 8 - 6 = 2 hextetos (0000:0000)\n' +
        'Passo 3 — Preencher cada hexteto com 4 dígitos hexadecimais:\n' +
        'Expandido: 2001:0db8:0000:0000:abcd:0000:0000:0001',
      observacao:
        'Todo endereço IPv6 expandido termina obrigatoriamente com exatamente 8 hextetos de 4 dígitos (32 dígitos hexadecimais ao todo).',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em roteadores Cisco IOS e sistemas operacionais modernos, você pode digitar o endereço IPv6 em qualquer formato válido (expandido ou parcialmente comprimido). Ao exibir a configuração com show running-config ou show ipv6 interface brief, o sistema exibe o endereço comprimido de forma padronizada, normalmente em maiúsculas ou minúsculas conforme o SO.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'As armadilhas clássicas da Cesgranrio em representação IPv6 são: (1) usar o operador :: duas vezes no mesmo endereço (inválido por gerar ambiguidade na expansão); (2) remover zeros à direita de um hexteto (transformar 0200 em 2 ou 0ab0 em ab); e (3) cobrar o desempate da RFC 5952 quando existem duas sequências de zeros de igual comprimento (comprime-se sempre a mais à esquerda).',
    },
  ],
  practiceQuestions: questoes12_1,
};
