import type { CesgranrioQuestion } from '../../../types/course';

export const questoes2_1: CesgranrioQuestion[] = [
  {
    id: 'm2-s1-q1',
    topicTag: 'Arquitetura do Cisco IOS',
    sectionId: 'mod2-sec1',
    difficulty: 'Fácil',
    statement:
      'Na arquitetura de um sistema operacional de rede como o Cisco IOS, cada camada exerce um papel específico na mediação entre o administrador e o equipamento físico.\n\nA camada responsável por fazer a ponte entre o hardware e o software, gerenciando como os recursos físicos atendem às requisições do sistema, é denominada:',
    options: [
      {
        letter: 'A',
        text: 'Shell.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O Shell é a interface (CLI ou GUI) pela qual o usuário interage com o sistema, não a ponte direta com o hardware.',
      },
      {
        letter: 'B',
        text: 'Kernel.',
      },
      {
        letter: 'C',
        text: 'CLI.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'CLI (Interface de Linha de Comando) é um tipo de Shell baseado em texto, não a camada de gerenciamento de hardware.',
      },
      {
        letter: 'D',
        text: 'GUI.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'GUI (Interface Gráfica) é uma modalidade de Shell com janelas e ícones, não a camada intermediária de sistema.',
      },
      {
        letter: 'E',
        text: 'PuTTY.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'PuTTY é um software emulador de terminal executado no PC do administrador, não uma camada do Cisco IOS.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Na arquitetura em três camadas do Cisco IOS, o Kernel faz a ponte entre o hardware e o software, gerenciando como os recursos físicos atendem às requisições.',
  },
  {
    id: 'm2-s1-q2',
    topicTag: 'Métodos de Acesso (SSH vs Telnet)',
    sectionId: 'mod2-sec1',
    difficulty: 'Fácil',
    statement:
      'Um analista de suporte precisa acessar remotamente um switch de distribuição já em operação na rede corporativa.\n\nPara atender às normas internas de segurança da informação e impedir que credenciais sejam capturadas por interceptação de tráfego, ele deve utilizar:',
    options: [
      {
        letter: 'A',
        text: 'Porta física Console conectada diretamente via cabo serial a partir de outro estado.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A porta Console exige acesso físico local ao equipamento, sendo inviável diretamente via cabo serial a partir de outro estado.',
      },
      {
        letter: 'B',
        text: 'Telnet, pois criptografa automaticamente a sessão de linha de comando.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O Telnet trafega comandos e senhas em texto claro (inseguro), não oferecendo criptografia.',
      },
      {
        letter: 'C',
        text: 'Interface gráfica (GUI) local, já que a CLI não suporta autenticação remota.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A CLI suporta acesso e autenticação remota via SSH/Telnet e é o padrão em infraestrutura corporativa.',
      },
      {
        letter: 'D',
        text: 'Emulador de terminal sem protocolo de transporte, conectando-se apenas pelo endereço MAC.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Emuladores de terminal (PuTTY, Tera Term) conectam via Console, SSH ou Telnet; o acesso remoto pela rede depende de IP e protocolo.',
      },
      {
        letter: 'E',
        text: 'SSH (Secure Shell), por estabelecer uma sessão remota de linha de comando criptografada.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O SSH (Secure Shell) estabelece uma sessão CLI remota criptografada, protegendo credenciais e comandos contra interceptação em produção.',
  },
  {
    id: 'm2-s1-q3',
    topicTag: 'CLI vs GUI e Emuladores',
    sectionId: 'mod2-sec1',
    difficulty: 'Média',
    statement:
      'Ao comparar interfaces gráficas (GUI) e interfaces de linha de comando (CLI) na administração de switches e roteadores corporativos, assinale a alternativa **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'A CLI permite que o técnico execute comandos baseados em texto usando o teclado.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmativa correta sobre o funcionamento da CLI; o comando solicita a alternativa incorreta.',
      },
      {
        letter: 'B',
        text: 'Interfaces gráficas tendem a consumir mais recursos e podem travar ou falhar com maior frequência.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmativa correta: o maior consumo de recursos e risco de travamento explica o predomínio da CLI.',
      },
      {
        letter: 'C',
        text: 'Equipamentos de rede corporativos exigem exclusivamente interface gráfica (GUI) para configurações avançadas de produção.',
      },
      {
        letter: 'D',
        text: 'Programas como PuTTY e Tera Term atuam como emuladores de terminal para acesso via Console, SSH ou Telnet.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmativa correta conforme a tabela de métodos de acesso e emuladores de terminal.',
      },
      {
        letter: 'E',
        text: 'Tanto a GUI quanto a CLI são formas de o usuário interagir com o sistema operacional por meio do Shell.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmativa correta: o Shell representa a camada de interação, podendo ser GUI ou CLI.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Switches e roteadores corporativos são administrados majoritariamente via CLI justamente porque interfaces gráficas consomem mais recursos e podem travar ou falhar.',
  },
];
