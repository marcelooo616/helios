import type { LessonSection } from '../../types/course';
import { questoes3_4 } from './questoes/q3_4';

export const secao3_4: LessonSection = {
  id: 'mod3-sec4',
  numero: '3.4',
  titulo: 'Modelos de Referência (OSI vs. TCP/IP)',
  tempoLeituraMin: 6,
  palavrasChave: [
    'modelo osi',
    'tcp/ip',
    'camadas',
    'aplicacao',
    'apresentacao',
    'sessao',
    'transporte',
    'rede',
    'internet',
    'enlace de dados',
    'acesso a rede',
    'fisica',
  ],
  resumoCurto:
    'Benefícios dos modelos em camadas e mapeamento completo entre as 7 camadas do Modelo OSI e as 4 camadas do TCP/IP.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Modelos em camadas facilitam o aprendizado e garantem independência tecnológica: atualizar um protocolo em uma camada (ex.: criar um novo meio físico) não exige alterar os protocolos das camadas superiores.',
    },
    {
      tipo: 'tabela',
      legenda: 'Correspondência entre o Modelo OSI (7 camadas) e o Modelo TCP/IP (4 camadas)',
      cabecalhos: ['Camada OSI', 'Nome (OSI)', 'Função Resumida', 'Camada TCP/IP'],
      linhas: [
        ['7', 'Aplicação', 'Serviços de rede para as aplicações do usuário', 'Aplicação'],
        [
          '6',
          'Apresentação',
          'Formatação/conversão de dados para a aplicação',
          '(Agrupada em Aplicação)',
        ],
        [
          '5',
          'Sessão',
          'Controle do diálogo e conexões entre dispositivos',
          '(Agrupada em Aplicação)',
        ],
        [
          '4',
          'Transporte',
          'Confiabilidade, controle de fluxo, segmentação e reenvio',
          'Transporte',
        ],
        ['3', 'Rede', 'Endereçamento lógico (IP) e entrega origem → destino final', 'Internet'],
        [
          '2',
          'Enlace de Dados',
          'Encaminhamento de quadros no segmento local (NIC a NIC)',
          'Acesso à Rede',
        ],
        [
          '1',
          'Física',
          'Transmissão de bits pelo meio físico (cabeado ou sem fio)',
          '(Agrupada em Acesso à Rede)',
        ],
      ],
    },
    {
      tipo: 'diagrama',
      diagramaId: 'osi-vs-tcpip',
      titulo: 'Correspondência entre Pilha OSI (7 Camadas) e TCP/IP (4 Camadas)',
      legenda:
        'As camadas 7, 6 e 5 do OSI são agrupadas na camada de Aplicação do TCP/IP; já Enlace de Dados (2) e Física (1) correspondem à camada de Acesso à Rede.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'O Modelo OSI (7 camadas) é conceitual/teórico (muito usado no dia a dia técnico referenciando as camadas por número, como "Camada 2" ou "Camada 3"), enquanto o TCP/IP (4 camadas) é o modelo efetivamente implementado nas redes reais.',
    },
  ],
  practiceQuestions: questoes3_4,
};
