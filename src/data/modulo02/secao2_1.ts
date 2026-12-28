import type { LessonSection } from '../../types/course';
import { questoes2_1 } from './questoes/q2_1';

export const secao2_1: LessonSection = {
  id: 'mod2-sec1',
  numero: '2.1',
  titulo: 'Acesso ao Cisco IOS (Arquitetura e Métodos)',
  tempoLeituraMin: 5,
  palavrasChave: [
    'cisco ios',
    'hardware',
    'kernel',
    'shell',
    'gui',
    'cli',
    'console',
    'ssh',
    'telnet',
    'putty',
    'tera term',
  ],
  resumoCurto:
    'Arquitetura em três camadas do Cisco IOS (Hardware, Kernel e Shell) e métodos de acesso local e remoto.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Todo dispositivo de rede (switch ou roteador) precisa de um sistema operacional — no ecossistema Cisco, o Cisco IOS — estruturado em três camadas:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Hardware',
          texto: 'Parte física do equipamento (componentes eletrônicos).',
        },
        {
          rotulo: 'Kernel',
          texto:
            'Faz a ponte entre o hardware e o software, gerenciando como os recursos físicos atendem às requisições.',
        },
        {
          rotulo: 'Shell',
          texto:
            'Interface pela qual o administrador interage com o sistema, podendo ser GUI (interface gráfica com janelas/ícones) ou CLI (interface de linha de comando).',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Por que a CLI domina em Infraestrutura?',
      texto:
        'Interfaces gráficas (GUI) consomem mais recursos e podem travar ou falhar; por isso, switches e roteadores corporativos são administrados majoritariamente via CLI.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Métodos de Acesso ao Dispositivo',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo entre os métodos de acesso e emuladores de terminal no Cisco IOS',
      cabecalhos: ['Método', 'Tipo de Acesso', 'Característica / Segurança'],
      linhas: [
        [
          'Console',
          'Físico (porta dedicada)',
          'Usado para configuração inicial e manutenção local quando não há rede ativa.',
        ],
        [
          'SSH (Secure Shell)',
          'Remoto (via rede)',
          'Estabelece sessão CLI remota criptografada (padrão obrigatório em produção).',
        ],
        [
          'Telnet',
          'Remoto (via rede)',
          'Estabelece sessão CLI remota insegura (tráfego e senhas trafegam em texto claro).',
        ],
        [
          'Emuladores de Terminal',
          'Software cliente',
          'Programas como PuTTY e Tera Term usados no PC para conectar via Console, SSH ou Telnet.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Cesgranrio cobra frequentemente a diferença entre SSH (criptografado, seguro) e Telnet (texto claro, inseguro). Em qualquer cenário corporativo moderno, o uso de Telnet é considerado falha de segurança.',
    },
  ],
  practiceQuestions: questoes2_1,
};
