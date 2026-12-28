import type { CesgranrioQuestion } from '../../../types/course';

export const simulado1P3: CesgranrioQuestion[] = [
  {
    id: 'm1-final-q11',
    topicTag: 'Soluções de Segurança por Camada',
    sectionId: 'mod1-sec8',
    difficulty: 'Difícil',
    statement: 'Com base no conceito de Defesa em Profundidade, uma arquitetura de segurança corporativa combina controles em múltiplas camadas. Um engenheiro de redes elaborou a especificação de quatro controles distintos para proteger o ambiente:\n\nControle I — Inspecionar o tráfego de rede e bloquear ativamente pacotes maliciosos em tempo real.\nControle II — Estabelecer túneis criptografados pela Internet para acesso remoto seguro e interligação de filiais.\nControle III — Aplicar regras em roteadores para permitir ou negar tráfego por IP, protocolo ou porta.\nControle IV — Proteger estações de trabalho e notebooks diretamente contra códigos maliciosos e comportamentos anômalos locais.\n\nOs controles I, II, III e IV correspondem, respectivamente, a',
    options: [
      {
        letter: 'A',
        text: 'IPS, VPN, ACL e EDR/Antivírus.',
      },
      {
        letter: 'B',
        text: 'VPN, IPS, EDR/Antivírus e ACL.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Embaralha as siglas: VPN cria túneis criptografados (II) e IPS bloqueia pacotes maliciosos em tempo real (I).',
      },
      {
        letter: 'C',
        text: 'ACL, VPN, IPS e Firewall dedicado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Troca ACL com IPS e substitui a proteção de endpoint (EDR/Antivírus) por Firewall dedicado.',
      },
      {
        letter: 'D',
        text: 'IPS, ACL, VPN e Firewall de perímetro.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte ACL e VPN e substitui a proteção de endpoint (IV) por Firewall de perímetro.',
      },
      {
        letter: 'E',
        text: 'EDR/Antivírus, VPN, ACL e IPS.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Troca o controle ativo de rede IPS (I) com a proteção local de endpoint EDR/Antivírus (IV).',
      },
    ],
    correctLetter: 'A',
    justification: 'I = IPS (bloqueio ativo em tempo real); II = VPN (túneis criptografados); III = ACL (regras por IP, protocolo ou porta); IV = EDR/Antivírus (proteção nos endpoints).',
  },
  {
    id: 'm1-final-q12',
    topicTag: 'Tendências de Rede (BYOD e IoT)',
    sectionId: 'mod1-sec7',
    difficulty: 'Média',
    statement: 'Uma organização adotou simultaneamente a política de Bring Your Own Device (BYOD), permitindo que colaboradores utilizem smartphones e notebooks pessoais no ambiente de trabalho, e instalou dezenas de sensores inteligentes e câmeras IP (IoT) em suas instalações.\n\nPara mitigar os riscos de segurança introduzidos por essas duas tendências sem inviabilizar a operação, a prática recomendada de infraestrutura consiste em',
    options: [
      {
        letter: 'A',
        text: 'conectar os dispositivos pessoais e sensores IoT diretamente na mesma rede dos servidores críticos para simplificar o roteamento.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Misturar dispositivos pessoais e IoT na mesma rede dos servidores críticos expõe diretamente os ativos mais sensíveis.',
      },
      {
        letter: 'B',
        text: 'substituir todos os switches corporativos por adaptadores Powerline, eliminando a necessidade de controle de acesso.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Powerline é apenas um meio de extensão via rede elétrica e não substitui switches corporativos nem controle de acesso.',
      },
      {
        letter: 'C',
        text: 'desativar os firewalls de perímetro e as ACLs internas, delegando a segurança exclusivamente aos antivírus instalados nos aparelhos pessoais.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Desativar firewalls e ACLs viola o princípio de Defesa em Profundidade.',
      },
      {
        letter: 'D',
        text: 'restringir o acesso dos dispositivos IoT e BYOD à arquitetura Ponto a Ponto, removendo a autenticação centralizada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Migrar para P2P sem autenticação centralizada reduz drasticamente o controle e a segurança.',
      },
      {
        letter: 'E',
        text: 'aplicar segmentação rigorosa por meio de VLANs separadas e redes isoladas, combinada com políticas de controle de acesso.',
      },
    ],
    correctLetter: 'E',
    justification: 'Tanto BYOD quanto IoT ampliam a superfície de ataque; a prática recomendada é aplicar segmentação rígida (VLANs separadas e redes isoladas) combinada com políticas de controle de acesso.',
  },
  {
    id: 'm1-final-q13',
    topicTag: 'Ameaças Externas vs Internas',
    sectionId: 'mod1-sec8',
    difficulty: 'Média',
    statement: 'Na análise de vetores de ameaça em redes corporativas, é fundamental distinguir ameaças externas de ameaças internas, uma vez que estas últimas costumam gerar alto impacto por partirem de agentes que já se encontram dentro do perímetro da organização.\n\nSão exemplos característicos de ameaças externas à segurança de rede, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Ataques de dia zero (zero-day), que exploram vulnerabilidades ainda sem correção disponível.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Ataques zero-day são classificados como ameaças externas; o enunciado solicita a exceção.',
      },
      {
        letter: 'B',
        text: 'Ataques de negação de serviço (DoS/DDoS), direcionados ao comprometimento da disponibilidade dos sistemas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Ataques DoS/DDoS são ameaças externas voltadas à disponibilidade.',
      },
      {
        letter: 'C',
        text: 'Disseminação de códigos maliciosos como vírus, worms e spywares oriundos de fontes externas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Vírus, worms e spywares externos compõem o vetor externo.',
      },
      {
        letter: 'D',
        text: 'Perda ou extravio de dispositivos corporativos e erros operacionais acidentais cometidos por funcionários autorizados.',
      },
      {
        letter: 'E',
        text: 'Interceptação e roubo de dados em trânsito realizados por invasores posicionados fora do perímetro corporativo.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Interceptação e roubo de dados por invasores fora do perímetro são ameaças externas.',
      },
    ],
    correctLetter: 'D',
    justification: 'A perda ou extravio de dispositivos e erros acidentais de funcionários autorizados são exemplos clássicos de ameaças internas, sendo portanto a única exceção ao conjunto de ameaças externas.',
  },
  {
    id: 'm1-final-q14',
    topicTag: 'Órgãos de Governança da Internet',
    sectionId: 'mod1-sec4',
    difficulty: 'Difícil',
    statement: 'Para garantir que uma rede corporativa suporte o crescimento contínuo de novos usuários, filiais e serviços sem degradação de desempenho, a arquitetura apoia-se no pilar da escalabilidade e em padrões abertos mantidos por entidades globais de governança da Internet.\n\nSobre essas entidades e sua relação com o funcionamento da Internet, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'A ICANN é a entidade responsável exclusivamente pela manutenção dos servidores privados de Intranets corporativas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A ICANN atua na governança global da Internet, não na manutenção de servidores privados de Intranets.',
      },
      {
        letter: 'B',
        text: 'A IETF desenvolve padrões técnicos e documentos RFCs, enquanto a ICANN coordena nomes de domínio e endereços IP.',
      },
      {
        letter: 'C',
        text: 'O IAB atua na venda de links dedicados Metro Ethernet e na definição de acordos de nível de serviço (SLA) regionais.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O IAB cuida da arquitetura da Internet, não comercializa links Metro Ethernet nem define SLAs comerciais.',
      },
      {
        letter: 'D',
        text: 'A IETF centraliza a propriedade jurídica da Internet global, controlando o tráfego de todos os provedores de serviço (ISPs).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A Internet não pertence a nenhuma entidade única; a IETF padroniza protocolos, não detém propriedade jurídica nem controla o tráfego dos ISPs.',
      },
      {
        letter: 'E',
        text: 'A escalabilidade das redes corporativas depende da adoção de protocolos proprietários fechados que impeçam a interoperabilidade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A escalabilidade depende justamente de padrões abertos, não de protocolos proprietários fechados.',
      },
    ],
    correctLetter: 'B',
    justification: 'A IETF desenvolve padrões técnicos e documentos RFCs, enquanto a ICANN coordena nomes de domínio e endereços IP (e o IAB cuida da arquitetura da Internet).',
  },
  {
    id: 'm1-final-q15',
    topicTag: 'Diagnóstico e SLA na Infraestrutura',
    sectionId: 'mod1-sec1',
    difficulty: 'Difícil',
    statement: 'Em uma manhã de operação, colaboradores de um departamento relataram que não conseguiam acessar o sistema ERP hospedado em nuvem nem realizar chamadas VoIP, embora conseguissem imprimir documentos na impressora de rede localizada na mesma sala. O analista de infraestrutura, responsável por garantir o cumprimento do SLA, iniciou o diagnóstico para isolar a causa raiz.\n\nConsiderando o papel da infraestrutura de redes, os componentes envolvidos e as práticas de diagnóstico, conclui-se que',
    options: [
      {
        letter: 'A',
        text: 'o problema está necessariamente na camada física do cabo par trançado que liga os computadores ao switch LAN, pois a impressão local funcionou normalmente.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Se o cabo par trançado estivesse rompido, a impressão em rede local também falharia.',
      },
      {
        letter: 'B',
        text: 'a falha deve ser investigada exclusivamente na topologia física dos racks da sala, já que o tráfego local (LAN) não sofreu interrupção.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Restringe a investigação à topologia física (racks), quando o cenário exige diagnóstico de roteamento/conectividade externa (topologia lógica).',
      },
      {
        letter: 'C',
        text: 'a conectividade básica dentro da LAN está operacional, devendo o analista isolar a falha verificando o dispositivo de Camada 3 (roteador/firewall), o link WAN ou o serviço em nuvem, com apoio da topologia lógica.',
      },
      {
        letter: 'D',
        text: 'o switch LAN de Camada 2 deixou de calcular as rotas dinâmicas para a nuvem, exigindo sua substituição imediata por um Access Point (AP).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Switch L2 não calcula rotas dinâmicas para a nuvem e um Access Point não substitui a função de roteamento.',
      },
      {
        letter: 'E',
        text: 'a ocorrência prova que redes convergentes não suportam o tráfego simultâneo de dados de nuvem e voz sobre IP, violando o pilar da confidencialidade.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Redes convergentes suportam voz e dados juntos; além disso, uma queda de acesso afeta a disponibilidade, não a confidencialidade.',
      },
    ],
    correctLetter: 'C',
    justification: 'Como a impressão na rede local funcionou, a conectividade básica da LAN (cabo, NIC, switch L2) está operacional. Como a falha afeta recursos externos (ERP em nuvem e VoIP), o diagnóstico deve verificar a borda (Camada 3 — roteador/firewall), o link WAN/provedor ou o serviço em nuvem, apoiado pela topologia lógica.',
  },
];
