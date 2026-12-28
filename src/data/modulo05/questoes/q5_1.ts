import type { CesgranrioQuestion } from '../../../types/course';

export const questoes5_1: CesgranrioQuestion[] = [
  {
    id: 'q5_1_1',
    topicTag: 'Sistema de Numeração Binário e Endereçamento IPv4',
    sectionId: 'mod5-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante o diagnóstico de conectividade em uma rede corporativa, um analista compara a forma como os administradores documentam endereços IPv4 e como os roteadores efetivamente os processam.\n\nUm endereço IPv4 completo é formado por:',
    options: [
      {
        letter: 'A',
        text: '16 bits organizados em dois octetos de 8 bits.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: '16 bits equivalem a apenas metade de um endereço IPv4 (2 bytes).',
      },
      {
        letter: 'B',
        text: '32 bits organizados em quatro octetos de 8 bits.',
      },
      {
        letter: 'C',
        text: '32 bytes divididos em quatro grupos de 8 bytes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Confunde bits com bytes; o IPv4 tem 32 bits, ou seja, 4 bytes no total.',
      },
      {
        letter: 'D',
        text: '48 bits divididos em seis pares hexadecimais.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Essa estrutura pertence ao endereço físico MAC, não ao IPv4.',
      },
      {
        letter: 'E',
        text: '128 bits divididos em oito hextetos de 16 bits.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Essa estrutura pertence ao endereço IPv6, não ao IPv4.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O endereço IPv4 possui exatamente 32 bits (4 bytes), divididos em 4 octetos de 8 bits separados por pontos na notação decimal pontuada.',
  },
  {
    id: 'q5_1_2',
    topicTag: 'Sistema de Numeração Binário e Endereçamento IPv4',
    sectionId: 'mod5-sec1',
    difficulty: 'Média',
    statement:
      'Em uma rotina de validação de formulários de configuração de rede, um script precisa rejeitar endereços IPv4 inválidos em notação decimal pontuada.\n\nConsiderando o limite de cada octeto de 8 bits, o endereço IPv4 **VÁLIDO** é:',
    options: [
      {
        letter: 'A',
        text: '192.168.256.10',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'O terceiro octeto (256) excede o limite máximo de 255 para 8 bits.',
      },
      {
        letter: 'B',
        text: '172.16.300.1',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O terceiro octeto (300) ultrapassa o intervalo válido de 0 a 255.',
      },
      {
        letter: 'C',
        text: '10.20.30.255.1',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Possui 5 octetos (40 bits), mas o IPv4 exige exatamente 4 octetos.',
      },
      {
        letter: 'D',
        text: '192.168.255.10',
      },
      {
        letter: 'E',
        text: '256.0.10.1',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O primeiro octeto (256) é inválido; o valor máximo representável é 255.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Em IPv4, cada um dos 4 octetos possui 8 bits e pode assumir valores inteiros de 0 a 255. Somente 192.168.255.10 respeita esse intervalo e a quantidade de octetos.',
  },
  {
    id: 'q5_1_3',
    topicTag: 'Sistema de Numeração Binário e Endereçamento IPv4',
    sectionId: 'mod5-sec1',
    difficulty: 'Média',
    statement:
      'Um novo estagiário de infraestrutura leu a documentação de uma LAN e questionou por que os endereços IPv4 são escritos como 192.168.10.1 em vez de sequências de zeros e uns.\n\nSobre o papel dos sistemas binário e decimal no IPv4, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Hosts trocam bits internamente, mas usam decimal pontuado para leitura humana.',
      },
      {
        letter: 'B',
        text: 'Roteadores comparam endereços em decimal, convertendo para binário apenas em logs.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte os papéis: o processamento dos equipamentos ocorre em binário.',
      },
      {
        letter: 'C',
        text: 'A base binária aceita dígitos de 0 a 9, enquanto a base decimal usa apenas 0 e 1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Troca diretamente os conjuntos de símbolos das bases 2 e 10.',
      },
      {
        letter: 'D',
        text: 'A notação decimal pontuada substitui completamente o binário nas placas de rede.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Placas e interfaces de rede continuam transmitindo e interpretando bits.',
      },
      {
        letter: 'E',
        text: 'Cada octeto decimal exige exatamente 2 bytes para armazenar valores até 255.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Cada octeto tem 8 bits, o que equivale a 1 byte, e não a 2 bytes.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Os equipamentos de rede operam exclusivamente com bits (0 e 1), enquanto a notação decimal pontuada existe para facilitar a configuração e a leitura por humanos.',
  },
];
