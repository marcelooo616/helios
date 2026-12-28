import type { CesgranrioQuestion } from '../../../types/course';

export const questoes2_2: CesgranrioQuestion[] = [
  {
    id: 'm2-s2-q1',
    topicTag: 'Modos de Comando do Cisco IOS',
    sectionId: 'mod2-sec2',
    difficulty: 'Fácil',
    statement:
      'Um técnico acessou um switch Cisco pela primeira vez e visualizou o prompt Switch>. Ao tentar alterar o nome do equipamento, o comando não foi reconhecido.\n\nEsse comportamento ocorre porque o prompt exibido indica o modo:',
    options: [
      {
        letter: 'A',
        text: 'EXEC Usuário, que permite apenas monitoramento básico limitado, sem alterar configurações.',
      },
      {
        letter: 'B',
        text: 'EXEC Privilegiado, que bloqueia alterações de hostname por padrão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O EXEC Privilegiado é identificado pelo símbolo #, não >, e dá acesso à configuração global via configure terminal.',
      },
      {
        letter: 'C',
        text: 'Configuração Global, no qual é obrigatório digitar exit antes de configurar o dispositivo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A Configuração Global exibe o prompt (config)# e é exatamente o modo onde se altera o dispositivo como um todo.',
      },
      {
        letter: 'D',
        text: 'Configuração de Linha, restrito exclusivamente à definição de senhas VTY.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O modo de Configuração de Linha usa o prompt (config-line)# e também configura linhas de Console e Auxiliar.',
      },
      {
        letter: 'E',
        text: 'Configuração de Interface, voltado apenas para ativação de portas físicas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A Configuração de Interface usa o prompt (config-if)# e configura tanto portas físicas quanto interfaces virtuais.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O prompt terminado em > identifica o modo EXEC Usuário, que permite apenas monitoramento básico limitado sem alterar configurações.',
  },
  {
    id: 'm2-s2-q2',
    topicTag: 'Navegação e Saída de Modos',
    sectionId: 'mod2-sec2',
    difficulty: 'Média',
    statement:
      'Analise os dois comandos de navegação utilizados no Cisco IOS quando o administrador está no modo de Configuração de Interface (S1(config-if)#):\n\nI — exit\nII — end (ou Ctrl + Z)\n\nRespectivamente, os prompts resultantes após a execução única do comando I e do comando II são:',
    options: [
      {
        letter: 'A',
        text: 'S1> e S1(config)#',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'De (config-if)#, exit volta um nível para (config)# (e não para >), enquanto end vai direto para #.',
      },
      {
        letter: 'B',
        text: 'S1# e S1>',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte e erra os destinos: end leva para S1# e exit em submodo de interface retorna para S1(config)#.',
      },
      {
        letter: 'C',
        text: 'S1(config-line)# e S1(config)#',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'exit não alterna entre submodos irmãos como (config-line)#, nem end para em (config)#.',
      },
      {
        letter: 'D',
        text: 'S1(config)# e S1#',
      },
      {
        letter: 'E',
        text: 'S1# e S1(config-if)#',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os comportamentos: exit sobe apenas um nível para S1(config)# e end sai para o EXEC Privilegiado S1#.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O comando exit retorna exatamente um nível hierárquico (de config-if para config), enquanto end ou Ctrl + Z retorna imediatamente ao EXEC Privilegiado (#).',
  },
  {
    id: 'm2-s2-q3',
    topicTag: 'Hierarquia de Configuração',
    sectionId: 'mod2-sec2',
    difficulty: 'Média',
    statement:
      'Para configurar a senha da porta física de console de um switch a partir do modo EXEC Privilegiado (S1#), o administrador deve transitar corretamente pelos modos hierárquicos do IOS.\n\nA sequência correta de comandos para entrar no modo de configuração da console é:',
    options: [
      {
        letter: 'A',
        text: 'enable seguido de interface console 0.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'No modo S1# já se está no EXEC Privilegiado (enable é usado em >) e console é configurada via line console 0.',
      },
      {
        letter: 'B',
        text: 'configure terminal seguido de line console 0.',
      },
      {
        letter: 'C',
        text: 'line console 0 seguido de configure terminal.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inverte a ordem: o comando line console 0 só existe dentro do modo de Configuração Global (configure terminal).',
      },
      {
        letter: 'D',
        text: 'interface vlan 1 seguido de line console 0.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'interface vlan 1 acessa a SVI de gerenciamento IP, não sendo pré-requisito nem disponível antes de configure terminal.',
      },
      {
        letter: 'E',
        text: 'show running-config seguido de line console 0.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'show running-config apenas exibe a configuração ativa, mantendo o prompt em S1# sem entrar em Configuração Global.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A partir de S1#, entra-se primeiro na Configuração Global com configure terminal e, em seguida, no submodo da console com line console 0.',
  },
];
