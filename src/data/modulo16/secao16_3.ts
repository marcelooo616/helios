import type { LessonSection } from '../../types/course';
import { questoes16_3 } from './questoes/q16_3';

export const secao16_3: LessonSection = {
  id: 'mod16-sec3',
  numero: '16.3',
  titulo: 'Mitigação de Ataques, Defesa em Profundidade e AAA',
  tempoLeituraMin: 7,
  palavrasChave: [
    'defesa em profundidade',
    'mitigacao',
    'vpn',
    'ips',
    'backup',
    'patches de seguranca',
    'aaa',
    'radius',
    'tacacs+',
  ],
  resumoCurto:
    'Estratégia de defesa em profundidade (em camadas), dispositivos de segurança de rede, políticas de backup e gestão de patches, e arquitetura AAA (Autenticação, Autorização e Contabilidade).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Para mitigar ataques de forma eficaz, nenhuma organização deve depender de um único mecanismo isolado de proteção. Primeiro, é necessário proteger os próprios ativos — roteadores, switches, servidores e hosts — e, em seguida, articular múltiplos controles complementares por meio da abordagem de Defesa em Profundidade (Defense-in-Depth), também conhecida como segurança em camadas.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Defesa em Profundidade e Dispositivos de Segurança',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Na defesa em profundidade, diversos dispositivos e serviços operam em conjunto contra ameaças TCP/IP. Caso uma camada seja contornada por um invasor, as camadas subsequentes contêm, detectam ou bloqueiam o avanço do ataque:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'VPN (Virtual Private Network)',
          texto:
            'Cria túneis criptografados sobre redes públicas (como a internet), garantindo confidencialidade e integridade no acesso remoto e na interligação entre filiais.',
        },
        {
          rotulo: 'Firewall (ex.: Cisco ASA)',
          texto:
            'Controla e filtra o tráfego entre zonas de segurança distintas, bloqueando conexões não autorizadas na borda e em segmentos internos.',
        },
        {
          rotulo: 'IPS (Intrusion Prevention System)',
          texto:
            'Inspeciona o tráfego em tempo real em linha (inline) para detectar assinaturas ou anomalias maliciosas e bloquear ataques proativamente antes que atinjam os alvos.',
        },
        {
          rotulo: 'Servidor AAA',
          texto:
            'Centraliza a validação de identidade, a concessão granular de privilégios e o registro de auditoria para acessos administrativos e de usuários à rede.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Política de Backup e Gestão de Patches',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Cópias de segurança (backups) de dados, imagens do sistema operacional (como o Cisco IOS) e arquivos de configuração constituem a última linha de defesa contra falhas de hardware, exclusões acidentais e ataques destrutivos. Uma política robusta de backup exige quatro pilares operacionais:',
    },
    {
      tipo: 'tabela',
      legenda: 'Pilares obrigatórios de uma política corporativa de backup',
      cabecalhos: ['Pilar', 'Diretriz Operacional'],
      linhas: [
        [
          'Frequência',
          'Realizar backups regularmente conforme a política de segurança: backups completos mensais ou semanais combinados com backups parciais frequentes dos arquivos alterados',
        ],
        [
          'Armazenamento',
          'Manter cópias em locais externos aprovados (off-site) em esquema de rotação diária, semanal ou mensal, protegendo as mídias contra sinistros na instalação principal',
        ],
        [
          'Segurança',
          'Proteger as mídias e arquivos de backup com senhas fortes e criptografia, exigindo credenciais válidas para autorizar qualquer restauração',
        ],
        [
          'Validação',
          'Testar e validar periodicamente os backups e os procedimentos de restauração para assegurar a integridade real dos dados antes que ocorra um desastre',
        ],
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em paralelo aos backups, a gestão contínua de atualizações e patches é o meio mais eficaz para reduzir a exposição a worms e falhas críticas exploradas em ataques de rede. Soluções centralizadas de gerenciamento de patches permitem baixar e aplicar automaticamente correções críticas do fabricante em sistemas operacionais, firmwares e aplicações.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Arquitetura AAA: Autenticação, Autorização e Contabilidade',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A estrutura AAA (Authentication, Authorization and Accounting) controla de forma centralizada o acesso aos dispositivos e recursos de rede. Uma analogia clássica do CCNA compara o AAA ao funcionamento de um cartão de crédito:',
    },
    {
      tipo: 'tabela',
      legenda: 'Os três pilares do framework AAA e a analogia do cartão de crédito',
      cabecalhos: ['Pilar AAA', 'Função na Rede', 'Analogia do Cartão de Crédito'],
      linhas: [
        [
          'Autenticação (Authentication)',
          'Verifica quem tem permissão para acessar a rede, validando credenciais como usuário, senha ou certificado',
          'Identifica quem é o titular autorizado a utilizar o cartão',
        ],
        [
          'Autorização (Authorization)',
          'Define quais ações, comandos ou níveis de privilégio o usuário pode executar após autenticado',
          'Estabelece o limite de crédito e o que o titular pode gastar',
        ],
        [
          'Contabilidade (Accounting)',
          'Registra as atividades realizadas na sessão: tempo conectado, banda consumida, arquivos alterados, comandos e portas utilizadas',
          'Controla na fatura quanto foi gasto, onde e quando cada compra ocorreu',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em infraestruturas Cisco corporativas, o servidor AAA centralizado normalmente utiliza os protocolos TACACS+ (TCP porta 49, que criptografa todo o corpo do pacote e separa claramente autenticação, autorização e contabilidade — preferido para administração de dispositivos) ou RADIUS (UDP, combinando autenticação e autorização e criptografando apenas a senha — muito usado para acesso de usuários finais e redes Wi-Fi/VPN).',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Cesgranrio explora recorrentemente a troca entre os três "As" do AAA. Lembre-se: Autenticação = "quem é você?"; Autorização = "o que você pode fazer?"; Contabilidade (Accounting) = "o que você fez, por quanto tempo e quais recursos consumiu?" (auditoria e logs). Outro ponto cobrado: a medida mais eficaz contra propagação de worms é a aplicação ágil de patches de segurança do fabricante.',
    },
  ],
  practiceQuestions: questoes16_3,
};
