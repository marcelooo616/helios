import type { CesgranrioQuestion } from '../../types/course';

export const simulado5: CesgranrioQuestion[] = [
  {
    id: 'sim5_1',
    topicTag: 'Sistema de Numeração Binário e Endereçamento IPv4',
    sectionId: 'mod5-sec1',
    difficulty: 'Fácil',
    statement:
      'Na arquitetura TCP/IP, os equipamentos de rede utilizam endereços IPv4 para identificar dispositivos de origem e destino na camada de rede.\n\nA quantidade de bytes ocupada por um único endereço IPv4 completo e a faixa decimal válida para cada octeto são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '8 bytes e valores de 0 a 128.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: '8 bytes equivalem a 64 bits e 128 é apenas o peso do bit mais significativo.',
      },
      {
        letter: 'B',
        text: '4 bytes e valores de 1 a 256.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta os 4 bytes, mas o intervalo válido começa em 0 e termina em 255.',
      },
      {
        letter: 'C',
        text: '4 bytes e valores de 0 a 255.',
      },
      {
        letter: 'D',
        text: '32 bytes e valores de 0 a 255.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Confunde 32 bits com 32 bytes; 32 bits equivalem a exatamente 4 bytes.',
      },
      {
        letter: 'E',
        text: '16 bytes e valores de 0 a 255.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: '16 bytes (128 bits) correspondem ao tamanho de um endereço IPv6.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Um endereço IPv4 possui 32 bits = 4 bytes (4 octetos de 8 bits), e cada octeto assume valores inteiros de 0 até 255.',
  },
  {
    id: 'sim5_2',
    topicTag: 'Notação Posicional e Tabela de Potências de 2',
    sectionId: 'mod5-sec2',
    difficulty: 'Fácil',
    statement:
      'Um técnico está revisando os pesos posicionais de um octeto binário de 8 bits para configurar manualmente uma máscara de sub-rede.\n\nOs valores correspondentes às potências 2^7, 2^5 e 2^3 são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '128, 32 e 8.',
      },
      {
        letter: 'B',
        text: '128, 64 e 16.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Correspondem às potências 2^7, 2^6 e 2^4, e não 2^5 e 2^3.',
      },
      {
        letter: 'C',
        text: '256, 64 e 16.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Desloca todos os expoentes uma casa acima (2^8, 2^6 e 2^4).',
      },
      {
        letter: 'D',
        text: '64, 16 e 4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Desloca todos os expoentes uma casa abaixo (2^6, 2^4 e 2^2).',
      },
      {
        letter: 'E',
        text: '14, 10 e 6.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Multiplica a base pelo expoente (2×7, 2×5, 2×3) em vez de elevar.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Na tabela posicional binária (128, 64, 32, 16, 8, 4, 2, 1), tem-se 2^7 = 128, 2^5 = 32 e 2^3 = 8.',
  },
  {
    id: 'sim5_3',
    topicTag: 'Conversão entre Binário e Decimal (Endereços IPv4)',
    sectionId: 'mod5-sec3',
    difficulty: 'Fácil',
    statement:
      'Em uma planilha de planejamento IP, o valor decimal do primeiro octeto de uma máscara de sub-rede é 240.\n\nA representação binária correta de 8 bits para o número decimal 240 é:',
    options: [
      {
        letter: 'A',
        text: '11100000',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '11100000 soma 128+64+32 = 224, faltando o bit de peso 16.',
      },
      {
        letter: 'B',
        text: '11111000',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: '11111000 soma 128+64+32+16+8 = 248, excedendo 240 em 8 unidades.',
      },
      {
        letter: 'C',
        text: '11011000',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: '11011000 soma 128+64+16+8 = 216, e não 240.',
      },
      {
        letter: 'D',
        text: '11110000',
      },
      {
        letter: 'E',
        text: '00001111',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte a ordem dos bits, resultando em 8+4+2+1 = 15.',
      },
    ],
    correctLetter: 'D',
    justification:
      '240 = 128 + 64 + 32 + 16, ativando exatamente os quatro bits mais significativos: 11110000.',
  },
  {
    id: 'sim5_4',
    topicTag: 'Sistema Hexadecimal, IPv6 e Endereços MAC',
    sectionId: 'mod5-sec4',
    difficulty: 'Fácil',
    statement:
      'Os endereços MAC gravados em placas de rede e os endereços IPv6 utilizam notação hexadecimal para reduzir sequências extensas de zeros e uns.\n\nNo sistema hexadecimal, os símbolos E e B equivalem em decimal, respectivamente, a:',
    options: [
      {
        letter: 'A',
        text: '15 e 11.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta B (11), mas 15 corresponde à letra F, não à letra E.',
      },
      {
        letter: 'B',
        text: '14 e 12.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Acerta E (14), mas 12 corresponde à letra C, não à letra B.',
      },
      {
        letter: 'C',
        text: '11 e 14.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte a ordem solicitada entre os valores das letras E e B.',
      },
      {
        letter: 'D',
        text: '13 e 10.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Correspondem às letras D (13) e A (10), uma posição abaixo de E e B.',
      },
      {
        letter: 'E',
        text: '14 e 11.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Na sequência hexadecimal A=10, B=11, C=12, D=13, E=14 e F=15. Portanto, E vale 14 e B vale 11.',
  },
  {
    id: 'sim5_5',
    topicTag: 'Conversões entre Decimal, Binário e Hexadecimal',
    sectionId: 'mod5-sec5',
    difficulty: 'Fácil',
    statement:
      'Em um teste de diagnóstico de rede, um registrador de 1 byte exibiu o valor hexadecimal FF.\n\nEsse valor corresponde em binário de 8 bits e em decimal, respectivamente, a:',
    options: [
      {
        letter: 'A',
        text: '11111111 e 256.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o binário, mas a soma de 8 bits ativos é 255, e não 256.',
      },
      {
        letter: 'B',
        text: '11111111 e 255.',
      },
      {
        letter: 'C',
        text: '11110000 e 240.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '11110000 corresponde ao hexadecimal F0, não ao valor FF.',
      },
      {
        letter: 'D',
        text: '11101110 e 238.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: '11101110 corresponde ao hexadecimal EE (14 e 14), não FF.',
      },
      {
        letter: 'E',
        text: '11111110 e 254.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: '11111110 corresponde ao hexadecimal FE, deixando o LSB zerado.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Cada dígito F equivale a 1111 em binário; assim FF = 11111111, cuja soma posicional resulta em 255.',
  },
  {
    id: 'sim5_6',
    topicTag: 'Notação Posicional e Tabela de Potências de 2',
    sectionId: 'mod5-sec2',
    difficulty: 'Média',
    statement:
      'Ao decompor o endereço IPv4 192.168.1.1, o administrador precisa verificar qual é a posição do bit mais significativo (MSB) em um octeto de 8 bits.\n\nConsiderando a numeração posicional de 0 a 7, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O MSB fica na posição 8 e representa o peso decimal 256.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Como a contagem começa em 0, a oitava casa é a posição 7 (peso 128).',
      },
      {
        letter: 'B',
        text: 'O MSB fica na posição 0 e define se o octeto é par ou ímpar.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve o bit menos significativo (LSB), não o MSB.',
      },
      {
        letter: 'C',
        text: 'O MSB fica na posição 6 e corresponde exatamente ao peso 64.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A posição 6 é o segundo bit da esquerda; o MSB ocupa a posição 7.',
      },
      {
        letter: 'D',
        text: 'O MSB fica na posição 7 e representa o peso decimal 128.',
      },
      {
        letter: 'E',
        text: 'O MSB altera seu peso conforme o valor dos bits à sua direita.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Cada posição possui peso fixo (2^7 = 128), independente dos demais bits.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Em um octeto de 8 bits numerado da direita (0) para a esquerda (7), o bit mais significativo ocupa a posição 7 com peso fixo 2^7 = 128.',
  },
  {
    id: 'sim5_7',
    topicTag: 'Sistema Hexadecimal, IPv6 e Endereços MAC',
    sectionId: 'mod5-sec4',
    difficulty: 'Média',
    statement:
      'Durante uma auditoria de documentação de rede, o analista avaliou quatro afirmações sobre endereçamento hexadecimal em IPv6 e MAC Address:\n\nI — Um hexteto IPv6 agrupa 4 dígitos hexadecimais, totalizando 16 bits.\nII — Um endereço IPv6 completo é formado por 8 hextetos separados por dois-pontos.\nIII — Cada par de dígitos hexadecimais de um endereço MAC representa 1 byte.\nIV — Um endereço IPv6 inteiro contém apenas 16 dígitos hexadecimais.\n\nEstão corretas **APENAS** as afirmações:',
    options: [
      {
        letter: 'A',
        text: 'I, II e III.',
      },
      {
        letter: 'B',
        text: 'I, II e IV.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Inclui IV, que é falsa: o IPv6 possui 32 dígitos hexadecimais no total.',
      },
      {
        letter: 'C',
        text: 'II, III e IV.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Omite I (correta) e inclui IV (falsa).',
      },
      {
        letter: 'D',
        text: 'I e III.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Omite a afirmação II, que também descreve corretamente o IPv6.',
      },
      {
        letter: 'E',
        text: 'I, II, III e IV.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A afirmação IV está incorreta porque 128 bits ÷ 4 bits/dígito = 32 dígitos.',
      },
    ],
    correctLetter: 'A',
    justification:
      'I, II e III são verdadeiras. A afirmação IV é falsa porque um endereço IPv6 de 128 bits exige 32 dígitos hexadecimais (8 hextetos × 4 dígitos).',
  },
  {
    id: 'sim5_8',
    topicTag: 'Sistema de Numeração Binário e Endereçamento IPv4',
    sectionId: 'mod5-sec1',
    difficulty: 'Média',
    statement:
      'Uma equipe de suporte precisa revisar regras básicas de conversão entre bits, bytes e octetos usadas em contratos de infraestrutura e provas técnicas.\n\nSobre essa relação no endereçamento IPv4, assinale a alternativa **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'Um octeto é formado por 8 bits e equivale exatamente a 1 byte.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta sobre a equivalência entre bit, octeto e byte.',
      },
      {
        letter: 'B',
        text: 'Quatro octetos agrupam os 32 bits que compõem um endereço IPv4.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Afirmação correta: 4 × 8 bits = 32 bits no endereço IPv4.',
      },
      {
        letter: 'C',
        text: 'A notação decimal pontuada separa cada octeto por um ponto.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Afirmação correta sobre a sintaxe legível por humanos do IPv4.',
      },
      {
        letter: 'D',
        text: 'Em binário, cada dígito individual pode assumir apenas 0 ou 1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Afirmação correta sobre o alfabeto do sistema numérico de base 2.',
      },
      {
        letter: 'E',
        text: 'Um endereço IPv4 completo totaliza 8 bytes e 64 bits de tamanho.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A afirmação é INCORRETA: um endereço IPv4 completo possui 4 bytes (32 bits), e não 8 bytes (64 bits).',
  },
  {
    id: 'sim5_9',
    topicTag: 'Conversão entre Binário e Decimal (Endereços IPv4)',
    sectionId: 'mod5-sec3',
    difficulty: 'Média',
    statement:
      'Em um exercício de laboratório de redes, foi solicitado converter o octeto binário 01011101 para decimal a fim de compor o último octeto de um servidor web.\n\nO valor decimal equivalente a 01011101 é:',
    options: [
      {
        letter: 'A',
        text: '91',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Soma 64+16+8+2+1 = 91, trocando o bit de peso 4 pelo de peso 2.',
      },
      {
        letter: 'B',
        text: '93',
      },
      {
        letter: 'C',
        text: '92',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Ignora o LSB (2^0 = 1), resultando em número par inválido para final 1.',
      },
      {
        letter: 'D',
        text: '109',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Ativa incorretamente a posição 16 em excesso (64+32+8+4+1 = 109).',
      },
      {
        letter: 'E',
        text: '89',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Omite o bit de peso 4, resultando em 64+16+8+1 = 89.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Alinhando 01011101 à tabela 128-64-32-16-8-4-2-1, somam-se os bits ativos: 64 + 16 + 8 + 4 + 1 = 93.',
  },
  {
    id: 'sim5_10',
    topicTag: 'Conversões entre Decimal, Binário e Hexadecimal',
    sectionId: 'mod5-sec5',
    difficulty: 'Média',
    statement:
      'Ao analisar uma tabela de configuração em baixo nível, o técnico encontrou o código de erro representado em hexadecimal como 0x5A.\n\nUtilizando a ponte binária de 4 bits por dígito, o valor decimal correspondente a 0x5A é:',
    options: [
      {
        letter: 'A',
        text: '80',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Soma 64+16 = 80, esquecendo de somar o valor de A (10 = 8+2).',
      },
      {
        letter: 'B',
        text: '86',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Converte 5A com erro de 4 unidades no nibble menos significativo.',
      },
      {
        letter: 'C',
        text: '90',
      },
      {
        letter: 'D',
        text: '95',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Atribui valor 15 (F) ao dígito A em vez de 10 (80 + 15 = 95).',
      },
      {
        letter: 'E',
        text: '165',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Inverte a ordem dos nibbles para A5 (1010 0101 = 165).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Em binário: 5 = 0101 e A (10) = 1010. Agrupando: 01011010 = 64 + 16 + 8 + 2 = 90.',
  },
  {
    id: 'sim5_11',
    topicTag: 'Sistema Hexadecimal, IPv6 e Endereços MAC',
    sectionId: 'mod5-sec4',
    difficulty: 'Média',
    statement:
      'Um analista de sustentação compara os formatos de representação dos três principais identificadores de rede vistos em um curso preparatório: IPv4, MAC e IPv6.\n\nOs totais corretos de bits de IPv4, MAC e IPv6, nessa ordem, são:',
    options: [
      {
        letter: 'A',
        text: '32, 64 e 128 bits.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'O endereço MAC possui 48 bits (12 dígitos hex), e não 64 bits.',
      },
      {
        letter: 'B',
        text: '32, 48 e 128 bits.',
      },
      {
        letter: 'C',
        text: '16, 48 e 128 bits.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O endereço IPv4 possui 32 bits, e não 16 bits.',
      },
      {
        letter: 'D',
        text: '32, 48 e 64 bits.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta IPv4 e MAC, mas o IPv6 possui 128 bits, e não 64 bits.',
      },
      {
        letter: 'E',
        text: '48, 32 e 128 bits.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte os comprimentos de IPv4 (32 bits) e MAC (48 bits).',
      },
    ],
    correctLetter: 'B',
    justification:
      'IPv4 possui 32 bits (4 bytes), endereço MAC possui 48 bits (6 bytes / 12 dígitos hex) e IPv6 possui 128 bits (16 bytes / 32 dígitos hex).',
  },
  {
    id: 'sim5_12',
    topicTag: 'Sistema de Numeração Binário e Endereçamento IPv4',
    sectionId: 'mod5-sec1',
    difficulty: 'Média',
    statement:
      'Ao configurar manualmente o gateway de uma estação de trabalho, o técnico de campo recebeu os quatro octetos em binário para checagem no rascunho:\n\nI — 11000000\nII — 10101000\nIII — 00001010\nIV — 00000001\n\nO endereço IPv4 decimal correspondente a I, II, III e IV é:',
    options: [
      {
        letter: 'A',
        text: '192.168.12.1',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Calcula o terceiro octeto 00001010 como 12 (8+4) em vez de 10 (8+2).',
      },
      {
        letter: 'B',
        text: '192.168.10.2',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Calcula o último octeto 00000001 como 2 em vez de 1 (2^0 = 1).',
      },
      {
        letter: 'C',
        text: '192.160.10.1',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Desconsidera o bit de peso 8 no segundo octeto (128+32 = 160).',
      },
      {
        letter: 'D',
        text: '192.168.10.1',
      },
      {
        letter: 'E',
        text: '192.168.1.10',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte os dois últimos octetos (III e IV).',
      },
    ],
    correctLetter: 'D',
    justification:
      'Convertendo cada octeto: 11000000 = 192; 10101000 = 168; 00001010 = 10; 00000001 = 1. Resultado: 192.168.10.1.',
  },
  {
    id: 'sim5_13',
    topicTag: 'Conversão entre Binário e Decimal (Endereços IPv4)',
    sectionId: 'mod5-sec3',
    difficulty: 'Difícil',
    statement:
      'Durante uma análise de roteamento, um equipamento reportou o terceiro octeto de uma máscara de sub-rede como o decimal 252.\n\nConsiderando o método das subtrações sucessivas e a representação de 8 bits, o binário de 252 e o valor que falta para completar 255 são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '11111000 e diferença igual a 7.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: '11111000 equivale a 248 (diferença 7 para 255), não a 252.',
      },
      {
        letter: 'B',
        text: '11111110 e diferença igual a 1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '11111110 equivale a 254 (apenas o bit 1 zerado), não a 252.',
      },
      {
        letter: 'C',
        text: '11111100 e diferença igual a 4.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o binário 11111100 (252), mas 255 - 252 = 3 (bits 2 e 1).',
      },
      {
        letter: 'D',
        text: '11111010 e diferença igual a 5.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: '11111010 soma 250, não 252 (mascara inválida para prefixo contínuo).',
      },
      {
        letter: 'E',
        text: '11111100 e diferença igual a 3.',
      },
    ],
    correctLetter: 'E',
    justification:
      '252 = 128 + 64 + 32 + 16 + 8 + 4 = 11111100. Os dois bits zerados à direita somam 2 + 1 = 3, que é exatamente 255 - 252.',
  },
  {
    id: 'sim5_14',
    topicTag: 'Notação Posicional e Tabela de Potências de 2',
    sectionId: 'mod5-sec2',
    difficulty: 'Difícil',
    statement:
      'Em uma prova técnica, uma questão apresentou um octeto onde exatamente os bits de peso 2^6, 2^4, 2^2 e 2^0 estão ligados (iguais a 1) e os demais estão desligados.\n\nO padrão binário resultante e sua soma decimal correta são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '01010101 e valor decimal 85.',
      },
      {
        letter: 'B',
        text: '10101010 e valor decimal 170.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Ativa as potências ímpares (2^7, 2^5, 2^3, 2^1) em vez das pares.',
      },
      {
        letter: 'C',
        text: '01010101 e valor decimal 84.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o binário, mas ignora 2^0 = 1 ao somar 64 + 16 + 4.',
      },
      {
        letter: 'D',
        text: '01010110 e valor decimal 86.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Ativa 2^1 no lugar de 2^0, gerando valor par incorreto.',
      },
      {
        letter: 'E',
        text: '01101001 e valor decimal 105.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Ativa as posições 64, 32, 8 e 1, divergindo das potências pedidas.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Com os bits nas posições 6, 4, 2 e 0 ativos, tem-se 01010101, cuja soma posicional é 64 + 16 + 4 + 1 = 85.',
  },
  {
    id: 'sim5_15',
    topicTag: 'Conversões entre Decimal, Binário e Hexadecimal',
    sectionId: 'mod5-sec5',
    difficulty: 'Difícil',
    statement:
      'Um analista precisa converter o valor hexadecimal E9 para decimal e, em seguida, expressar o valor decimal 122 em hexadecimal, usando sempre a ponte binária de 4 bits.\n\nOs resultados corretos para E9 (em decimal) e 122 (em hexadecimal) são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '233 e 7B.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta E9 = 233, mas 7B equivale a 112 + 11 = 123, não 122.',
      },
      {
        letter: 'B',
        text: '217 e 7A.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Acerta 122 = 7A, mas calcula D9 (217) em vez de E9 (233).',
      },
      {
        letter: 'C',
        text: '233 e 7A.',
      },
      {
        letter: 'D',
        text: '234 e 6A.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'E9 é ímpar (233) e 6A equivale a 96 + 10 = 106, não 122.',
      },
      {
        letter: 'E',
        text: '233 e A7.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Acerta E9, mas inverte os nibbles de 7A; A7 equivale a 167 em decimal.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Para E9: E (14) = 1110 e 9 = 1001 -> 11101001 = 128+64+32+8+1 = 233. Para 122: 64+32+16+8+2 = 01111010 -> 0111 (7) e 1010 (A) = 7A.',
  },
];
