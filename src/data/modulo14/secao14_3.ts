import type { LessonSection } from '../../types/course';
import { questoes14_3 } from './questoes/q14_3';

export const secao14_3: LessonSection = {
  id: 'mod14-sec3',
  numero: '14.3',
  titulo: 'Números de Porta, Sockets e Comando netstat',
  tempoLeituraMin: 8,
  palavrasChave: [
    'número de porta',
    'socket',
    'iana',
    'well-known',
    'portas registradas',
    'portas efêmeras',
    'netstat',
    '0 a 1023',
    '49152 a 65535',
  ],
  resumoCurto:
    'Identificação de processos via portas de 16 bits, pares de sockets (IP:Porta), classificação oficial das três faixas IANA, tabela de portas padrão TCP/UDP e auditoria de conexões com netstat.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Os cabeçalhos TCP e UDP destinam dois campos de 16 bits cada para identificar a Porta de Origem e a Porta de Destino. Como 2 elevado a 16 resulta em 65.536 combinações, os números de porta variam de 0 a 65.535. Quando um cliente acessa um serviço remoto, seu sistema operacional seleciona dinamicamente uma porta de origem disponível e envia o segmento direcionado à porta bem conhecida onde o serviço escuta no servidor. Na resposta, o servidor inverte os papéis: a porta do serviço passa a ser a porta de origem e a porta efêmera do cliente torna-se a porta de destino.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Sockets e Pares de Sockets',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A combinação do endereço IP de um host com o número de porta de um processo forma um socket (escrito no formato IP:Porta, como 192.168.1.5:1099). O socket identifica de forma exclusiva um processo específico em execução naquele dispositivo. Já o par de sockets — composto pelo socket de origem e pelo socket de destino (por exemplo, 192.168.1.5:1099 <-> 192.168.1.7:80) — identifica univocamente uma conversa individual na rede, permitindo que o mesmo cliente abra dezenas de conexões simultâneas ao mesmo servidor web sem conflito.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Grupos de Números de Porta segundo a IANA',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A IANA (Internet Assigned Numbers Authority) é a organização responsável por padronizar e administrar a alocação global dos números de porta, dividindo o espaço de 0 a 65.535 em três faixas oficiais:',
    },
    {
      tipo: 'tabela',
      legenda: 'Classificação oficial das faixas de portas definida pela IANA',
      cabecalhos: ['Grupo de Portas', 'Intervalo Numérico', 'Quantidade', 'Finalidade e Alocação'],
      linhas: [
        ['Bem Conhecidas (Well-Known)', '0 a 1023', '1.024 portas', 'Reservadas para serviços e aplicações de rede padrão (HTTP, SSH, DNS, SMTP, FTP)'],
        ['Registradas (Registered)', '1024 a 49151', '48.128 portas', 'Atribuídas pela IANA mediante solicitação de empresas para aplicações específicas (ex.: RADIUS 1812)'],
        ['Dinâmicas / Privadas (Efêmeras)', '49152 a 65535', '16.384 portas', 'Atribuídas dinamicamente pelo SO do cliente como portas de origem durante sessões temporárias'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Portas Bem Conhecidas (CCNA e Concursos)',
    },
    {
      tipo: 'tabela',
      legenda: 'Portas padrão essenciais para prova CCNA ITN e Cesgranrio',
      cabecalhos: ['Porta', 'Protocolo L4', 'Aplicação / Serviço', 'Função Principal'],
      linhas: [
        ['20', 'TCP', 'FTP (Dados)', 'Transferência de dados de arquivos'],
        ['21', 'TCP', 'FTP (Controle)', 'Comandos e controle da sessão FTP'],
        ['22', 'TCP', 'SSH', 'Acesso remoto seguro e criptografado'],
        ['23', 'TCP', 'Telnet', 'Acesso remoto em texto claro (inseguro)'],
        ['25', 'TCP', 'SMTP', 'Envio de mensagens de e-mail entre servidores'],
        ['53', 'UDP / TCP', 'DNS', 'Resolução de nomes (UDP em consultas comuns; TCP em transferências de zona/respostas grandes)'],
        ['67 / 68', 'UDP', 'DHCP', 'Atribuição dinâmica de IP (67 servidor / 68 cliente)'],
        ['69', 'UDP', 'TFTP', 'Transferência trivial de arquivos sem autenticação'],
        ['80', 'TCP', 'HTTP', 'Transferência de páginas web em texto claro'],
        ['110', 'TCP', 'POP3', 'Recebimento de e-mails (download do servidor)'],
        ['143', 'TCP', 'IMAP', 'Acesso e sincronização de e-mails no servidor'],
        ['161', 'UDP', 'SNMP', 'Monitoramento e gerenciamento de dispositivos de rede'],
        ['443', 'TCP', 'HTTPS', 'Navegação web segura (HTTP sobre TLS/SSL)'],
        ['1812', 'UDP', 'RADIUS (Registrada)', 'Autenticação AAA em servidores Cisco/corporativos'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Auditoria de Conexões com o Comando netstat',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para inspecionar conexões TCP/UDP ativas e identificar portas abertas ou suspeitas em um host Windows ou Linux, os administradores utilizam o utilitário de linha de comando netstat. Por padrão, o netstat tenta resolver endereços IP em nomes DNS e números de porta em nomes de serviço. Quando se deseja exibir diretamente os endereços IP numéricos e os números exatos das portas — acelerando o diagnóstico e evitando ambiguidades — utiliza-se a opção -n.',
    },
    {
      tipo: 'codigo',
      titulo: 'Saída Típica do Comando netstat -n em uma Estação Corporativa',
      linguagem: 'text',
      codigo:
        'C:\\> netstat -n\n\n' +
        'Conexões ativas\n\n' +
        '  Proto  Endereço local         Endereço externo       Estado\n' +
        '  TCP    192.168.1.5:49215      192.168.1.7:80         ESTABLISHED\n' +
        '  TCP    192.168.1.5:49218      192.168.1.7:443        ESTABLISHED\n' +
        '  TCP    192.168.1.5:49220      10.10.20.15:22         ESTABLISHED\n' +
        '  TCP    192.168.1.5:49190      192.168.1.7:80         TIME_WAIT',
      observacao:
        'Outras opções úteis no dia a dia: netstat -a (lista também portas em estado LISTENING) e netstat -ano (no Windows, inclui o PID do processo proprietário).',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Ao investigar uma estação suspeita de comprometimento por malware, executar netstat -ano (Windows) ou ss -tunap / netstat -tunap (Linux) permite localizar imediatamente sessões ESTABLISHED para IPs externos desconhecidos e cruzar o PID com o executável ativo no sistema operacional.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Duas cobranças clássicas da Cesgranrio: (1) limites exatos das faixas IANA — lembre que 1023 é a última Well-Known, 1024 inicia as Registradas, 49151 termina as Registradas e 49152 inicia as Efêmeras até 65535; (2) protocolos que usam ambos TCP e UDP, especialmente o DNS (porta 53: UDP para consultas rápidas padrão e TCP para transferências de zona ou respostas grandes).',
    },
  ],
  practiceQuestions: questoes14_3,
};
