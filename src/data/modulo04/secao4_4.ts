import type { LessonSection } from '../../types/course';
import { questoes4_4 } from './questoes/q4_4';

export const secao4_4: LessonSection = {
  id: 'mod4-sec4',
  numero: '4.4',
  titulo: 'Padrões UTP, Categorias e Terminações',
  tempoLeituraMin: 5,
  palavrasChave: [
    'tia/eia-568',
    'cat 3',
    'cat 5',
    'cat 5e',
    'cat 6',
    'straight-through',
    'crossover',
    'rollover',
    't568a',
    't568b',
    'auto-mdix',
  ],
  resumoCurto:
    'Normas TIA/EIA-568 e IEEE, categorias de cabos UTP, pinagens Straight-through, Crossover e Rollover, e detecção Auto-MDIX.',
  blocos: [
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Padronização',
          texto:
            'A TIA/EIA-568 define categorias, comprimentos, conectores, terminações e testes; o IEEE estabelece os padrões elétricos de desempenho.',
        },
        {
          rotulo: 'Categorias',
          texto:
            'Cat 3 (telefonia), Cat 5 / 5e (suporta até 1 Gbps) e Cat 6 (maiores larguras de banda, com separador plástico interno entre os pares).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Tipos de Cabos UTP',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo de terminações e uso clássico de cabos UTP',
      cabecalhos: ['Tipo de Cabo', 'Pinagem nas Pontas', 'Uso Clássico'],
      linhas: [
        [
          'Direto (Straight-through)',
          'Mesmo padrão (T568A–T568A ou T568B–T568B)',
          'Equipamentos diferentes (PC ↔ Switch, Switch ↔ Roteador).',
        ],
        [
          'Cruzado (Crossover)',
          'Padrões diferentes (T568A em uma ponta, T568B na outra)',
          'Equipamentos iguais (Switch ↔ Switch, Roteador ↔ Roteador).',
        ],
        [
          'Rollover',
          'Proprietário Cisco',
          'Conexão da porta serial do host à porta Console do switch/roteador.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Placas de rede e switches modernos possuem Auto-MDIX, que detecta automaticamente o tipo de cabo e inverte os pares internamente, dispensando o cabo crossover (exceto em equipamentos legados).',
    },
  ],
  practiceQuestions: questoes4_4,
};
