import type { LessonSection } from '../../types/course';
import { questoes15_5 } from './questoes/q15_5';

export const secao15_5: LessonSection = {
  id: 'mod15-sec5',
  numero: '15.5',
  titulo: 'Serviço de Nomes de Domínio (DNS) e Diagnóstico',
  tempoLeituraMin: 8,
  palavrasChave: [
    'dns',
    'porta 53',
    'udp',
    'tcp',
    'registro a',
    'registro aaaa',
    'registro ns',
    'registro mx',
    'hierarquia dns',
    'tld',
    'nslookup',
    'cache dns',
  ],
  resumoCurto:
    'Resolução de nomes em endereços IP via DNS, formato único de mensagem, tipos de registro (A, AAAA, NS, MX), hierarquia de servidores e diagnóstico com nslookup.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Como é inviável para usuários memorizar endereços IPv4 ou IPv6 numéricos de cada site ou servidor, o DNS (Domain Name System) atua como o serviço de resolução de nomes da camada de Aplicação, convertendo nomes legíveis por humanos (como www.cisco.com) em endereços IP compreendidos pela pilha de rede. O DNS utiliza a porta 53 em UDP para consultas e respostas rápidas, e também em TCP para transferências de zona ou respostas maiores que 512 bytes.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Fluxo de Resolução, Cache e Formato de Mensagem',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando um cliente realiza uma consulta DNS, o servidor contactado verifica primeiro seus próprios registros locais. Se não possuir a resposta, encaminha a consulta a outros servidores DNS na hierarquia. Assim que obtém a correspondência, responde ao solicitante e armazena temporariamente a informação em cache local para acelerar requisições futuras.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O DNS utiliza um formato único de mensagem tanto para consultas quanto para respostas, organizado em quatro seções principais: Pergunta (Question — o nome e o tipo de registro consultado), Resposta (Answer — os registros de recurso que atendem à consulta), Autoridade (Authority — ponteiros para servidores autoritativos do domínio) e Informações Adicionais (Additional — dados auxiliares, como o IP de um servidor listado na seção de autoridade).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Registros de Recurso DNS',
    },
    {
      tipo: 'tabela',
      legenda: 'Registros DNS cobrados no CCNA e em provas de infraestrutura',
      cabecalhos: ['Tipo de Registro', 'Nome / Significado', 'Conteúdo Mapeado', 'Exemplo de Uso'],
      linhas: [
        ['A', 'Address (IPv4)', 'Endereço IPv4 (32 bits) do dispositivo final', 'www.cisco.com → 198.133.219.25'],
        ['AAAA', 'Quad-A (IPv6)', 'Endereço IPv6 (128 bits) do dispositivo final', 'www.cisco.com → 2001:420:1101:1::185'],
        ['NS', 'Name Server', 'Servidor de nomes autoritativo da zona/domínio', 'cisco.com → ns1.cisco.com'],
        ['MX', 'Mail Exchanger', 'Servidor responsável por receber e-mails do domínio', 'empresa.com.br → mail.empresa.com.br'],
        ['CNAME', 'Canonical Name', 'Apelido (alias) que aponta para outro nome de domínio', 'portal.empresa.com.br → www.empresa.com.br'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Hierarquia de Servidores DNS (Leitura da Direita para a Esquerda)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O DNS organiza seu banco de dados distribuído de forma hierárquica em árvore. Na resolução de um nome totalmente qualificado (FQDN), como www.cisco.com. (note o ponto final implícito), a leitura lógica parte do nível mais alto à direita para o mais específico à esquerda:',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Domínio Raiz ( . )',
          texto:
            'Representado pelo ponto final. Os servidores raiz não guardam os registros de cada site, mas apontam para os servidores dos domínios de nível superior (TLDs).',
        },
        {
          rotulo: 'Domínio de Nível Superior — TLD (.com, .net, .edu, .au, .co, .br)',
          texto:
            'Contém registros que apontam para os servidores autoritativos dos domínios registrados sob aquela extensão (por exemplo, o servidor .com aponta para cisco.com).',
        },
        {
          rotulo: 'Domínio de Segundo Nível (cisco.com)',
          texto:
            'Mantido pela organização ou provedor responsável pela zona; contém os registros de hosts internos, servidores de e-mail (MX) e subdomínios, como www.cisco.com.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Diagnóstico e Troubleshooting com nslookup',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O utilitário de linha de comando nslookup (disponível no Windows e Linux) permite testar manualmente a resolução DNS. Ao executá-lo, ele exibe inicialmente o servidor DNS padrão configurado no host e abre um prompt interativo para consultas diretas por domínio ou por tipo específico de registro.',
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo real de consultas DNS com nslookup',
      linguagem: 'bash',
      codigo: `# Consulta direta ao domínio cisco.netacad.net
C:\\> nslookup cisco.netacad.net
Server:  dns.empresa.local
Address: 10.10.1.10

Non-authoritative answer:
Name:    cisco.netacad.net
Address: 72.163.4.161

# Modo interativo para consultar servidores de e-mail (registro MX)
C:\\> nslookup
> set type=mx
> cisco.com
Non-authoritative answer:
cisco.com  MX preference = 10, mail exchanger = alln-mx-01.cisco.com`,
      observacao:
        'A expressão "Non-authoritative answer" indica que o servidor DNS consultado respondeu utilizando dados obtidos de cache (em vez de ser o servidor autoritativo primário daquela zona).',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em incidentes nos quais o comando ping falha para um nome (ex.: ping www.site.com), mas funciona perfeitamente para o endereço IP do servidor, a causa provável está no serviço DNS ou na configuração do servidor DNS no host. Executar nslookup isola rapidamente se o servidor responde na porta 53 e se o registro esperado está correto.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Provas da Cesgranrio adoram cobrar a combinação exata: DNS opera na porta 53 usando UDP (consultas rápidas) e TCP (transferência de zona / respostas extensas); registro A mapeia IPv4, AAAA mapeia IPv6, NS identifica servidor autoritativo de nomes e MX identifica servidor de e-mail.',
    },
  ],
  practiceQuestions: questoes15_5,
};
