import type { LessonSection } from '../../types/course';
import { questoes5_3 } from './questoes/q5_3';

export const secao5_3: LessonSection = {
  id: 'mod5-sec3',
  numero: '5.3',
  titulo: 'Conversão entre Binário e Decimal (Endereços IPv4)',
  tempoLeituraMin: 6,
  palavrasChave: [
    'conversao binario decimal',
    'conversao decimal binario',
    'subtracao sucessiva',
    'octeto ipv4',
    '192.168.11.10',
    '168',
    'paridade',
    'mascara de sub-rede',
  ],
  resumoCurto:
    'Passo a passo validado para converter octetos IPv4 de binário para decimal e de decimal para binário usando o método das subtrações sucessivas.',
  blocos: [
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: '1. Conversão de Binário para Decimal (Soma das Posições Ativas)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para converter um octeto de 8 bits para decimal, alinhe cada bit sob a tabela 128 — 64 — 32 — 16 — 8 — 4 — 2 — 1 e some apenas os valores posicionais onde o bit for 1 (bits 0 são descartados).',
    },
    {
      tipo: 'tabela',
      legenda: 'Conversão completa do endereço IPv4 11000000.10101000.00001011.00001010',
      cabecalhos: ['Octeto', 'Representação Binária', 'Cálculo das Posições com Bit 1', 'Decimal'],
      linhas: [
        ['1º Octeto', '11000000', '128 + 64', '192'],
        ['2º Octeto', '10101000', '128 + 32 + 8', '168'],
        ['3º Octeto', '00001011', '8 + 2 + 1', '11'],
        ['4º Octeto', '00001010', '8 + 2', '10'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: '2. Conversão de Decimal para Binário (Subtrações Sucessivas)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'No caminho inverso, comece sempre pelo bit mais significativo (128) e avance até 1. A regra é direta: se o valor atual for maior ou igual ao peso da coluna, registre o bit 1 e subtraia esse peso; caso contrário, registre o bit 0 e mantenha o valor para a próxima coluna.',
    },
    {
      tipo: 'codigo',
      titulo: 'Passo a passo: convertendo o octeto decimal 168 para binário',
      linguagem: 'text',
      codigo: `Valor inicial: 168
168 >= 128 ? SIM -> bit 1 | resto: 168 - 128 = 40
 40 >=  64 ? NAO -> bit 0 | resto: 40
 40 >=  32 ? SIM -> bit 1 | resto:  40 -  32 =  8
  8 >=  16 ? NAO -> bit 0 | resto:  8
  8 >=   8 ? SIM -> bit 1 | resto:   8 -   8 =  0
  0 >=   4 ? NAO -> bit 0 | resto:  0
  0 >=   2 ? NAO -> bit 0 | resto:  0
  0 >=   1 ? NAO -> bit 0 | resto:  0

Resultado: 168 (base 10) = 10101000 (base 2)
Prova real: 128 + 32 + 8 = 168`,
      observacao: 'Quando o resto chega a 0, todas as posições restantes à direita recebem obrigatoriamente bit 0.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Esse exato método é usado diariamente no cálculo de máscaras de sub-rede (VLSM/CIDR). Por exemplo, os valores típicos de máscara (128, 192, 224, 240, 248, 252, 254, 255) são simplesmente bits 1 contínuos da esquerda para a direita.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atalho de paridade para eliminar alternativas em segundos: apenas a posição 0 (LSB) tem valor ímpar (2^0 = 1); todas as demais (128 a 2) são pares. Portanto, todo octeto decimal ÍMPAR termina obrigatoriamente em bit 1, e todo octeto decimal PAR termina em bit 0.',
    },
  ],
  practiceQuestions: questoes5_3,
};
