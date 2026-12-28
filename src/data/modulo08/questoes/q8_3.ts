import type { CesgranrioQuestion } from '../../../types/course';

export const questoes8_3: CesgranrioQuestion[] = [
  {
    id: 'q8_3_1',
    topicTag: 'Pacote IPv6 e Comparativo com IPv4',
    sectionId: 'mod8-sec3',
    difficulty: 'Fácil',
    statement:
      'Ao planejar a migração de uma rede corporativa para IPv6, o arquiteto lista as mudanças estruturais no cabeçalho base em relação ao IPv4.\n\nSobre o tamanho do endereço e o cabeçalho base do IPv6, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Endereço de 64 bits e cabeçalho variável mínimo de 20 bytes.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Reduz o endereço pela metade (64 em vez de 128 bits) e repete o cabeçalho variável de 20 bytes do IPv4.',
      },
      {
        letter: 'B',
        text: 'Endereço de 128 bits e cabeçalho variável de 20 a 60 bytes.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o endereço de 128 bits, mas o cabeçalho base IPv6 tem tamanho fixo de 40 bytes.',
      },
      {
        letter: 'C',
        text: 'Endereço de 128 bytes e cabeçalho fixo com exatamente 20 bytes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Confunde 128 bits (16 bytes) com 128 bytes e indica incorretamente cabeçalho de 20 bytes.',
      },
      {
        letter: 'D',
        text: 'Endereço de 128 bits e cabeçalho fixo com exatamente 40 bytes.',
      },
      {
        letter: 'E',
        text: 'Endereço de 32 bytes e cabeçalho fixo com exatamente 40 bits.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Inverte unidades: o endereço tem 16 bytes (128 bits) e o cabeçalho tem 40 bytes (320 bits).',
      },
    ],
    correctLetter: 'D',
    justification:
      'O IPv6 expande os endereços para 128 bits (16 bytes cada) e adota um cabeçalho base simplificado de tamanho fixo igual a 40 bytes (320 bits), com apenas 8 campos.',
  },
  {
    id: 'q8_3_2',
    topicTag: 'Pacote IPv6 e Comparativo com IPv4',
    sectionId: 'mod8-sec3',
    difficulty: 'Média',
    statement:
      'Durante uma revisão de arquitetura, um analista compara a função de cada campo do cabeçalho base IPv6 com seu equivalente direto no IPv4.\n\nA correspondência correta entre campo do IPv6 e campo do IPv4 é:',
    options: [
      {
        letter: 'A',
        text: 'Limite de Saltos equivale ao antigo campo IHL do IPv4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Limite de Saltos (Hop Limit) corresponde ao TTL do IPv4; o IHL foi removido no IPv6.',
      },
      {
        letter: 'B',
        text: 'Próximo Cabeçalho equivale ao campo Protocolo do IPv4.',
      },
      {
        letter: 'C',
        text: 'Classe de Tráfego equivale ao Header Checksum do IPv4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Classe de Tráfego corresponde ao DiffServ/ToS (QoS); o Header Checksum foi removido no IPv6.',
      },
      {
        letter: 'D',
        text: 'Rótulo de Fluxo equivale ao campo Fragment Offset do IPv4.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Rótulo de Fluxo (20 bits) é um campo novo no IPv6 para tratamento uniforme de fluxos idênticos.',
      },
      {
        letter: 'E',
        text: 'Tamanho da Carga Útil equivale ao campo Versão do IPv4.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Ambos possuem o campo Versão (4 bits); Tamanho da Carga Útil substitui parcialmente Tamanho Total.',
      },
    ],
    correctLetter: 'B',
    justification:
      'No cabeçalho IPv6, o campo Próximo Cabeçalho (Next Header) substitui o campo Protocolo do IPv4, identificando o protocolo de camada superior encapsulado ou o próximo cabeçalho de extensão.',
  },
  {
    id: 'q8_3_3',
    topicTag: 'Pacote IPv6 e Comparativo com IPv4',
    sectionId: 'mod8-sec3',
    difficulty: 'Média',
    statement:
      'Para acelerar o encaminhamento de pacotes nos roteadores, o cabeçalho base IPv6 manteve apenas oito campos e eliminou itens herdados do IPv4.\n\nTodos os campos abaixo foram removidos do cabeçalho base IPv6, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'O campo IHL usado para indicar comprimento variável do cabeçalho.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O IHL foi efetivamente removido porque o cabeçalho base IPv6 é sempre fixo em 40 bytes.',
      },
      {
        letter: 'B',
        text: 'O campo Header Checksum recalculado por cada roteador em trânsito.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O Header Checksum foi removido para otimizar o processamento; integridade fica em L2 e L4.',
      },
      {
        letter: 'C',
        text: 'O campo Identificação utilizado na fragmentação de pacotes IPv4.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Identificação foi removida do cabeçalho base, pois roteadores IPv6 não fragmentam pacotes.',
      },
      {
        letter: 'D',
        text: 'O campo Flags destinado ao controle de fragmentos em roteadores.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Flags de fragmentação também saíram do cabeçalho base do IPv6.',
      },
      {
        letter: 'E',
        text: 'O campo Versão responsável por identificar o protocolo utilizado.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O campo Versão (4 bits) foi mantido no cabeçalho base do IPv6 com o valor binário 0110 (decimal 6). IHL, Header Checksum e os campos de fragmentação (Identificação, Flags e Offset) foram removidos do cabeçalho base.',
  },
];
