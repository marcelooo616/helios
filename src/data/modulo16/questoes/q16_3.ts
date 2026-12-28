import type { CesgranrioQuestion } from '../../../types/course';

export const questoes16_3: CesgranrioQuestion[] = [
  {
    id: 'q16_3_1',
    topicTag: 'Mitigação de Ataques, Defesa em Profundidade e AAA',
    sectionId: 'mod16-sec3',
    difficulty: 'Fácil',
    statement:
      'Para elevar a resiliência de sua infraestrutura contra ameaças TCP/IP, uma empresa combinou firewall de borda, sistema de prevenção de intrusões (IPS), túneis VPN e servidor AAA operando de forma integrada em múltiplas camadas.\n\nEssa estratégia corporativa de segurança é conhecida como:',
    options: [
      {
        letter: 'A',
        text: 'Defesa em profundidade, por empregar dispositivos e serviços em camadas.',
      },
      {
        letter: 'B',
        text: 'Filtragem de URL, por inspecionar apenas nomes de domínio na borda.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Filtragem de URL é uma técnica específica de controle de navegação em firewalls, não uma arquitetura multicamadas completa.',
      },
      {
        letter: 'C',
        text: 'Redirecionamento de porta, por concentrar acessos em um único host pivô.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Redirecionamento de porta é uma técnica de ataque de acesso, não uma estratégia defensiva.',
      },
      {
        letter: 'D',
        text: 'Recuperação de desastres, por substituir controles ativos por cópias em fita.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Recuperação de desastres (DRP) trata da restauração pós-incidente, e não da combinação preventiva de dispositivos de segurança.',
      },
      {
        letter: 'E',
        text: 'Autenticação local, por eliminar servidores centrais e usar senhas estáticas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O cenário cita explicitamente um servidor AAA centralizado integrado a firewall, IPS e VPN.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A abordagem de Defesa em Profundidade (ou segurança em camadas) combina múltiplos dispositivos e serviços de rede — como VPN, firewall, IPS e AAA — trabalhando em conjunto para proteger ativos e usuários.',
  },
  {
    id: 'q16_3_2',
    topicTag: 'Mitigação de Ataques, Defesa em Profundidade e AAA',
    sectionId: 'mod16-sec3',
    difficulty: 'Média',
    statement:
      'O gestor de infraestrutura está implementando um servidor AAA para controlar o acesso administrativo aos roteadores de núcleo e precisa mapear corretamente cada função do framework:\n\nI — Verificar a identidade do analista antes de liberar o acesso à rede.\nII — Definir quais comandos e níveis de privilégio o analista pode executar.\nIII — Registrar o tempo de conexão, as alterações feitas e os recursos consumidos.\n\nOs itens I, II e III correspondem, respectivamente, a:',
    options: [
      {
        letter: 'A',
        text: 'Autorização, autenticação e contabilidade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os dois primeiros pilares: verificar identidade é autenticação, enquanto definir privilégios é autorização.',
      },
      {
        letter: 'B',
        text: 'Autenticação, contabilidade e autorização.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte autorização com contabilidade nos itens II e III.',
      },
      {
        letter: 'C',
        text: 'Contabilidade, autorização e autenticação.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Coloca o registro de auditoria antes da verificação de identidade, invertendo a ordem lógica do framework AAA.',
      },
      {
        letter: 'D',
        text: 'Autenticação, autorização e contabilidade.',
      },
      {
        letter: 'E',
        text: 'Auditoria, criptografia e autorização.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Criptografia não é um dos três pilares nomeados na sigla AAA (Authentication, Authorization, Accounting).',
      },
    ],
    correctLetter: 'D',
    justification:
      'Na arquitetura AAA, Autenticação valida quem pode acessar a rede, Autorização define quais ações o usuário pode executar e Contabilidade (Accounting) registra o tempo, comandos e recursos consumidos na sessão.',
  },
  {
    id: 'q16_3_3',
    topicTag: 'Mitigação de Ataques, Defesa em Profundidade e AAA',
    sectionId: 'mod16-sec3',
    difficulty: 'Média',
    statement:
      'Ao revisar o plano de continuidade operacional de uma empresa, a auditoria interna avaliou as diretrizes de backup e gestão de atualizações adotadas para servidores e equipamentos Cisco IOS.\n\nSobre as boas práticas de backup e gestão de patches, todas as afirmações estão corretas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Backups completos podem ser combinados com backups parciais frequentes de arquivos alterados.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta conforme as boas práticas de frequência de backup; o enunciado pede a exceção.',
      },
      {
        letter: 'B',
        text: 'Cópias de segurança devem ser validadas periodicamente para confirmar a integridade da restauração.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta sobre o pilar de validação dos backups; o enunciado busca a afirmação incorreta.',
      },
      {
        letter: 'C',
        text: 'Mídias de backup devem permanecer sempre no mesmo rack dos servidores para acelerar o restauro.',
      },
      {
        letter: 'D',
        text: 'Arquivos de backup devem ser protegidos por senhas fortes exigidas no processo de restauração.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta sobre o pilar de segurança dos backups; o enunciado pede a exceção.',
      },
      {
        letter: 'E',
        text: 'Aplicar atualizações e patches do fabricante é o meio mais eficaz para reduzir ataques de worms.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta destacada no CCNA ITN sobre gestão de patches; o enunciado solicita a exceção.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Os backups devem ser armazenados em locais externos aprovados (off-site) e em esquema de rotação, para proteger as cópias caso ocorra sinistro físico na instalação principal. Mantê-los no mesmo rack viola essa diretriz.',
  },
];
