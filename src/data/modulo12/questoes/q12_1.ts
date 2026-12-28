import type { CesgranrioQuestion } from '../../../types/course';

export const questoes12_1: CesgranrioQuestion[] = [
  {
    id: 'q12_1_1',
    topicTag: 'Transição IPv4 para IPv6, Estrutura e Representação (RFC 5952)',
    sectionId: 'mod12-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante o projeto de modernização de uma operadora, a equipe de arquitetura precisa conectar duas ilhas corporativas que já operam nativamente em IPv6 por meio de um backbone intermediário que suporta exclusivamente IPv4.\n\nA técnica de transição indicada para encapsular pacotes IPv6 dentro de pacotes IPv4 nesse cenário é denominada:',
    options: [
      {
        letter: 'A',
        text: 'tunelamento, encapsulando o pacote IPv6 como carga útil de um pacote IPv4.',
      },
      {
        letter: 'B',
        text: 'pilha dupla, desabilitando a interface IPv4 em todos os roteadores de borda.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Pilha dupla mantém IPv4 e IPv6 ativos simultaneamente nos dispositivos, sem encapsulamento entre versões.',
      },
      {
        letter: 'C',
        text: 'NAT64, convertendo cada endereço IPv6 em um endereço privado RFC 1918 fixo.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'NAT64 realiza tradução de cabeçalhos entre redes IPv6-only e IPv4-only, não encapsulamento para atravessar backbone IPv4.',
      },
      {
        letter: 'D',
        text: 'CIDR hierárquico, reduzindo o endereço IPv6 de 128 bits para exatamente 32 bits.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O endereço IPv6 permanece sempre com 128 bits; CIDR é agregação de prefixos e não técnica de encapsulamento.',
      },
      {
        letter: 'E',
        text: 'roteamento por broadcast, replicando pacotes IPv6 para todos os nós do backbone.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O IPv6 não utiliza broadcast, e essa abordagem não resolve a travessia de um backbone exclusivamente IPv4.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O tunelamento (tunneling) permite transportar pacotes IPv6 através de uma infraestrutura exclusivamente IPv4 encapsulando o datagrama IPv6 inteiro dentro do campo de dados de um pacote IPv4.',
  },
  {
    id: 'q12_1_2',
    topicTag: 'Transição IPv4 para IPv6, Estrutura e Representação (RFC 5952)',
    sectionId: 'mod12-sec1',
    difficulty: 'Média',
    statement:
      'Ao padronizar um script de auditoria de configurações IPv6 conforme as recomendações da RFC 5952, um analista recebe o endereço completo 2001:0DB8:0000:1111:0000:0000:0000:0200 para armazenamento.\n\nA representação comprimida correta segundo a RFC 5952 é:',
    options: [
      {
        letter: 'A',
        text: '2001:db8::1111::200',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Emprega o operador :: duas vezes no mesmo endereço, o que é inválido por gerar ambiguidade na expansão.',
      },
      {
        letter: 'B',
        text: '2001:db8:0:1111::2',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Remove incorretamente os dois zeros à direita do último hexteto (0200 deve virar 200, e não 2).',
      },
      {
        letter: 'C',
        text: '2001:db8:0:1111::200',
      },
      {
        letter: 'D',
        text: '2001:db8::1111:0:0:0:200',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Aplica :: em um único hexteto 0000 quando há uma sequência mais longa (três hextetos nulos) à direita.',
      },
      {
        letter: 'E',
        text: '2001:0db8:0:1111::200',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Embora represente o mesmo endereço, mantém o zero à esquerda em 0db8, contrariando a forma canônica da RFC 5952.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Pelas regras da RFC 5952, zeros à esquerda são removidos (0DB8 vira db8, 0000 vira 0 e 0200 vira 200), letras ficam em minúsculas e o operador :: substitui uma única vez a maior sequência contígua de hextetos nulos (três hextetos 0000), resultando em 2001:db8:0:1111::200.',
  },
  {
    id: 'q12_1_3',
    topicTag: 'Transição IPv4 para IPv6, Estrutura e Representação (RFC 5952)',
    sectionId: 'mod12-sec1',
    difficulty: 'Difícil',
    statement:
      'Durante uma revisão de conformidade com a RFC 5952 em logs de firewall, foram registradas três conversões de endereços IPv6:\n\nI — 2001:0db8:0000:0000:0ab0:0000:0000:0001 reduzido para 2001:db8::ab0:0:0:1.\nII — 2001:0db8:0000:0001:0001:0001:0001:0001 reduzido para 2001:db8::1:1:1:1:1.\nIII — 2001:db8::abcd:0:0:1 expandido para 2001:0db8:0000:0000:abcd:0000:0000:0001.\n\nConsiderando estritamente as diretrizes da RFC 5952, está correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, apenas, pois a expansão de III deveria gerar três hextetos nulos seguidos.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '2001:db8::abcd:0:0:1 já exibe 6 hextetos explícitos; logo, :: representa 8 - 6 = 2 hextetos nulos, tornando III correta.',
      },
      {
        letter: 'B',
        text: 'II, apenas, pois um único hexteto 0000 deve sempre ser substituído por ::.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A RFC 5952 proíbe expressamente usar :: para comprimir apenas um único hexteto 0000 isolado.',
      },
      {
        letter: 'C',
        text: 'I e II, apenas, porque o zero à direita de 0ab0 e o :: isolado são obrigatórios.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A afirmação I está correta, mas II viola a RFC 5952 ao substituir um único hexteto nulo por ::.',
      },
      {
        letter: 'D',
        text: 'II e III, apenas, porque no empate de I o :: deve ir para a sequência da direita.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'No empate de sequências nulas de mesmo comprimento, a RFC 5952 determina comprimir a primeira sequência (mais à esquerda), como feito em I.',
      },
      {
        letter: 'E',
        text: 'I e III, apenas, pois I respeita o desempate à esquerda e III soma oito hextetos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O item I segue o desempate da RFC 5952 (primeira sequência de dois zeros à esquerda comprimida e zero final de ab0 preservado). O item II viola a RFC 5952 por comprimir um único hexteto 0000 com :: (deveria ser 2001:db8:0:1:1:1:1:1). O item III está correto porque 6 hextetos explícitos deixam exatamente 2 hextetos 0000 para o ::.',
  },
];
