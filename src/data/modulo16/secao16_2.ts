import type { LessonSection } from '../../types/course';
import { questoes16_2 } from './questoes/q16_2';

export const secao16_2: LessonSection = {
  id: 'mod16-sec2',
  numero: '16.2',
  titulo: 'Malware e Tipos de Ataques à Rede',
  tempoLeituraMin: 8,
  palavrasChave: [
    'malware',
    'virus',
    'worm',
    'cavalo de troia',
    'reconhecimento',
    'ataque de acesso',
    'man in the middle',
    'dos',
    'ddos',
  ],
  resumoCurto:
    'Diferenças entre vírus, worms e cavalos de Troia, e anatomia das três grandes categorias de ataques à rede: reconhecimento, acesso e negação de serviço (DoS/DDoS).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Malware é a contração de malicious software (software malicioso), designando qualquer código projetado especificamente para danificar, interromper, roubar dados ou executar ações ilegítimas em hosts e equipamentos de rede. Compreender o mecanismo de propagação de cada família de malware é fundamental para dimensionar controles preventivos.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Tipos de Malware: Vírus, Worms e Cavalos de Troia',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo técnico entre vírus, worms e cavalos de Troia',
      cabecalhos: ['Tipo de Malware', 'Mecanismo de Propagação', 'Dependência de Ação Humana / Hospedeiro'],
      linhas: [
        [
          'Vírus',
          'Insere uma cópia de si mesmo em outro programa ou arquivo executável, infectando sistemas à medida que o arquivo hospedeiro é compartilhado e executado',
          'Exige programa hospedeiro e ação do usuário (execução do arquivo infectado) para se disseminar',
        ],
        [
          'Worm (Verme)',
          'Software independente que explora vulnerabilidades de rede ou sistema operacional para se autorreplicar com cópias funcionais de si mesmo entre hosts',
          'Não precisa de programa hospedeiro nem de intervenção humana para se propagar pela rede',
        ],
        [
          'Cavalo de Troia (Trojan)',
          'Disfarça-se de software legítimo ou útil para enganar a vítima, executando funções ocultas prejudiciais ao ser aberto',
          'Depende de interação do usuário (clique em anexo de e-mail, download ou execução de arquivo); não se autorreplica de forma autônoma pela rede',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Três Categorias de Ataques à Rede',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Além de códigos maliciosos em hosts, as redes corporativas estão sujeitas a ataques direcionados à infraestrutura e aos protocolos de comunicação, classificados em três grandes categorias: reconhecimento, acesso e negação de serviço.',
    },
    {
      tipo: 'subtitulo',
      nivel: 3,
      texto: '1. Ataques de Reconhecimento (Reconnaissance)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Consistem na descoberta e no mapeamento não autorizado de sistemas, serviços, endereços IP ativos, fabricantes de equipamentos e vulnerabilidades. O atacante utiliza informações públicas e varreduras ativas para planejar invasões posteriores.',
    },
    {
      tipo: 'codigo',
      titulo: 'Sequência típica de reconhecimento de rede (ferramentas padrão)',
      linguagem: 'bash',
      codigo: `# 1. Consulta pública de domínio e blocos IP atribuídos à organização
whois empresa-exemplo.com.br
nslookup empresa-exemplo.com.br

# 2. Varredura de ping (ping sweep) para identificar hosts ativos no escopo IP
ping 203.0.113.10

# 3. Mapeamento de portas TCP/UDP abertas e serviços em execução (port scan)
# Identifica versões de servidores web, FTP, SSH ou ativos de rede`,
      observacao:
        'Consultas whois e nslookup são legítimas para administração, mas usadas por agentes de ameaça na fase inicial de levantamento do escopo IP da organização.',
    },
    {
      tipo: 'subtitulo',
      nivel: 3,
      texto: '2. Ataques de Acesso (Access Attacks)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Exploram vulnerabilidades em serviços de autenticação (como FTP, servidores web e acesso remoto) para obter acesso não autorizado a dados, sistemas ou privilégios administrativos. Dividem-se em quatro subtipos clássicos:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Ataques de senha',
          texto:
            'Tentativas de descobrir credenciais válidas por força bruta, ataques de dicionário, cavalos de Troia ou captura de tráfego com analisadores de pacotes (sniffers), como o Wireshark em protocolos sem criptografia.',
        },
        {
          rotulo: 'Exploração de confiança (Trust Exploitation)',
          texto:
            'O atacante compromete um host confiável e abusa dos privilégios ou relações de confiança que esse host possui para acessar sistemas internos protegidos.',
        },
        {
          rotulo: 'Redirecionamento de porta (Port Redirection)',
          texto:
            'Um sistema já comprometido é usado como pivô para alcançar outros alvos atrás de um firewall. Por exemplo, o invasor usa SSH (porta 22) até o Host A comprometido e redireciona o tráfego para acessar o Host B interno via Telnet (porta 23).',
        },
        {
          rotulo: 'Homem no Meio (Man-in-the-Middle — MitM)',
          texto:
            'O agente de ameaça posiciona-se logicamente entre duas entidades legítimas, interceptando, lendo ou modificando os pacotes trocados sem que as pontas percebam.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 3,
      texto: '3. Ataques de Negação de Serviço (DoS e DDoS)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Ataques de Negação de Serviço (Denial of Service — DoS) visam desativar, corromper ou exaurir recursos de rede, servidores ou aplicações (como CPU, memória ou largura de banda), impedindo que usuários autorizados utilizem o serviço. Quando coordenados simultaneamente a partir de dezenas ou milhares de hosts comprometidos (botnets/zumbis), configuram Negação de Serviço Distribuída (DDoS).',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Ataques DoS figuram entre os mais difíceis de eliminar completamente e podem ser conduzidos mesmo por atacantes pouco qualificados usando ferramentas prontas. Uma medida preventiva fundamental consiste em manter sistemas operacionais e aplicações atualizados com os patches de segurança mais recentes, fechando brechas exploradas para travamento de pilhas TCP/IP ou exaustão de recursos.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A banca Cesgranrio costuma cobrar a distinção exata entre os quatro subtipos de ataques de acesso e entre vírus e worms. Memorize: Worm = independente e autorreplicável sem ação humana; Redirecionamento de porta = uso de host comprometido como pivô (ex.: entrada via SSH 22 para atingir outro host via Telnet 23); MitM = interceptação e eventual modificação entre duas entidades legítimas.',
    },
  ],
  practiceQuestions: questoes16_2,
};
