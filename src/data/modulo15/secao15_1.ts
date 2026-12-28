import type { LessonSection } from '../../types/course';
import { questoes15_1 } from './questoes/q15_1';

export const secao15_1: LessonSection = {
  id: 'mod15-sec1',
  numero: '15.1',
  titulo: 'Camadas de Aplicação, Apresentação e Sessão',
  tempoLeituraMin: 7,
  palavrasChave: [
    'camada de aplicacao',
    'apresentacao',
    'sessao',
    'osi',
    'tcp/ip',
    'codecs',
    'criptografia',
    'compactacao',
    'dialogos',
    'protocolos de aplicacao',
  ],
  resumoCurto:
    'Como as camadas 7, 6 e 5 do modelo OSI são agrupadas na camada de Aplicação do TCP/IP e o papel de cada uma na comunicação entre programas e a rede.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A camada de Aplicação representa o topo das pilhas de protocolos de rede e constitui o ponto de contato mais próximo do usuário final e dos programas em execução nos hosts. É nessa camada que as solicitações geradas por navegadores, clientes de e-mail ou ferramentas de transferência de arquivos são traduzidas em mensagens estruturadas e entregues aos serviços da rede subjacente.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Enquanto o modelo de referência OSI divide essas responsabilidades em três camadas distintas — Aplicação (7), Apresentação (6) e Sessão (5) —, o modelo TCP/IP agrupa todas essas funções em uma única camada chamada Aplicação. Em ambos os modelos, é indispensável que origem e destino executem protocolos compatíveis para que a mensagem seja interpretada corretamente.',
    },
    {
      tipo: 'tabela',
      legenda: 'Correspondência entre o Modelo OSI e o Modelo TCP/IP nas camadas superiores',
      cabecalhos: ['Camada OSI', 'Camada TCP/IP', 'Responsabilidades Principais', 'Exemplos de Tecnologias e Protocolos'],
      linhas: [
        [
          '7 — Aplicação',
          'Aplicação',
          'Interface entre o software do usuário e a rede; define o formato das requisições e respostas entre aplicações.',
          'HTTP, HTTPS, SMTP, POP3, IMAP, DNS, DHCP, FTP, TFTP, SMB, SSH, Telnet',
        ],
        [
          '6 — Apresentação',
          'Aplicação',
          'Formatação/tradução de dados (codecs), compactação/descompactação e criptografia/descriptografia.',
          'JPEG, PNG, MPEG, ASCII/UTF-8, compressão ZIP/GZIP, TLS/SSL',
        ],
        [
          '5 — Sessão',
          'Aplicação',
          'Criação, manutenção, controle e reinício de diálogos (sessões) entre aplicações de origem e destino.',
          'NetBIOS, RPC, gerenciamento de sessões SIP e diálogos de banco de dados',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Três Funções Principais da Camada de Apresentação (Camada 6 OSI)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Formatação e codificação de dados',
          texto:
            'Prepara os dados no dispositivo de origem em um formato padronizado e compatível para que possam ser interpretados pelo dispositivo de destino. Um exemplo cotidiano são os codecs de áudio, vídeo e imagem (como MPEG, JPEG e PNG) e os padrões de codificação de texto.',
        },
        {
          rotulo: 'Compactação e descompactação',
          texto:
            'Reduz o volume de dados antes do envio pela rede, otimizando o uso da largura de banda disponível. No destino, a própria camada de Apresentação realiza a descompactação para restaurar o conteúdo original.',
        },
        {
          rotulo: 'Criptografia e descriptografia',
          texto:
            'Protege dados sensíveis contra leitura não autorizada durante o trânsito pela rede, cifrando as informações na origem e decifrando-as no destino com as chaves correspondentes.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'O Papel da Camada de Sessão (Camada 5 OSI)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A camada de Sessão gerencia os diálogos entre as aplicações de origem e destino. Ela troca informações de controle para iniciar a conversação, manter a sessão ativa durante a transferência de dados, sincronizar pontos de verificação e reiniciar sessões que sejam interrompidas ou permaneçam ociosas por longos períodos.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Protocolos de Aplicação vs. Aplicações do Usuário',
    },
    {
      tipo: 'paragrafo',
      texto:
        'É fundamental não confundir o programa utilizado pelo usuário (como Google Chrome, Microsoft Outlook ou FileZilla) com o protocolo da camada de Aplicação (como HTTP, SMTP ou FTP). O protocolo define rigorosamente as regras, a sintaxe das mensagens, os tipos de solicitação e os códigos de resposta que permitem a interoperabilidade entre softwares de fabricantes diferentes.',
    },
    {
      tipo: 'codigo',
      titulo: 'Inspeção de serviços e sessões TCP de camada de aplicação (exemplo conceitual)',
      linguagem: 'bash',
      codigo: `# No Windows ou Linux, o utilitário netstat lista conexões de aplicação ativas
C:\\> netstat -an | findstr "ESTABLISHED"
  TCP    192.168.10.25:51422    172.217.172.110:443    ESTABLISHED   # HTTPS
  TCP    192.168.10.25:51430    10.10.5.20:143         ESTABLISHED   # IMAP
  TCP    192.168.10.25:51445    10.10.5.12:445         ESTABLISHED   # SMB

# No Cisco IOS, o comando show tcp brief exibe sessões TCP abertas no roteador
R1# show tcp brief
TCB       Local Address               Foreign Address             (state)
6782A140  192.168.10.1.22             192.168.10.50.53110         ESTAB`,
      observacao:
        'As portas de destino (443, 143, 445, 22) identificam o serviço de aplicação específico no servidor, enquanto o host cliente utiliza portas dinâmicas/efêmeras (como 51422).',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Quando um analista acessa um portal corporativo seguro via navegador, as três funções das camadas superiores ocorrem de forma integrada: a aplicação web estrutura a requisição HTTP, a função de apresentação aplica compressão e criptografia TLS, e a função de sessão mantém o diálogo ativo entre o navegador e o servidor.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Fundação Cesgranrio frequentemente cobra o mapeamento direto entre os modelos OSI e TCP/IP e a associação de funções específicas às camadas 5, 6 e 7: codecs, compactação e criptografia pertencem à camada de Apresentação (6); início, manutenção e reinício de diálogos pertencem à camada de Sessão (5); no TCP/IP, todas são consolidadas na camada de Aplicação.',
    },
  ],
  practiceQuestions: questoes15_1,
};
