import type { LessonSection } from '../../types/course';
import { questoes15_3 } from './questoes/q15_3';

export const secao15_3: LessonSection = {
  id: 'mod15-sec3',
  numero: '15.3',
  titulo: 'Protocolos Web: HTTP, HTTPS e Navegação',
  tempoLeituraMin: 7,
  palavrasChave: [
    'http',
    'https',
    'html',
    'url',
    'get',
    'post',
    'put',
    'porta 80',
    'porta 443',
    'tls',
    'ssl',
    'navegador',
  ],
  resumoCurto:
    'Funcionamento da navegação web, anatomia da URL, fluxo de acesso em quatro etapas, métodos HTTP (GET, POST e PUT) e proteção criptográfica com HTTPS.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O HTTP (Hypertext Transfer Protocol) é o protocolo padrão da camada de Aplicação para transferência de páginas e recursos na World Wide Web. Ele opera no modelo requisição-resposta sobre a porta TCP 80 e trabalha em conjunto com o HTML (Hypertext Markup Language), linguagem de marcação interpretada pelos navegadores para estruturar textos, links e mídias.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Anatomia de uma URL em Três Partes',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Ao digitar um endereço web (URL — Uniform Resource Locator) como http://www.cisco.com/index.html na barra do navegador, o cliente divide o endereço em três componentes fundamentais antes de iniciar a comunicação na rede:',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Protocolo (esquema)',
          texto:
            'Indicado por http:// — informa ao navegador qual protocolo da camada de Aplicação será utilizado para requisitar o recurso (por exemplo, HTTP ou HTTPS).',
        },
        {
          rotulo: 'Nome do servidor (domínio)',
          texto:
            'Representado por www.cisco.com — identifica o servidor web de destino que deverá ser resolvido para um endereço IP via DNS.',
        },
        {
          rotulo: 'Caminho e arquivo solicitado',
          texto:
            'Representado por /index.html — especifica qual recurso ou página específica dentro do servidor web o cliente deseja obter.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Etapas da Comunicação Web Cliente-Servidor',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Interpretação da URL',
          texto:
            'O navegador analisa o protocolo solicitado, o nome do domínio e o arquivo alvo a partir da URL informada pelo usuário.',
        },
        {
          rotulo: 'Resolução DNS e requisição GET',
          texto:
            'O cliente consulta o serviço DNS para converter o nome do servidor em endereço IP numérico. Obtido o IP, estabelece conexão TCP com o servidor web e envia uma solicitação HTTP GET pedindo o arquivo index.html.',
        },
        {
          rotulo: 'Resposta do servidor com HTML',
          texto:
            'O servidor web localiza o recurso solicitado e responde com o código de status apropriado acompanhado do código HTML da página.',
        },
        {
          rotulo: 'Renderização pelo navegador',
          texto:
            'O navegador decifra e interpreta a marcação HTML recebida e exibe visualmente a página formatada ao usuário.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Mensagens HTTP: GET, POST e PUT',
    },
    {
      tipo: 'tabela',
      legenda: 'Métodos (mensagens) HTTP fundamentais no CCNA e suas finalidades',
      cabecalhos: ['Método HTTP', 'Sentido Principal', 'Função Operacional', 'Exemplo Prático'],
      linhas: [
        [
          'GET',
          'Cliente solicita dados do servidor',
          'Requisita a leitura/obtenção de um recurso ou página HTML especificada na URL.',
          'Abrir a página inicial index.html de um portal corporativo.',
        ],
        [
          'POST',
          'Cliente envia dados ao servidor',
          'Carrega arquivos ou conjuntos de dados para processamento no servidor, geralmente no corpo da requisição.',
          'Submeter um formulário de login, cadastro ou abertura de chamado.',
        ],
        [
          'PUT',
          'Cliente carrega/substitui recurso no servidor',
          'Envia recursos ou arquivos (como imagens e documentos) para armazenamento ou substituição em um URI definido.',
          'Fazer upload de uma imagem ou atualizar um arquivo via API REST.',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo real de troca de mensagens HTTP/1.1 em texto claro',
      linguagem: 'http',
      codigo: `>>> Requisição enviada pelo navegador ao servidor (TCP porta 80):
GET /index.html HTTP/1.1
Host: www.cisco.com
User-Agent: Mozilla/5.0
Accept: text/html

<<< Resposta devolvida pelo servidor web:
HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8
Content-Length: 412

<!DOCTYPE html>
<html><head><title>Portal</title></head><body>...</body></html>`,
      observacao:
        'Em HTTP puro, cabeçalhos, dados de formulários e conteúdo HTML trafegam em texto claro, podendo ser lidos por qualquer analisador de pacotes no caminho. Em códigos de status, 200 indica sucesso, 404 recurso não encontrado e 500 erro interno do servidor.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'HTTP vs. HTTPS (Segurança no Tráfego Web)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Como o HTTP não oferece mecanismos nativos de confidencialidade, foi adotado o HTTPS (Hypertext Transfer Protocol Secure), que opera na porta TCP 443. O HTTPS encapsula as mensagens HTTP dentro de uma camada de criptografia (TLS, sucessor do SSL), garantindo confidencialidade contra interceptação, integridade dos dados em trânsito e autenticação do servidor por meio de certificados digitais.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em auditorias de segurança web e operação de balanceadores de carga, o redirecionamento automático da porta TCP 80 (HTTP) para a porta TCP 443 (HTTPS) é obrigatório para impedir envio de credenciais e tokens de sessão em texto claro. Lembre-se de que HTTPS protege o canal em trânsito, mas não substitui controles contra vulnerabilidades na própria aplicação web.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Questões da Cesgranrio costumam cobrar: (1) a distinção exata entre GET, POST e PUT; (2) o par de portas padrão HTTP = TCP 80 e HTTPS = TCP 443; e (3) a diferença entre HTTP (protocolo de transferência) e HTML (linguagem de marcação renderizada pelo navegador).',
    },
  ],
  practiceQuestions: questoes15_3,
};
