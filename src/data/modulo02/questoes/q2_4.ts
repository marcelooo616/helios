import type { CesgranrioQuestion } from '../../../types/course';

export const questoes2_4: CesgranrioQuestion[] = [
  {
    id: 'm2-s4-q1',
    topicTag: 'Hardening Inicial (Hostname e Senhas)',
    sectionId: 'mod2-sec4',
    difficulty: 'Média',
    statement:
      'Ao aplicar o hardening inicial em um switch Cisco, um analista executou as seguintes ações no modo de Configuração Global:\n\nI — Definiu o nome do equipamento com hostname S1-Core.\nII — Definiu a senha do modo privilegiado com enable secret Adm#2026.\nIII — Aplicou service password-encryption.\n\nSobre o efeito dessas três ações, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O comando hostname S1-Core será rejeitado porque nomes de host não podem conter hífen.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'As regras de hostname permitem letras, números e traços (hífen), desde que comece com letra e termine com letra ou dígito.',
      },
      {
        letter: 'B',
        text: 'O comando service password-encryption é obrigatório para que o enable secret funcione.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O comando enable secret já nasce criptografado por padrão e não depende de service password-encryption.',
      },
      {
        letter: 'C',
        text: 'A senha definida em enable secret ficará visível em texto claro no show running-config.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Senhas com password ficam em texto claro antes da criptografia, mas enable secret já é armazenado criptografado.',
      },
      {
        letter: 'D',
        text: 'O prompt passará a exibir S1-Core, a senha do modo privilegiado já nasce criptografada e as demais senhas em texto plano serão ocultadas na configuração.',
      },
      {
        letter: 'E',
        text: 'O comando service password-encryption substitui a necessidade de usar SSH no acesso remoto.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'service password-encryption protege senhas no arquivo de configuração local, não criptografa sessões de rede como o SSH.',
      },
    ],
    correctLetter: 'D',
    justification:
      'S1-Core atende às regras de nomenclatura, enable secret armazena a senha criptografada por padrão e service password-encryption criptografa as senhas em texto claro na configuração.',
  },
  {
    id: 'm2-s4-q2',
    topicTag: 'Banner MOTD',
    sectionId: 'mod2-sec4',
    difficulty: 'Média',
    statement:
      'Um administrador precisa configurar uma mensagem legal de advertência exibida a qualquer pessoa que tente acessar um switch Cisco, antes da autenticação.\n\nSobre o comando banner motd, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Deve ser executado no modo EXEC Usuário (>) sem uso de caracteres delimitadores.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'banner motd é configurado no modo de Configuração Global (config)# e exige caractere delimitador no início e no fim.',
      },
      {
        letter: 'B',
        text: 'Utiliza um caractere delimitador idêntico no início e no fim da mensagem (como #), não podendo esse caractere aparecer no meio do texto.',
      },
      {
        letter: 'C',
        text: 'Exige que o switch tenha pelo menos 16 sessões VTY ativas simultaneamente para ser exibido.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O banner MOTD é exibido antes do login independentemente do número de sessões VTY ativas.',
      },
      {
        letter: 'D',
        text: 'Substitui o comando login nas linhas de console e VTY.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'banner motd apenas exibe a advertência antes do login; a verificação de senha continua dependendo do comando login.',
      },
      {
        letter: 'E',
        text: 'Só é exibido após o usuário errar a senha três vezes consecutivas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O Banner MOTD é exibido antes mesmo de o usuário informar a senha no login.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O comando banner motd usa um caractere delimitador (como #) idêntico no início e no fim da mensagem, de modo que qualquer ocorrência desse caractere no texto encerraria a mensagem antes da hora.',
  },
  {
    id: 'm2-s4-q3',
    topicTag: 'Linhas VTY (0 15)',
    sectionId: 'mod2-sec4',
    difficulty: 'Difícil',
    statement:
      'Em um switch Cisco configurado com line vty 0 15, qual é a quantidade máxima de sessões remotas simultâneas suportadas por essa faixa de linhas virtuais?',
    options: [
      {
        letter: 'A',
        text: '14 sessões.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Subestima o intervalo de 0 a 15 inclusive.',
      },
      {
        letter: 'B',
        text: '15 sessões.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Pegadinha clássica: esquece que a contagem inicia no 0 (0 a 15 totalizam 16 linhas, e não 15).',
      },
      {
        letter: 'C',
        text: '1 sessão exclusiva de console.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'line console 0 é a porta física única de console; line vty 0 15 trata das linhas virtuais remotas.',
      },
      {
        letter: 'D',
        text: '32 sessões.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'O intervalo numérico de 0 a 15 soma 16 linhas, não 32.',
      },
      {
        letter: 'E',
        text: '16 sessões.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Contando a linha 0 até a linha 15, o comando line vty 0 15 configura 16 sessões remotas simultâneas (SSH/Telnet).',
  },
];
