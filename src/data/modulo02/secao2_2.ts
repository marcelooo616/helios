import type { LessonSection } from '../../types/course';
import { questoes2_2 } from './questoes/q2_2';

export const secao2_2: LessonSection = {
  id: 'mod2-sec2',
  numero: '2.2',
  titulo: 'Navegação no Cisco IOS (Modos de Comando)',
  tempoLeituraMin: 5,
  palavrasChave: [
    'exec usuario',
    'exec privilegiado',
    'enable',
    'configure terminal',
    'config-line',
    'config-if',
    'exit',
    'end',
    'ctrl+z',
  ],
  resumoCurto:
    'Hierarquia de modos de privilégio no Cisco IOS, prompts correspondentes e comandos de navegação e saída.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O Cisco IOS divide o acesso em níveis hierárquicos de privilégio, identificados visualmente pelo símbolo no prompt:',
    },
    {
      tipo: 'tabela',
      legenda: 'Hierarquia de modos de comando e prompts do Cisco IOS',
      cabecalhos: ['Modo', 'Prompt Exemplo', 'O que permite fazer', 'Comando de Entrada'],
      linhas: [
        [
          'EXEC Usuário',
          'Switch>',
          'Monitoramento básico limitado (sem alterar configurações).',
          'Acesso inicial',
        ],
        [
          'EXEC Privilegiado',
          'Switch#',
          'Todos os comandos de diagnóstico, visualização e acesso à configuração.',
          'enable',
        ],
        [
          'Configuração Global',
          'Switch(config)#',
          'Alterações que afetam o dispositivo como um todo (hostname, senhas).',
          'configure terminal',
        ],
        [
          'Configuração de Linha',
          'Switch(config-line)#',
          'Configurar acessos de Console, Auxiliar ou VTY (SSH/Telnet).',
          'line console 0 / line vty 0 15',
        ],
        [
          'Configuração de Interface',
          'Switch(config-if)#',
          'Configurar uma porta física ou interface virtual específica (ex: Fa0/1).',
          'interface f0/1',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comandos de Saída e Navegação Rápida',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'exit',
          texto: 'Volta exatamente um nível na hierarquia (ex: de config-if para config).',
        },
        {
          rotulo: 'end ou Ctrl + Z',
          texto:
            'Sai imediatamente de qualquer submodo e retorna direto ao EXEC Privilegiado (#).',
        },
      ],
    },
  ],
  practiceQuestions: questoes2_2,
};
