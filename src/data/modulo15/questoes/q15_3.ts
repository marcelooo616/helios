import type { CesgranrioQuestion } from '../../../types/course';

export const questoes15_3: CesgranrioQuestion[] = [
  {
    id: 'q15_3_1',
    topicTag: 'Protocolos Web: HTTP, HTTPS e Navegação',
    sectionId: 'mod15-sec3',
    difficulty: 'Fácil',
    statement:
      'Ao digitar o endereço http://www.cisco.com/index.html no navegador de uma estação corporativa, o cliente realiza uma decomposição lógica da URL em três partes.\n\nA sequência correta que identifica protocolo, nome do servidor e arquivo solicitado é:',
    options: [
      {
        letter: 'A',
        text: 'www.cisco.com, index.html e http, seguindo ordem da direita à esquerda.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte completamente a ordem dos componentes e confunde o protocolo com o nome do arquivo.',
      },
      {
        letter: 'B',
        text: 'http, index.html e www.cisco.com, tratando o arquivo antes do domínio.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Troca o nome do servidor de destino (/index.html) pela localização do arquivo solicitado.',
      },
      {
        letter: 'C',
        text: 'http, www.cisco.com e index.html, nessa exata ordem de interpretação.',
      },
      {
        letter: 'D',
        text: 'html, www.cisco.com e http, confundindo linguagem de marcação e esquema.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'O servidor está correto, mas HTML é uma linguagem de marcação, não o protocolo da URL.',
      },
      {
        letter: 'E',
        text: 'https, www.cisco.com e index.html, pois todo navegador força TLS nativo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A URL fornecida explicitamente especifica o esquema http, não https.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A URL http://www.cisco.com/index.html divide-se em: protocolo (http), nome do servidor/domínio (www.cisco.com) e arquivo/recurso específico solicitado (index.html).',
  },
  {
    id: 'q15_3_2',
    topicTag: 'Protocolos Web: HTTP, HTTPS e Navegação',
    sectionId: 'mod15-sec3',
    difficulty: 'Média',
    statement:
      'Durante o desenvolvimento de um portal interno de chamados, um analista precisa escolher os métodos HTTP adequados para leitura de páginas, envio de formulários e carga de arquivos.\n\nA correspondência correta entre as mensagens HTTP e suas finalidades é:',
    options: [
      {
        letter: 'A',
        text: 'GET carrega formulários, POST baixa HTML e PUT resolve nomes de domínio.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte GET e POST e atribui indevidamente resolução de nomes DNS ao método PUT.',
      },
      {
        letter: 'B',
        text: 'GET cifra cabeçalhos, POST substitui o TLS e PUT fecha conexões ociosas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Métodos HTTP não fornecem criptografia de canal; essa função pertence ao TLS/HTTPS.',
      },
      {
        letter: 'C',
        text: 'GET envia anexos, POST exclui servidores e PUT consulta tabelas de roteamento.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Descreve ações inexistentes ou contrárias à semântica real dos métodos GET, POST e PUT.',
      },
      {
        letter: 'D',
        text: 'GET exige porta 443, POST usa UDP 80 e PUT opera exclusivamente em ICMP.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Todos esses métodos operam sobre HTTP em TCP 80 ou HTTPS em TCP 443, nunca sobre UDP 80 ou ICMP.',
      },
      {
        letter: 'E',
        text: 'GET solicita dados, POST envia dados de formulário e PUT carrega recursos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'No HTTP, GET é usado pelo cliente para solicitar recursos/páginas do servidor, POST envia dados ao servidor (como formulários preenchidos) e PUT carrega imagens ou arquivos para armazenamento/substituição no servidor.',
  },
  {
    id: 'q15_3_3',
    topicTag: 'Protocolos Web: HTTP, HTTPS e Navegação',
    sectionId: 'mod15-sec3',
    difficulty: 'Difícil',
    statement:
      'Um firewall de borda de uma unidade industrial possui a seguinte regra de saída aplicada à VLAN de estações administrativas:\n\n1. permit tcp any any eq 80\n2. deny tcp any any eq 443\n3. permit udp any any eq 53\n\nConsiderando um usuário tentando acessar um portal bancário que exige HTTPS, ocorrerá:',
    options: [
      {
        letter: 'A',
        text: 'Acesso normal e cifrado, pois o navegador migra a sessão TLS para a porta 80.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'A porta 80 é padrão para HTTP em texto claro; navegadores não migram automaticamente conexões HTTPS para TCP 80.',
      },
      {
        letter: 'B',
        text: 'Falha na conexão segura, pois a porta TCP 443 usada pelo HTTPS está bloqueada.',
      },
      {
        letter: 'C',
        text: 'Falha na resolução DNS antes mesmo da tentativa TCP, por bloqueio da porta 53.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A regra 3 libera explicitamente UDP 53, portanto a resolução DNS funciona normalmente.',
      },
      {
        letter: 'D',
        text: 'Conexão estabelecida via HTTP seguro sobre UDP 443, contornando a ACL TCP.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'No escopo padrão CCNA/HTTP clássico analisado na regra, o HTTPS utiliza TCP 443, não UDP 443.',
      },
      {
        letter: 'E',
        text: 'Exibição do código HTML puro na tela, pois a porta 80 bloqueia o navegador.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'A regra 1 permite TCP 80 e não altera a renderização HTML; o bloqueio real afeta o tráfego HTTPS na porta 443.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A resolução de nomes ocorre via UDP 53 (liberada pela regra 3), mas o acesso seguro ao portal bancário via HTTPS depende da porta TCP 443, que está explicitamente bloqueada pela regra 2.',
  },
];
