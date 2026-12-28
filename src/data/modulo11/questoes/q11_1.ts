import type { CesgranrioQuestion } from '../../../types/course';

export const questoes11_1: CesgranrioQuestion[] = [
  {
    id: 'q11_1_1',
    topicTag: 'Estrutura IPv4, Máscara de Sub-rede, CIDR e AND Lógico',
    sectionId: 'mod11-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante a revisão de uma planilha de endereçamento corporativo, um analista identifica máscaras suspeitas em roteadores Cisco IOS.\n\nAssinale a alternativa que apresenta uma máscara de sub-rede IPv4 válida e seu respectivo prefixo CIDR.',
    options: [
      {
        letter: 'A',
        text: '255.255.230.0 equivalente ao prefixo /21.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O octeto 230 (11100110) não possui bits 1 contíguos à esquerda, sendo inválido como máscara IPv4.',
      },
      {
        letter: 'B',
        text: '255.255.224.0 equivalente ao prefixo /20.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A máscara 255.255.224.0 possui 19 bits 1 (8+8+3), equivalendo a /19 e não a /20 (255.255.240.0).',
      },
      {
        letter: 'C',
        text: '255.255.240.0 equivalente ao prefixo /20.',
      },
      {
        letter: 'D',
        text: '255.255.0.255 equivalente ao prefixo /24.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Intercala zeros antes de bits 1 no último octeto, violando a regra de contiguidade da máscara.',
      },
      {
        letter: 'E',
        text: '255.255.254.0 equivalente ao prefixo /22.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A máscara 255.255.254.0 é válida, porém possui 23 bits 1 (/23) e não 22 bits (/22).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Uma máscara IPv4 válida apresenta bits 1 contíguos à esquerda seguidos de bits 0. Como 240 em binário é 11110000 (4 bits 1), 255.255.240.0 totaliza 8 + 8 + 4 = 20 bits, correspondendo exatamente ao prefixo /20.',
  },
  {
    id: 'q11_1_2',
    topicTag: 'Estrutura IPv4, Máscara de Sub-rede, CIDR e AND Lógico',
    sectionId: 'mod11-sec1',
    difficulty: 'Média',
    statement:
      'Em um incidente de conectividade na rede interna, um servidor está configurado com o endereço IPv4 10.24.139.210 e máscara de sub-rede 255.255.224.0 (/19).\n\nAplicando a operação AND lógica bit a bit, o endereço de rede obtido pelo roteador é:',
    options: [
      {
        letter: 'A',
        text: '10.24.128.0',
      },
      {
        letter: 'B',
        text: '10.24.136.0',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Aplica um salto de 8 (equivalente a /21, máscara .248.0) em vez do salto de 32 do prefixo /19.',
      },
      {
        letter: 'C',
        text: '10.24.139.0',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Zera apenas o quarto octeto como se a máscara fosse /24, ignorando os bits de host no terceiro octeto.',
      },
      {
        letter: 'D',
        text: '10.24.159.255',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Corresponde ao endereço de broadcast da sub-rede, e não ao endereço de rede resultante do AND lógico.',
      },
      {
        letter: 'E',
        text: '10.24.96.0',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Desloca um bloco de 32 abaixo no terceiro octeto; 139 está entre 128 e 159, não entre 96 e 127.',
      },
    ],
    correctLetter: 'A',
    justification:
      'No terceiro octeto, 139 em binário é 10001011 e 224 é 11100000. A operação AND preserva apenas os 3 bits mais significativos (10000000 = 128) e zera o quarto octeto, resultando em 10.24.128.0/19.',
  },
  {
    id: 'q11_1_3',
    topicTag: 'Estrutura IPv4, Máscara de Sub-rede, CIDR e AND Lógico',
    sectionId: 'mod11-sec1',
    difficulty: 'Difícil',
    statement:
      'Um analista investiga por que a estação A (192.168.42.190/26) não consegue se comunicar diretamente sem gateway com outras interfaces na mesma topologia.\n\nConsiderando o prefixo /26, assinale a alternativa que apresenta uma afirmação **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'A estação A pertence à sub-rede lógica 192.168.42.128/26.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: com salto 64, a faixa 128 a 191 contém o endereço 192.168.42.190.',
      },
      {
        letter: 'B',
        text: 'O endereço de broadcast da sub-rede de A é 192.168.42.191.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: o último endereço do bloco 128–191 é 192.168.42.191.',
      },
      {
        letter: 'C',
        text: 'A estação 192.168.42.130/26 está na mesma sub-rede que A.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta: ambos os endereços resultam na rede 192.168.42.128 após o AND lógico.',
      },
      {
        letter: 'D',
        text: 'O prefixo /26 fornece 62 endereços de host úteis por sub-rede.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta: restam 6 bits de host, resultando em 2^6 - 2 = 62 hosts utilizáveis.',
      },
      {
        letter: 'E',
        text: 'O IP 192.168.42.193/26 compartilha a sub-rede local com A.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O endereço 192.168.42.193/26 pertence à sub-rede seguinte (192.168.42.192/26, intervalo .192 a .255), exigindo roteamento para se comunicar com 192.168.42.190/26. Todas as demais afirmações estão corretas.',
  },
];
