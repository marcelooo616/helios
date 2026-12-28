import type { CesgranrioQuestion } from '../../types/course';

export const simulado2: CesgranrioQuestion[] = [
  {
    id: 'sim2_1',
    topicTag: 'Acesso ao Cisco IOS',
    sectionId: 'mod2-sec1',
    difficulty: 'Fácil',
    statement:
      'Na arquitetura de sistemas operacionais de equipamentos de rede, como o Cisco IOS, a interação entre o administrador e o equipamento físico é mediada por camadas distintas.\n\nConsiderando essa arquitetura e os motivos técnicos pelos quais switches e roteadores corporativos são administrados majoritariamente via linha de comando, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O Kernel é a interface gráfica responsável por interpretar os cliques do usuário e traduzi-los diretamente em pulsos elétricos nas portas do switch.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O Kernel faz a ponte entre hardware e software; não é uma interface gráfica.',
      },
      {
        letter: 'B',
        text: 'O Shell permite ao usuário solicitar tarefas ao sistema por meio de GUI ou CLI, sendo a CLI preferida em dispositivos de rede por ser menos suscetível a travamentos e falhas do que interfaces gráficas.',
      },
      {
        letter: 'C',
        text: 'A GUI (Graphic User Interface) substitui o Kernel em switches modernos, eliminando a necessidade de gerenciamento de recursos de hardware.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A GUI faz parte do Shell e nunca substitui o Kernel no gerenciamento de hardware.',
      },
      {
        letter: 'D',
        text: 'O Hardware atua como camada intermediária entre o Shell e o Kernel, controlando quais comandos de texto podem ser executados pelo técnico.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O Hardware é a camada física base; quem atua como intermediário entre software e hardware é o Kernel.',
      },
      {
        letter: 'E',
        text: 'A CLI (Command Line Interface) exige exclusivamente o uso de emuladores de mouse para exibir saídas estruturadas em monitores de alta resolução.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A CLI é operada via teclado com comandos de texto, não exigindo mouse.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O Shell é a interface pela qual o usuário solicita tarefas ao sistema (via GUI ou CLI), sendo a CLI preferida em switches e roteadores corporativos por consumir menos recursos e ser menos suscetível a travamentos e falhas do que interfaces gráficas.',
  },
  {
    id: 'sim2_2',
    topicTag: 'Acesso ao Cisco IOS',
    sectionId: 'mod2-sec1',
    difficulty: 'Fácil',
    statement:
      'Um analista de infraestrutura precisa realizar a configuração inicial de um switch Cisco recém-retirado da caixa, que ainda não possui endereço IP configurado. Após colocá-lo em produção, a equipe deverá administrá-lo remotamente seguindo as boas práticas de segurança corporativa.\n\nOs métodos de acesso adequados para a **configuração inicial local** e para o **gerenciamento remoto seguro**, respectivamente, são:',
    options: [
      {
        letter: 'A',
        text: 'Telnet e SSH.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Telnet é acesso remoto inseguro e exige rede/IP já configurados.',
      },
      {
        letter: 'B',
        text: 'SSH e Console.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte a ordem dos métodos (local vs. remoto).',
      },
      {
        letter: 'C',
        text: 'Telnet e Console.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Telnet não serve para configuração inicial sem IP e Console não é método remoto.',
      },
      {
        letter: 'D',
        text: 'Console e SSH.',
      },
      {
        letter: 'E',
        text: 'Console e Telnet.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta a Console para configuração inicial, mas erra ao indicar Telnet (texto claro) como gerenciamento remoto seguro.',
      },
    ],
    correctLetter: 'D',
    justification:
      'A porta física Console é usada para configuração inicial local quando o equipamento ainda não tem IP, e o SSH estabelece sessão remota criptografada conforme as boas práticas de segurança.',
  },
  {
    id: 'sim2_3',
    topicTag: 'Navegação no Cisco IOS',
    sectionId: 'mod2-sec2',
    difficulty: 'Fácil',
    statement:
      'Durante uma janela de manutenção em um switch corporativo, um técnico observa a seguinte sequência de prompts exibidos no terminal:\n\n1. S1>\n2. S1#\n3. S1(config)#\n4. S1(config-if)#\n\nOs modos do Cisco IOS correspondentes aos prompts 1, 2, 3 e 4, nessa ordem, são:',
    options: [
      {
        letter: 'A',
        text: 'EXEC Usuário, EXEC Privilegiado, Configuração Global e Configuração de Interface.',
      },
      {
        letter: 'B',
        text: 'EXEC Privilegiado, EXEC Usuário, Configuração de Linha e Configuração Global.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "Inverte Usuário com Privilegiado e confunde '(config)#' com Configuração de Linha.",
      },
      {
        letter: 'C',
        text: 'EXEC Usuário, Configuração Global, EXEC Privilegiado e Configuração de Interface.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "Troca a ordem de EXEC Privilegiado ('#') e Configuração Global ('(config)#').",
      },
      {
        letter: 'D',
        text: 'Configuração Global, EXEC Privilegiado, Configuração de Interface e EXEC Usuário.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Desorganiza completamente a hierarquia dos prompts.',
      },
      {
        letter: 'E',
        text: 'EXEC Usuário, EXEC Privilegiado, Configuração de Interface e Configuração Global.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "Inverte Configuração Global ('(config)#') com Configuração de Interface ('(config-if)#').",
      },
    ],
    correctLetter: 'A',
    justification:
      "No Cisco IOS, '>' indica EXEC Usuário, '#' indica EXEC Privilegiado, '(config)#' indica Configuração Global e '(config-if)#' indica Configuração de Interface.",
  },
  {
    id: 'sim2_4',
    topicTag: 'Navegação no Cisco IOS',
    sectionId: 'mod2-sec2',
    difficulty: 'Fácil',
    statement:
      'Um administrador está configurando a porta Fa0/1 de um switch, encontrando-se no prompt S1(config-if)#. Ele precisa retornar **diretamente** ao modo EXEC Privilegiado (S1#) para executar um comando de verificação, sem precisar passar etapa por etapa pelos modos intermediários.\n\nPara atingir esse objetivo em uma única ação, o administrador deve utilizar:',
    options: [
      {
        letter: 'A',
        text: 'O comando exit uma única vez.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          "Executar 'exit' uma única vez volta apenas um nível, indo para 'S1(config)#'.",
      },
      {
        letter: 'B',
        text: 'O comando disable ou o atalho Ctrl + C.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "'disable' sai do modo privilegiado para o modo usuário ('>') e não roda em 'config-if'.",
      },
      {
        letter: 'C',
        text: 'O comando logout seguido de enable.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          "'logout' encerra a sessão no terminal, não sendo o comando de retorno ao modo privilegiado.",
      },
      {
        letter: 'D',
        text: 'O comando configure terminal seguido de exit.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "'configure terminal' serve para entrar em configuração global, não para sair de submodos.",
      },
      {
        letter: 'E',
        text: 'O comando end ou a combinação de teclas Ctrl + Z.',
      },
    ],
    correctLetter: 'E',
    justification:
      "O comando 'end' ou o atalho 'Ctrl + Z' sai imediatamente de qualquer submodo de configuração e retorna diretamente ao modo EXEC Privilegiado ('#').",
  },
  {
    id: 'sim2_5',
    topicTag: 'Estrutura de Comandos e Sintaxe',
    sectionId: 'mod2-sec3',
    difficulty: 'Média',
    statement:
      'No Cisco IOS, a sintaxe dos comandos distingue palavras-chave fixas de argumentos variáveis, além de permitir abreviações válidas. Analise o comando abaixo executado no modo EXEC Privilegiado:\n\n- S1# ping 10.10.10.5\n\nSobre a estrutura e o comportamento dos comandos na CLI do IOS, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: '10.10.10.5 é uma palavra-chave fixa definida pelo sistema operacional, enquanto ping é um argumento variável.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "Inverte os conceitos: 'ping' é o comando e '10.10.10.5' é o argumento variável.",
      },
      {
        letter: 'B',
        text: 'O IOS não aceita abreviações de comandos; qualquer comando incompleto gera erro de sintaxe imediato.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O IOS aceita abreviações válidas; só gera erro quando a abreviação é ambígua.',
      },
      {
        letter: 'C',
        text: '10.10.10.5 é um argumento definido pelo usuário, e comandos como configure terminal podem ser abreviados (ex.: conf t) desde que identifiquem o comando de forma única.',
      },
      {
        letter: 'D',
        text: 'O comando show ip protocols utiliza protocols como argumento variável definido livremente pelo administrador.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "Em 'show ip protocols', 'protocols' é uma palavra-chave fixa do sistema, não um argumento livre.",
      },
      {
        letter: 'E',
        text: 'Abreviações só funcionam no modo EXEC Usuário (>), sendo bloqueadas no modo de Configuração Global por segurança.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Abreviações funcionam em todos os modos do IOS, inclusive na Configuração Global.',
      },
    ],
    correctLetter: 'C',
    justification:
      "Em 'ping 10.10.10.5', o endereço IP é um argumento variável definido pelo usuário, e o IOS aceita abreviações como 'conf t' desde que identifiquem o comando de forma única.",
  },
  {
    id: 'sim2_6',
    topicTag: 'Configuração Básica e Hardening Inicial',
    sectionId: 'mod2-sec4',
    difficulty: 'Média',
    statement:
      'Para padronizar o inventário de equipamentos de rede de uma refinaria, a equipe de TI definiu regras para atribuir o nome de host (hostname) aos switches Cisco no modo de Configuração Global.\n\nAssinale a alternativa que apresenta um comando de atribuição de hostname **VÁLIDO** segundo as regras de nomenclatura do Cisco IOS.',
    options: [
      {
        letter: 'A',
        text: 'hostname 1-Switch-Andar',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: "Inválido porque começa com número ('1') em vez de letra.",
      },
      {
        letter: 'B',
        text: 'hostname S1-Andar1',
      },
      {
        letter: 'C',
        text: 'hostname Switch Andar 1',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inválido porque contém espaços em branco.',
      },
      {
        letter: 'D',
        text: 'hostname Switch_Andar_1-',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: "Inválido porque termina com traço ('-') em vez de letra ou dígito.",
      },
      {
        letter: 'E',
        text: 'hostname -S1Andar1',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: "Inválido porque começa com hífen ('-') em vez de letra.",
      },
    ],
    correctLetter: 'B',
    justification:
      "'S1-Andar1' atende a todas as regras do Cisco IOS: começa com letra, não contém espaços, usa apenas letras, números e traços, e termina com dígito.",
  },
  {
    id: 'sim2_7',
    topicTag: 'Configuração Básica e Hardening Inicial',
    sectionId: 'mod2-sec4',
    difficulty: 'Média',
    statement:
      'Um analista precisa habilitar o acesso remoto via linhas virtuais (VTY) em um switch Cisco que suporta 16 sessões simultâneas, exigindo senha no momento da conexão.\n\nAssinale a alternativa que apresenta a sequência correta de comandos a partir do modo de Configuração Global (S1(config)#).',
    options: [
      {
        letter: 'A',
        text: 'line vty 0 15, seguido de password <senha> e login.',
      },
      {
        letter: 'B',
        text: 'line vty 1 16, seguido de enable secret <senha> e login.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          "A numeração começa em 0 (0 a 15), não em 1, e 'enable secret' não é usado dentro de linha VTY.",
      },
      {
        letter: 'C',
        text: 'line console 0 15, seguido de password <senha> e login.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "'line console 0' configura apenas a porta física local, não as 16 sessões remotas VTY.",
      },
      {
        letter: 'D',
        text: 'line vty 0 16, seguido de password <senha> e no shutdown.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          "'0 16' seriam 17 sessões e 'no shutdown' é comando de interface, não de linha VTY.",
      },
      {
        letter: 'E',
        text: 'line vty 0 15, seguido apenas de password <senha>, pois a verificação de senha é ativa sem o comando login.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          "Acerta 'line vty 0 15' e 'password', mas sem o comando 'login' a verificação de senha não é ativada.",
      },
    ],
    correctLetter: 'A',
    justification:
      "16 sessões simultâneas correspondem à faixa '0 15' (contando o zero), configurada com 'line vty 0 15', seguida de 'password <senha>' e 'login' para ativar a exigência de senha.",
  },
  {
    id: 'sim2_8',
    topicTag: 'Configuração Básica e Hardening Inicial',
    sectionId: 'mod2-sec4',
    difficulty: 'Média',
    statement:
      'Após configurar um switch de acesso, o analista executou o comando show running-config e percebeu que a senha do modo privilegiado aparecia criptografada, porém as senhas das linhas console 0 e vty 0 15 estavam visíveis em texto limpo.\n\nConsiderando o comportamento padrão do Cisco IOS, a causa dessa diferença e o comando necessário no modo de Configuração Global para ocultar as senhas em texto limpo são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'Uso de enable password no modo privilegiado; executar encrypt password-all.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "'enable password' fica em texto claro e 'encrypt password-all' não existe no IOS.",
      },
      {
        letter: 'B',
        text: 'Falha na gravação da NVRAM; executar copy running-config startup-config.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Salvar na NVRAM não criptografa senhas que estão em texto claro.',
      },
      {
        letter: 'C',
        text: 'Uso de enable secret na console; executar login local nas linhas VTY.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: "'enable secret' não é comando de linha console.",
      },
      {
        letter: 'D',
        text: 'Uso de enable secret (criptografado por padrão) versus password nas linhas (texto limpo); executar service password-encryption.',
      },
      {
        letter: 'E',
        text: 'Uso de Telnet em vez de SSH; executar banner motd #criptografia#.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          "O protocolo de acesso não altera a exibição no arquivo e 'banner motd' apenas exibe texto de aviso.",
      },
    ],
    correctLetter: 'D',
    justification:
      "'enable secret' já criptografa a senha por padrão, enquanto o comando 'password' nas linhas console e VTY armazena em texto limpo até que 'service password-encryption' seja ativado na Configuração Global.",
  },
  {
    id: 'sim2_9',
    topicTag: 'Configuração Básica e Hardening Inicial',
    sectionId: 'mod2-sec4',
    difficulty: 'Fácil',
    statement:
      'A política de segurança da informação da empresa exige que, antes mesmo de o usuário inserir credenciais em um switch Cisco, seja exibida uma mensagem legal informando que o acesso é restrito a pessoal autorizado.\n\nPara atender a essa exigência no modo de Configuração Global, o comando adequado é:',
    options: [
      {
        letter: 'A',
        text: 'hostname #Acesso restrito a pessoal autorizado#',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "'hostname' define o nome do equipamento, não a mensagem de aviso legal.",
      },
      {
        letter: 'B',
        text: 'login message "Acesso restrito a pessoal autorizado"',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: "'login message' não é um comando válido no Cisco IOS.",
      },
      {
        letter: 'C',
        text: 'service banner-encryption #Acesso restrito#',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "Mistura sintaxe de 'service password-encryption' com banner; comando inexistente.",
      },
      {
        letter: 'D',
        text: 'motd access-only #Acesso restrito a pessoal autorizado#',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          "'motd access-only' não existe; o comando correto começa com 'banner motd'.",
      },
      {
        letter: 'E',
        text: 'banner motd #Acesso restrito a pessoal autorizado#',
      },
    ],
    correctLetter: 'E',
    justification:
      "O comando 'banner motd' no modo de Configuração Global, com um caractere delimitador idêntico no início e no fim (como '#'), exibe a mensagem legal antes do login.",
  },
  {
    id: 'sim2_10',
    topicTag: 'Verificação e Salvamento de Configurações',
    sectionId: 'mod2-sec5',
    difficulty: 'Média',
    statement:
      'Um técnico realizou diversas alterações críticas em um switch Cisco via CLI, mas, após uma queda de energia no rack, o equipamento reiniciou e todas as configurações feitas naquele dia foram perdidas.\n\nEssa perda ocorreu porque as configurações ativas permanecem na memória RAM (running-config) até serem gravadas na configuração de inicialização (startup-config). Para evitar esse problema, o técnico deveria ter executado:',
    options: [
      {
        letter: 'A',
        text: 'show startup-config no modo EXEC Usuário.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "'show startup-config' apenas exibe o arquivo salvo, sem gravar alterações.",
      },
      {
        letter: 'B',
        text: 'copy startup-config running-config no modo de Configuração Global.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte origem e destino (sobrescreveria a RAM com a configuração antiga) e não roda diretamente em Configuração Global.',
      },
      {
        letter: 'C',
        text: 'copy running-config startup-config (ou write) no modo EXEC Privilegiado, ou do write em um submodo de configuração.',
      },
      {
        letter: 'D',
        text: 'reload save no modo de Configuração de Interface.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: "'reload save' não existe no Cisco IOS.",
      },
      {
        letter: 'E',
        text: 'service config-save no modo de Configuração Global.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: "'service config-save' é um comando inexistente.",
      },
    ],
    correctLetter: 'C',
    justification:
      "Para gravar a configuração ativa (RAM / running-config) na configuração de inicialização (startup-config), usa-se 'copy running-config startup-config' (ou 'write') no modo privilegiado, ou 'do write' em submodos.",
  },
  {
    id: 'sim2_11',
    topicTag: 'Portas, Meios Físicos e Endereçamento IP',
    sectionId: 'mod2-sec6',
    difficulty: 'Média',
    statement:
      'Durante o planejamento de endereçamento de uma nova rede corporativa com suporte a pilha dupla (IPv4 e IPv6), um analista documentou as características estruturais dos dois protocolos.\n\nAssinale a alternativa que apresenta corretamente a comparação entre IPv4 e IPv6.',
    options: [
      {
        letter: 'A',
        text: 'O IPv4 possui 32 bits em notação decimal pontuada (4 octetos de 0 a 255), enquanto o IPv6 possui 128 bits em notação hexadecimal (grupos de 4 dígitos separados por dois pontos) e não diferencia maiúsculas de minúsculas.',
      },
      {
        letter: 'B',
        text: 'O IPv4 possui 32 bytes em notação decimal pontuada, enquanto o IPv6 possui 128 bytes em notação hexadecimal com diferenciação obrigatória entre letras maiúsculas e minúsculas.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Troca bits por bytes (32 bytes / 128 bytes) e afirma erroneamente que IPv6 é case-sensitive.',
      },
      {
        letter: 'C',
        text: 'O IPv4 possui 64 bits em notação decimal, enquanto o IPv6 possui 128 bits em notação binária separada por pontos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Erra o tamanho do IPv4 (é 32 bits, não 64) e a notação do IPv6 (é hexadecimal com dois pontos, não binária).',
      },
      {
        letter: 'D',
        text: 'O IPv4 possui 32 bits em notação hexadecimal, enquanto o IPv6 possui 128 bits em notação decimal pontuada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte as notações de IPv4 (decimal) e IPv6 (hexadecimal).',
      },
      {
        letter: 'E',
        text: 'O IPv4 e o IPv6 possuem ambos 128 bits, diferenciando-se apenas pelo uso de pontos no IPv4 e dois pontos no IPv6.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'IPv4 possui 32 bits, não 128 bits.',
      },
    ],
    correctLetter: 'A',
    justification:
      "O IPv4 tem 32 bits em notação decimal pontuada (4 octetos de 0 a 255), enquanto o IPv6 tem 128 bits em notação hexadecimal (grupos de 4 dígitos separados por ':') e não diferencia maiúsculas de minúsculas.",
  },
  {
    id: 'sim2_12',
    topicTag: 'Portas, Meios Físicos e Endereçamento IP',
    sectionId: 'mod2-sec6',
    difficulty: 'Média',
    statement:
      'Um usuário de uma estação de trabalho consegue acessar normalmente servidores e impressoras localizados na mesma rede local (LAN), mas não consegue acessar nenhum site da Internet nem sistemas hospedados em outras filiais. Ao inspecionar a configuração TCP/IP do host, o analista verifica que o endereço IP e a máscara de sub-rede estão corretos.\n\nO parâmetro de configuração IP ausente ou incorreto que explica esse sintoma — e sua respectiva função — é:',
    options: [
      {
        letter: 'A',
        text: 'A máscara de sub-rede, responsável por traduzir nomes de domínio em endereços IP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Traduzir nomes em IP é função do DNS, e a máscara já estava correta segundo o enunciado.',
      },
      {
        letter: 'B',
        text: 'O endereço da VLAN 1, responsável por encaminhar pacotes entre redes remotas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A VLAN 1 no switch serve para gerenciamento remoto, não como roteador para a Internet.',
      },
      {
        letter: 'C',
        text: 'O endereço do servidor de arquivos, responsável por definir a parte de rede e de host do endereço IP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Diferenciar rede e host é função da máscara de sub-rede, não de um servidor de arquivos.',
      },
      {
        letter: 'D',
        text: 'O banner MOTD, responsável por autenticar o host junto ao provedor de Internet.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Banner MOTD é apenas uma mensagem de aviso em dispositivos de rede.',
      },
      {
        letter: 'E',
        text: 'O Gateway Padrão (Default Gateway), que corresponde ao endereço IP do roteador usado pelo host para alcançar redes remotas.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O Gateway Padrão (Default Gateway) é o endereço IP do roteador que o host utiliza para encaminhar pacotes destinados a redes remotas (outras filiais e Internet).',
  },
  {
    id: 'sim2_13',
    topicTag: 'Configuração de IP de Gerenciamento no Switch (SVI)',
    sectionId: 'mod2-sec7',
    difficulty: 'Difícil',
    statement:
      'Para administrar remotamente um switch Cisco de Camada 2 via rede, um técnico executou os comandos abaixo no modo de Configuração Global:\n\n- S1(config)# interface vlan 1\n- S1(config-if)# ip address 192.168.1.20 255.255.255.0\n- S1(config-if)# exit\n\nApós testar a conectividade a partir de um computador na mesma sub-rede (192.168.1.10/24), o ping 192.168.1.20 falhou. Considerando apenas os comandos executados, a causa provável da falha é que o técnico:',
    options: [
      {
        letter: 'A',
        text: 'Configurou o IP em uma interface virtual (SVI), quando deveria tê-lo configurado diretamente na porta física Fa0/1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "Em switches de Camada 2, o IP de gerenciamento é configurado justamente na SVI ('interface vlan 1'), não em portas físicas L2.",
      },
      {
        letter: 'B',
        text: 'Omitiu o comando no shutdown dentro de interface vlan 1, deixando a interface virtual administrativamente desativada.',
      },
      {
        letter: 'C',
        text: 'Utilizou uma máscara de sub-rede inválida para o endereço 192.168.1.20.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "A máscara '255.255.255.0' (/24) é perfeitamente válida e compatível com '192.168.1.10/24'.",
      },
      {
        letter: 'D',
        text: 'Não executou o comando enable antes de atribuir o endereço IP na interface.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          "Se o técnico já estava em 'S1(config)#', ele já havia passado pelo modo privilegiado ('enable').",
      },
      {
        letter: 'E',
        text: 'Esqueceu de configurar o comando service password-encryption antes do ip address.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Criptografia de senhas não tem relação com a resposta ao ping na SVI.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Interfaces virtuais de switch (SVI) exigem o comando no shutdown para serem ativadas administrativamente; sem ele, a interface permanece down e não responde ao ping.',
  },
  {
    id: 'sim2_14',
    topicTag: 'Acesso ao Cisco IOS',
    sectionId: 'mod2-sec1',
    difficulty: 'Difícil',
    statement:
      'Em relação aos meios físicos de rede e às ferramentas de acesso a dispositivos intermediários, assinale a alternativa **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'A escolha do meio físico (par trançado, fibra óptica, coaxial ou wireless) considera distância máxima do sinal, ambiente de instalação, velocidade/volume de dados e custo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta: lista os quatro critérios técnicos de escolha do meio físico.',
      },
      {
        letter: 'B',
        text: 'Programas emuladores de terminal, como PuTTY e Tera Term, são utilizados no computador do técnico para estabelecer sessões Console, SSH ou Telnet com switches e roteadores.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta: descreve o papel de emuladores como PuTTY e Tera Term.',
      },
      {
        letter: 'C',
        text: 'O Telnet criptografa automaticamente o usuário, a senha e todos os comandos enviados durante uma sessão remota, oferecendo o mesmo nível de proteção do SSH.',
      },
      {
        letter: 'D',
        text: 'As comunicações em rede dependem das interfaces dos dispositivos finais e dos meios físicos adequados para interconectá-los à infraestrutura.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta: descreve a dependência das interfaces e meios físicos na comunicação.',
      },
      {
        letter: 'E',
        text: 'A porta Console é uma interface física dedicada do equipamento, fundamental para configuração inicial e recuperação local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta: define o papel da porta física Console.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A questão pede a INCORRETA. O Telnet NÃO criptografa a sessão: usuário, senha e comandos trafegam em texto claro, oferecendo segurança muito inferior ao SSH.',
  },
  {
    id: 'sim2_15',
    topicTag: 'Configuração de IP de Gerenciamento no Switch (SVI)',
    sectionId: 'mod2-sec7',
    difficulty: 'Difícil',
    statement:
      'Um analista de suporte N2 assumiu a configuração de um switch Cisco novo e aplicou quatro ações distintas:\n\nI — Configurou o endereço 192.168.10.5 255.255.255.0 e no shutdown na interface vlan 1.\nII — Definiu a senha de acesso remoto em line vty 0 15, mas esqueceu de digitar o comando login.\nIII — Aplicou enable secret P3tr0br@s! no modo de Configuração Global.\nIV — Executou do write ao final da sessão.\n\nConsiderando as ações realizadas, é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'Todas as configurações serão perdidas caso o switch seja reiniciado, pois do write não salva a configuração na inicialização.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "'do write' salva a configuração na inicialização diretamente de submodos.",
      },
      {
        letter: 'B',
        text: 'A senha do modo privilegiado aparecerá em texto claro no show running-config porque não foi executado service password-encryption.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          "'enable secret' é criptografado por padrão, independentemente de 'service password-encryption'.",
      },
      {
        letter: 'C',
        text: 'O switch não responderá ao ping 192.168.10.5 dentro da mesma VLAN porque falta configurar um gateway padrão na SVI.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Comunicação dentro da mesma VLAN/sub-rede não depende de gateway padrão.',
      },
      {
        letter: 'D',
        text: 'O switch terá sua SVI ativa e configuração salva após reinício, com a senha do modo privilegiado criptografada, porém o acesso remoto VTY não exigirá a senha configurada devido à ausência do comando login.',
      },
      {
        letter: 'E',
        text: 'Apenas 15 sessões simultâneas serão suportadas nas linhas VTY configuradas, pois a numeração 0 15 reserva a linha 0 exclusivamente para a porta Console.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          "A faixa '0 15' suporta 16 sessões remotas simultâneas; a porta Console é independente ('line console 0').",
      },
    ],
    correctLetter: 'D',
    justification:
      "A SVI foi ativada ('no shutdown'), a configuração foi salva ('do write') e 'enable secret' já nasce criptografada; porém, sem o comando 'login' em 'line vty 0 15', o acesso remoto não exigirá a senha configurada.",
  },
];
