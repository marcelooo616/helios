import type { LessonSection } from '../../types/course';
import { questoes4_2 } from './questoes/q4_2';

export const secao4_2: LessonSection = {
  id: 'mod4-sec2',
  numero: '4.2',
  titulo: 'Métricas de Desempenho (Banda, Latência, Throughput e Goodput)',
  tempoLeituraMin: 5,
  palavrasChave: [
    'largura de banda',
    'bandwidth',
    'latencia',
    'throughput',
    'goodput',
    'overhead',
    'bps',
    'mbps',
    'gbps',
    'gargalo',
  ],
  resumoCurto:
    'Diferenças técnicas e operacionais entre largura de banda, latência, taxa de transferência (Throughput) e Goodput.',
  blocos: [
    {
      tipo: 'tabela',
      legenda: 'Comparativo das métricas de desempenho na Camada Física',
      cabecalhos: ['Métrica', 'Definição Técnica', 'Ponto de Atenção (Prova & Prática)'],
      linhas: [
        [
          'Largura de Banda (Bandwidth)',
          'Capacidade teórica de dados que um meio pode transportar por segundo (bps, Mbps, Gbps).',
          'Ex.: 100 Mbps = 100 milhões de bits/s; 1 Gbps = 1 bilhão de bits/s.',
        ],
        [
          'Latência',
          'Tempo total (incluindo atrasos do meio) para o dado viajar da origem ao destino.',
          'Afeta diretamente aplicações em tempo real (VoIP, vídeo).',
        ],
        [
          'Taxa de Transferência (Throughput)',
          'Quantidade real de bits transferidos pelo meio em um período de tempo.',
          'Nunca é maior que o enlace mais lento (gargalo) do caminho.',
        ],
        [
          'Goodput',
          'Quantidade de dados realmente úteis entregues à aplicação.',
          'Fórmula: Goodput = Throughput - Overhead (desconta cabeçalhos, controle de sessão e retransmissões).',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Cesgranrio cobra frequentemente a diferença entre Throughput (tráfego total efetivo) e Goodput (apenas dados úteis, descontando o overhead dos protocolos).',
    },
  ],
  practiceQuestions: questoes4_2,
};
