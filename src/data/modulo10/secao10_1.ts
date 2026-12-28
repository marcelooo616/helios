import type { LessonSection } from '../../types/course';
import { questoes10_1 } from './questoes/q10_1';

export const secao10_1: LessonSection = {
  id: 'mod10-sec1',
  numero: '10.1',
  titulo: 'Configurações Iniciais e Proteção de Acesso do Roteador',
  tempoLeituraMin: 7,
  palavrasChave: [
    'hostname',
    'enable secret',
    'line console 0',
    'line vty 0 4',
    'transport input',
    'service password-encryption',
    'banner motd',
    'copy running-config startup-config',
    'nvram',
    'hardening',
  ],
  resumoCurto:
    'Sequência obrigatória de configuração inicial e endurecimento (hardening) de um roteador Cisco IOS: identificação, proteção dos modos EXEC usuário e privilegiado, acesso remoto VTY, criptografia de senhas, banner legal e salvamento na NVRAM.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Ao retirar um roteador Cisco da caixa ou reiniciá-lo com a configuração de fábrica, ele não possui senhas, identificação de host nem políticas de acesso remoto. Antes de atribuir endereços IP às interfaces e colocá-lo em produção, o administrador deve executar um roteiro ordenado de configuração inicial e proteção (hardening), garantindo identificação clara, controle de acesso em todas as linhas e persistência da configuração.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Roteiro de Configuração Inicial no Cisco IOS',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Todas as definições básicas partem da elevação do modo EXEC usuário (prompt >) para o modo EXEC privilegiado (prompt #) com o comando enable, seguido da entrada no modo de configuração global com configure terminal. A tabela abaixo resume cada tarefa essencial, o comando exato e o modo CLI correspondente.',
    },
    {
      tipo: 'tabela',
      legenda: 'Etapas fundamentais de configuração inicial e proteção básica do roteador',
      cabecalhos: ['Etapa', 'Modo CLI', 'Comando Cisco IOS', 'Finalidade'],
      linhas: [
        [
          '1. Identificar dispositivo',
          'config',
          'hostname R1',
          'Define o nome exibido no prompt e em logs/protocolos de descoberta.',
        ],
        [
          '2. Proteger EXEC privilegiado',
          'config',
          'enable secret class',
          'Exige senha armazenada com hash criptográfico ao digitar enable.',
        ],
        [
          '3. Proteger console físico',
          'config-line',
          'line console 0 / password cisco / login',
          'Exige autenticação no acesso direto via porta de console.',
        ],
        [
          '4. Proteger acesso remoto',
          'config-line',
          'line vty 0 4 / password cisco / login / transport input ssh',
          'Controla até 5 sessões remotas simultâneas e define o protocolo permitido.',
        ],
        [
          '5. Criptografar senhas simples',
          'config',
          'service password-encryption',
          'Ofusca senhas em texto claro exibidas no arquivo running-config.',
        ],
        [
          '6. Configurar aviso legal',
          'config',
          'banner motd # Aviso legal #',
          'Exibe notificação de acesso restrito antes do login.',
        ],
        [
          '7. Salvar configuração',
          'EXEC privilegiado',
          'copy running-config startup-config',
          'Persiste a configuração da RAM (volátil) na NVRAM (não volátil).',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Script Completo de Hardening Inicial (R1)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A seguir, apresenta-se a sequência completa de comandos Cisco IOS aplicada ao roteador R1. Em laboratórios acadêmicos costumam-se usar senhas didáticas como class e cisco, mas em ambientes corporativos reais devem ser adotadas senhas complexas ou autenticação centralizada (AAA com TACACS+/RADIUS).',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração inicial e proteção básica no roteador R1',
      linguagem: 'cisco',
      codigo: `Router> enable
Router# configure terminal
Router(config)# hostname R1
R1(config)# enable secret class
R1(config)# line console 0
R1(config-line)# password cisco
R1(config-line)# login
R1(config-line)# exit
R1(config)# line vty 0 4
R1(config-line)# password cisco
R1(config-line)# login
R1(config-line)# transport input ssh telnet
R1(config-line)# exit
R1(config)# service password-encryption
R1(config)# banner motd # Acesso nao autorizado e estritamente proibido. #
R1(config)# end
R1# copy running-config startup-config
Destination filename [startup-config]? 
Building configuration...
[OK]`,
      observacao:
        'Em produção, prefira transport input ssh (sem telnet) para evitar tráfego de credenciais em texto claro na rede. O comando end retorna diretamente ao modo EXEC privilegiado, onde copy running-config startup-config é executado.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comparativo de Mecanismos de Proteção de Senhas',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O Cisco IOS trata as senhas de maneiras distintas conforme o comando utilizado. Um erro recorrente em provas é acreditar que service password-encryption oferece criptografia forte ou substitui enable secret.',
    },
    {
      tipo: 'tabela',
      legenda: 'Diferenças entre mecanismos de armazenamento de senhas no Cisco IOS',
      cabecalhos: ['Comando', 'Tipo / Algoritmo', 'Comportamento no running-config', 'Nível de Segurança'],
      linhas: [
        [
          'enable password',
          'Texto claro (Tipo 0) ou ofuscado (Tipo 7)',
          'Legível sem service password-encryption; sobreposto por enable secret.',
          'Baixo (evitar em produção)',
        ],
        [
          'enable secret',
          'Hash criptográfico (MD5 Tipo 5, SHA-256 Tipo 8 ou scrypt Tipo 9)',
          'Armazenada sempre como hash unidirecional; tem precedência sobre enable password.',
          'Alto (recomendado)',
        ],
        [
          'service password-encryption',
          'Ofuscação reversível (Tipo 7)',
          'Converte senhas em texto claro (console, vty, enable password) em código Tipo 7; não altera enable secret.',
          'Baixo (protege apenas contra leitura visual casual)',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Boas Práticas para Banner MOTD e Linhas VTY',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Delimitador do banner motd',
          texto:
            'O primeiro caractere digitado após banner motd (como #, % ou $) funciona como delimitador de abertura e fechamento. Esse mesmo caractere não pode aparecer dentro do texto da mensagem.',
        },
        {
          rotulo: 'Conteúdo jurídico do banner',
          texto:
            'O texto deve informar claramente que apenas usuários autorizados podem acessar o equipamento e que o acesso é monitorado. Nunca inclua saudações como "Bem-vindo", pois isso pode enfraquecer a responsabilização legal em incidentes de invasão.',
        },
        {
          rotulo: 'Linhas VTY e comando login',
          texto:
            'A faixa line vty 0 4 representa cinco linhas virtuais simultâneas (0, 1, 2, 3 e 4). Sem o comando login associado à password, a autenticação não é ativada; além disso, para SSH completo em produção exige-se domínio IP, par de chaves RSA e login local com usuário criado via username.',
        },
        {
          rotulo: 'RAM versus NVRAM',
          texto:
            'O arquivo running-config reside na RAM (memória volátil) e entra em vigor imediatamente. O comando copy running-config startup-config grava uma cópia na NVRAM (não volátil), impedindo a perda das configurações após uma queda de energia ou comando reload.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em operações de infraestrutura, o uso de Telnet nas linhas VTY transmite usuário, senha e comandos em texto simples, vulneráveis a captura de pacotes (sniffing). Embora o comando transport input ssh telnet permita ambos os protocolos em laboratórios de transição, o padrão de segurança corporativo é restringir o acesso remoto exclusivamente a transport input ssh (ou desabilitar com transport input none em linhas não utilizadas).',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'As questões da Cesgranrio frequentemente testam três pontos desta seção: (1) enable secret tem precedência sobre enable password e usa hash forte; (2) service password-encryption aplica ofuscação fraca (Tipo 7) apenas às senhas em texto claro, não alterando enable secret; e (3) copy running-config startup-config copia da RAM para a NVRAM (e não o inverso).',
    },
  ],
  practiceQuestions: questoes10_1,
};
