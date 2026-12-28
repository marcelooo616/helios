import type { CesgranrioQuestion } from '../../../types/course';

export const questoes2_5: CesgranrioQuestion[] = [
  {
    id: 'm2-s5-q1',
    topicTag: 'running-config vs startup-config',
    sectionId: 'mod2-sec5',
    difficulty: 'Fácil',
    statement:
      'No Cisco IOS, existe uma diferença fundamental entre os arquivos running-config e startup-config.\n\nAssinale a alternativa que descreve corretamente ambos os arquivos.',
    options: [
      {
        letter: 'A',
        text: 'O running-config fica armazenado de forma permanente após reinicializações, enquanto o startup-config é apagado quando falta energia.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte completamente os conceitos: o running-config está em RAM (volátil) e o startup-config preserva a inicialização.',
      },
      {
        letter: 'B',
        text: 'Ambos os arquivos são idênticos e sincronizados automaticamente a cada comando digitado na CLI.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'As alterações afetam apenas o running-config; o startup-config só é atualizado após salvamento explícito.',
      },
      {
        letter: 'C',
        text: 'O running-config armazena a configuração ativa em memória RAM (perdida ao reiniciar se não for salva), enquanto o startup-config guarda a configuração carregada na inicialização.',
      },
      {
        letter: 'D',
        text: 'O startup-config só armazena endereços IPv6, deixando as configurações IPv4 no running-config.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Não existe separação por versão de protocolo IP entre running-config e startup-config.',
      },
      {
        letter: 'E',
        text: 'O running-config não pode ser visualizado pelo administrador, sendo restrito ao Kernel do switch.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O administrador visualiza o arquivo em execução no modo privilegiado usando show running-config.',
      },
    ],
    correctLetter: 'C',
    justification:
      'As alterações feitas na CLI permanecem na running-config (memória RAM) e são perdidas ao reiniciar caso não sejam salvas na startup-config.',
  },
  {
    id: 'm2-s5-q2',
    topicTag: 'Salvamento em Submodos (do write)',
    sectionId: 'mod2-sec5',
    difficulty: 'Média',
    statement:
      'Um técnico está dentro do submodo de configuração de interface (S1(config-if)#) e deseja salvar imediatamente as alterações realizadas sem precisar sair para o modo EXEC Privilegiado.\n\nO comando adequado para essa ação é:',
    options: [
      {
        letter: 'A',
        text: 'do write',
      },
      {
        letter: 'B',
        text: 'write',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O comando write direto funciona no modo EXEC Privilegiado (#); dentro de submodos como (config-if)# é necessário prefixar com do.',
      },
      {
        letter: 'C',
        text: 'show running-config',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'show running-config apenas exibe a configuração ativa em RAM, sem gravá-la na startup-config.',
      },
      {
        letter: 'D',
        text: 'copy startup-config running-config',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte origem e destino da cópia, além de exigir execução no modo privilegiado ou prefixo do.',
      },
      {
        letter: 'E',
        text: 'exit save',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'exit apenas retorna um nível na hierarquia e não possui o parâmetro save.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Dentro de um submodo de configuração, utiliza-se do write para salvar a configuração ativa diretamente sem sair para o modo EXEC Privilegiado.',
  },
  {
    id: 'm2-s5-q3',
    topicTag: 'Verificação da Configuração Ativa',
    sectionId: 'mod2-sec5',
    difficulty: 'Média',
    statement:
      'Para auditar se todas as senhas configuradas nas linhas de console e VTY de um switch estão devidamente criptografadas na configuração ativa em execução, o administrador deve executar no modo EXEC Privilegiado o comando:',
    options: [
      {
        letter: 'A',
        text: 'show startup-config',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'show startup-config consulta a configuração salva para o próximo boot, não a configuração ativa em execução na RAM.',
      },
      {
        letter: 'B',
        text: 'show ip protocols',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'show ip protocols exibe informações de protocolos de roteamento IP, não o arquivo com senhas das linhas.',
      },
      {
        letter: 'C',
        text: 'enable secret',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'enable secret é um comando de configuração global para definir senha, não de visualização da configuração ativa.',
      },
      {
        letter: 'D',
        text: 'show running-config',
      },
      {
        letter: 'E',
        text: 'banner motd',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'banner motd configura a mensagem legal de advertência antes do login, não audita senhas em execução.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No modo EXEC Privilegiado, o comando show running-config exibe a configuração ativa em RAM, permitindo conferir se as senhas estão criptografadas.',
  },
];
