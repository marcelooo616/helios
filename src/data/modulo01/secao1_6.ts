import type { LessonSection } from '../../types/course';

export const secao1_6: LessonSection = {
  id: 'mod1-sec6',
  numero: '1.6',
  titulo: 'Redes Confiáveis (Os 4 Pilares da Arquitetura)',
  tempoLeituraMin: 7,
  palavrasChave: [
    'tolerancia a falhas',
    'redundancia',
    'comutacao por pacotes',
    'comutacao por circuito',
    'escalabilidade',
    'qos',
    'latencia',
    'jitter',
    'triade cia',
    'confidencialidade',
    'integridade',
    'disponibilidade',
  ],
  resumoCurto:
    'Tolerância a falhas, escalabilidade, qualidade de serviço (QoS) e segurança baseada na Tríade CIA.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Para sustentar uma rede convergente em produção, a arquitetura precisa garantir quatro características fundamentais:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Tolerância a Falhas',
          texto:
            'Limita o impacto de falhas de hardware ou enlace e permite recuperação rápida. É viabilizada por redundância (múltiplos caminhos físicos, eliminando pontos únicos de falha) e pela comutação por pacotes (onde cada pacote pode seguir rotas diferentes até o destino — diferente da comutação por circuito, que trava um caminho dedicado).',
        },
        {
          rotulo: 'Escalabilidade',
          texto:
            'Capacidade de crescer rapidamente (novos usuários, filiais e serviços) sem degradar o desempenho da rede existente, graças ao uso de padrões abertos e protocolos padronizados.',
        },
        {
          rotulo: 'Qualidade de Serviço (QoS)',
          texto:
            'Conjunto de políticas para gerenciar congestionamentos e priorizar tráfegos sensíveis ao tempo (voz e vídeo em tempo real) sobre tráfegos tolerantes a atraso (e-mail, download de arquivos), controlando latência (atraso) e jitter (variação do atraso).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Segurança (Tríade CIA)',
    },
    {
      tipo: 'paragrafo',
      texto: 'Protege tanto a infraestrutura física quanto os dados em trânsito:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Confidencialidade',
          texto:
            'Apenas destinatários autorizados podem ler os dados (garantida por criptografia e controle de acesso).',
        },
        {
          rotulo: 'Integridade',
          texto:
            'Garante que os dados não foram alterados ou corrompidos durante a transmissão (garantida por hashes e assinaturas).',
        },
        {
          rotulo: 'Disponibilidade',
          texto:
            'Garante acesso confiável e pontual aos serviços para usuários autorizados (garantida por redundância e proteção contra DDoS).',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A tríade CIA (Confidencialidade, Integridade e Disponibilidade) e a diferença entre comutação por pacotes e comutação por circuito são presença quase certa em provas de infraestrutura da Cesgranrio.',
    },
  ],
  practiceQuestions: [],
};
