import type { CesgranrioQuestion } from '../../../types/course';

export const questoes12_6: CesgranrioQuestion[] = [
  {
    id: 'q12_6_1',
    topicTag: 'Sub-redes IPv6 Utilizando o ID de Sub-rede',
    sectionId: 'mod12-sec6',
    difficulty: 'Fácil',
    statement:
      'Uma filial corporativa recebeu de seu provedor de internet o prefixo de roteamento global 2001:db8:acad::/48 e adotará o padrão recomendado de sub-redes /64 para todas as suas LANs.\n\nA quantidade total de sub-redes /64 disponíveis utilizando o campo ID de sub-rede de 16 bits é:',
    options: [
      {
        letter: 'A',
        text: '65.536 sub-redes',
      },
      {
        letter: 'B',
        text: '65.534 sub-redes',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Subtrai indevidamente 2 endereços (fórmula de hosts úteis do IPv4), o que não se aplica ao cálculo de sub-redes IPv6.',
      },
      {
        letter: 'C',
        text: '4.096 sub-redes',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '4.096 (2^12) corresponde a um prefixo /52 dividido em sub-redes /64, não a um prefixo /48.',
      },
      {
        letter: 'D',
        text: '256 sub-redes',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '256 (2^8) corresponde a um prefixo /56 dividido em sub-redes /64, usando apenas 8 bits.',
      },
      {
        letter: 'E',
        text: '16 sub-redes',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          '16 (2^4) corresponde a 4 bits (um nibble, prefixo /60 -> /64) em vez dos 16 bits disponíveis.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Entre /48 e /64 existem exatamente 64 - 48 = 16 bits no campo ID de sub-rede (um hexteto inteiro, de 0000 a ffff). Portanto, o total de sub-redes /64 disponíveis é 2^16 = 65.536.',
  },
  {
    id: 'q12_6_2',
    topicTag: 'Sub-redes IPv6 Utilizando o ID de Sub-rede',
    sectionId: 'mod12-sec6',
    difficulty: 'Média',
    statement:
      'Um provedor residencial entrega a cada assinante um bloco IPv6 /56 e o administrador precisa planejar a segmentação interna de sua rede doméstica avançada usando exclusivamente sub-redes /64 alinhadas a limites de nibble.\n\nO número máximo de sub-redes /64 distintas que podem ser criadas a partir desse bloco /56 é:',
    options: [
      {
        letter: 'A',
        text: '16 sub-redes',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '16 resulta de apenas 4 bits (prefixo /60 -> /64), ignorando metade dos bits disponíveis no /56.',
      },
      {
        letter: 'B',
        text: '128 sub-redes',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Corresponde a 2^7 (7 bits), como se o prefixo original fosse /57 em vez de /56.',
      },
      {
        letter: 'C',
        text: '256 sub-redes',
      },
      {
        letter: 'D',
        text: '4.096 sub-redes',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          '4.096 resulta de 12 bits (prefixo /52 -> /64), extrapolando o espaço cedido ao assinante.',
      },
      {
        letter: 'E',
        text: '65.536 sub-redes',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          '65.536 exige um bloco corporativo /48 (16 bits para sub-rede), não estando disponível em /56.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Do prefixo /56 até /64 restam 64 - 56 = 8 bits (2 dígitos hexadecimais, de 00 a ff) para o campo ID de sub-rede. Assim, podem ser alocadas 2^8 = 256 sub-redes /64 distintas.',
  },
  {
    id: 'q12_6_3',
    topicTag: 'Sub-redes IPv6 Utilizando o ID de Sub-rede',
    sectionId: 'mod12-sec6',
    difficulty: 'Difícil',
    statement:
      'Uma empresa recebeu o bloco 2001:db8:cafe:a000::/52 e aloca sequencialmente sub-redes /64 para suas filiais:\n\nI — A quantidade total de sub-redes /64 possíveis nesse bloco é igual a 4.096.\nII — A última sub-rede /64 pertencente ao bloco é 2001:db8:cafe:afff::/64.\nIII — Alinhar o prefixo em /52 mantém a divisão fora de um limite de nibble.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, apenas, pois a última sub-rede /64 termina no hexteto ffff.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Em /52, o primeiro nibble (dígito a) é fixo; logo, a última sub-rede é afff::/64, não ffff::/64.',
      },
      {
        letter: 'B',
        text: 'I e II, apenas, pois /52 usa três nibbles inteiros até afff::/64.',
      },
      {
        letter: 'C',
        text: 'II e III, apenas, pois 52 não é divisível por 4 dígitos binários.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          '52 é múltiplo exato de 4 (52 / 4 = 13 nibbles), portanto /52 está perfeitamente alinhado ao limite de nibble.',
      },
      {
        letter: 'D',
        text: 'I, II e III, pois todas respeitam a alocação de sub-redes em /64.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Os itens I e II estão corretos, mas III é falso porque 52 é múltiplo de 4 (limite exato de nibble).',
      },
      {
        letter: 'E',
        text: 'III, apenas, porque apenas prefixos /48 e /64 respeitam nibbles.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Qualquer múltiplo de 4 (/48, /52, /56, /60, /64) respeita perfeitamente o limite de nibble hexadecimal.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Em /52, os primeiros 13 nibbles (52 bits: 2001:db8:cafe:a) são fixos e restam 12 bits (3 dígitos hexadecimais) para sub-redes /64. Isso resulta em 2^12 = 4.096 sub-redes (de a000::/64 até afff::/64), todas alinhadas em limite de nibble porque 52 é múltiplo de 4.',
  },
];
