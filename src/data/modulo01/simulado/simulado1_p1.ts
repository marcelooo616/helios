import type { CesgranrioQuestion } from '../../../types/course';

export const simulado1P1: CesgranrioQuestion[] = [
  {
    id: 'm1-final-q01',
    topicTag: 'Cliente-Servidor vs P2P',
    sectionId: 'mod1-sec2',
    difficulty: 'Fácil',
    statement: 'Uma empresa de médio porte em expansão está reestruturando a rede de sua nova unidade administrativa, que contará inicialmente com 80 estações de trabalho, servidores de arquivos e sistemas de correio eletrônico. A equipe de infraestrutura avaliou a adoção de uma arquitetura Ponto a Ponto (P2P) em comparação ao modelo Cliente-Servidor com gerenciamento centralizado.\n\nConsiderando os requisitos corporativos de segurança, desempenho e crescimento, a adoção da arquitetura Cliente-Servidor justifica-se porque a rede Ponto a Ponto (P2P)',
    options: [
      {
        letter: 'A',
        text: 'exige servidores dedicados de alto custo para atuar exclusivamente no controle de autenticação de usuários.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve a exigência de servidores dedicados, característica do modelo Cliente-Servidor, não da P2P.',
      },
      {
        letter: 'B',
        text: 'impede que os dispositivos finais atuem simultaneamente na requisição e no fornecimento de recursos compartilhados.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Na rede P2P, os dispositivos atuam simultaneamente como cliente e servidor; a alternativa afirma o oposto.',
      },
      {
        letter: 'C',
        text: 'carece de administração centralizada, apresenta baixa escalabilidade e oferece menor nível de segurança e desempenho.',
      },
      {
        letter: 'D',
        text: 'restringe o tráfego de dados a protocolos legados, inviabilizando o uso de serviços baseados em HTTP/HTTPS e SMB.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Não existe restrição técnica que impeça protocolos modernos em P2P; o gargalo é gestão, segurança e escala.',
      },
      {
        letter: 'E',
        text: 'depende obrigatoriamente de provedores externos de serviço (ISPs) para gerenciar permissões e políticas de auditoria.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'A gestão de permissões e auditoria corporativa (ex.: Active Directory / Entra ID) é interna, não depende de ISPs.',
      },
    ],
    correctLetter: 'C',
    justification: 'A rede Ponto a Ponto (P2P) é simples e barata, mas não possui administração centralizada, tem baixa segurança, não é escalável e apresenta desempenho inferior — o que a torna inviável para médias e grandes empresas.',
  },
  {
    id: 'm1-final-q02',
    topicTag: 'Topologia Física vs Lógica',
    sectionId: 'mod1-sec3',
    difficulty: 'Fácil',
    statement: 'Durante um incidente de indisponibilidade parcial em um centro de operações, o analista de sustentação recebeu a tarefa de realizar o troubleshooting de conectividade remota entre duas sub-redes corporativas, verificando endereços IP, máscaras, atribuições de VLANs e o estado das interfaces Gi0/0 e Fa0/1 nos equipamentos de borda.\n\nPara conduzir essa análise de forma adequada, o profissional deve consultar prioritariamente o diagrama de',
    options: [
      {
        letter: 'A',
        text: 'topologia lógica, pois esse documento registra o esquema de endereçamento, as interfaces e o fluxo lógico dos dados.',
      },
      {
        letter: 'B',
        text: 'topologia física, pois esse documento detalha as sub-redes configuradas e as rotas ativas entre as interfaces de rede.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Atribui à topologia física informações que pertencem à topologia lógica.',
      },
      {
        letter: 'C',
        text: 'topologia lógica, pois esse documento mapeia a disposição dos racks, salas técnicas e o trajeto do cabeamento estruturado.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o nome (topologia lógica), mas descreve o conteúdo da topologia física (racks, salas e cabeamento).',
      },
      {
        letter: 'D',
        text: 'topologia física, pois esse documento concentra o mapeamento de portas lógicas, VLANs e políticas de firewall aplicadas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Coloca portas lógicas, VLANs e regras de firewall dentro da topologia física.',
      },
      {
        letter: 'E',
        text: 'topologia híbrida de enlace, pois esse documento substitui a documentação de endereçamento IP em ambientes corporativos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Inventa um conceito ("topologia híbrida de enlace") para sugerir a substituição da documentação de IP.',
      },
    ],
    correctLetter: 'A',
    justification: 'A topologia lógica documenta endereçamento IP, máscaras, sub-redes, VLANs, interfaces (Gi0/0, Fa0/1) e o fluxo lógico dos dados, sendo essencial para troubleshooting de conectividade remota.',
  },
  {
    id: 'm1-final-q03',
    topicTag: 'Meios Físicos de Transmissão',
    sectionId: 'mod1-sec2',
    difficulty: 'Fácil',
    statement: 'Uma planta industrial petroquímica precisa interligar dois prédios operacionais distantes 600 metros entre si. O trajeto do cabeamento passa próximo a motores elétricos de alta potência e subestações de energia, caracterizando um ambiente com elevada interferência eletromagnética (EMI), além de exigir altas taxas de transmissão para tráfego de vídeo e telemetria.\n\nO meio físico de transmissão mais indicado para atender integralmente a esses requisitos é o',
    options: [
      {
        letter: 'A',
        text: 'cabo de par trançado de cobre, por transmitir sinais por pulsos de luz e suportar longas distâncias sem atenuação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Atribui pulsos de luz e longas distâncias ao cabo de par trançado de cobre (que usa pulsos elétricos e tem limite típico de 100 m).',
      },
      {
        letter: 'B',
        text: 'enlace sem fio (Wi-Fi), por ser imune a interferências eletromagnéticas e não sofrer atenuação por obstáculos físicos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O Wi-Fi é justamente sujeito a interferências eletromagnéticas e atenuação por obstáculos físicos.',
      },
      {
        letter: 'C',
        text: 'cabo metálico blindado, por operar acima de 500 metros por segmento sem perda de sinal elétrico ou sensibilidade a EMI.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Cabos metálicos sofrem atenuação severa bem antes de 500 m (limite típico de 100 m no par trançado) e continuam suscetíveis a EMI em ambientes industriais pesados.',
      },
      {
        letter: 'D',
        text: 'enlace de fibra óptica, por transmitir dados por pulsos elétricos de alta frequência imunes a ruídos industriais.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o meio (fibra óptica), mas erra o tipo de sinal ao afirmar que usa pulsos elétricos em vez de pulsos de luz.',
      },
      {
        letter: 'E',
        text: 'enlace de fibra óptica, por transmitir dados por pulsos de luz, oferecer imunidade a EMI e suportar longas distâncias.',
      },
    ],
    correctLetter: 'E',
    justification: 'A fibra óptica transmite dados por pulsos de luz, é imune à interferência eletromagnética (EMI), suporta longas distâncias (superando com folga os 600 m) e oferece altíssimas taxas de transmissão.',
  },
  {
    id: 'm1-final-q04',
    topicTag: 'LAN vs WAN',
    sectionId: 'mod1-sec4',
    difficulty: 'Média',
    statement: 'Um analista de infraestrutura está documentando a diferença operacional entre a rede interna de um edifício corporativo e o circuito que interliga esse edifício às refinarias localizadas em outros estados da federação.\n\nCom relação às características técnicas de redes LAN e WAN, assinale a afirmação correta.',
    options: [
      {
        letter: 'A',
        text: 'A LAN é administrada por múltiplos provedores de serviço (ISPs) e opera, tipicamente, com maior latência que uma WAN.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Troca LAN por WAN; quem é gerida por ISPs e tem maior latência é a WAN.',
      },
      {
        letter: 'B',
        text: 'A LAN cobre uma área geográfica restrita sob gestão de uma única organização, com limite típico de 100 metros por segmento de par trançado segundo a norma TIA-568.',
      },
      {
        letter: 'C',
        text: 'A WAN restringe-se à interligação de dispositivos dentro de um mesmo prédio ou campus, garantindo velocidades sempre superiores às de uma LAN.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Atribui à WAN o escopo físico de uma LAN e inverte a relação histórica de velocidade.',
      },
      {
        letter: 'D',
        text: 'A LAN utiliza exclusivamente meios sem fio para alcançar taxas de 1 Gbps e 10 Gbps, enquanto a WAN restringe-se a cabos metálicos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Usa termos absolutos ("exclusivamente", "restringe-se") — LANs usam cobre, fibra e Wi-Fi, e WANs usam majoritariamente fibra, enlaces dedicados e satélite.',
      },
      {
        letter: 'E',
        text: 'A WAN é gerenciada integralmente pela equipe local da empresa contratante, dispensando a participação de operadoras ou provedores de serviço.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A WAN envolve um ou mais provedores de serviço (ISPs), não sendo gerenciada integralmente apenas pela equipe local.',
      },
    ],
    correctLetter: 'B',
    justification: 'A LAN cobre uma área geográfica pequena sob gestão de uma única organização, com limite típico de 100 metros por segmento de cabo par trançado conforme a norma TIA-568.',
  },
  {
    id: 'm1-final-q05',
    topicTag: 'Tolerância a Falhas',
    sectionId: 'mod1-sec6',
    difficulty: 'Média',
    statement: 'Em uma rede corporativa de missão crítica, um rompimento acidental em um dos enlaces entre dois sites não provocou a queda das sessões de dados em andamento, pois o tráfego foi automaticamente redirecionado por rotas alternativas disponíveis na infraestrutura.\n\nEsse comportamento evidencia o pilar da tolerância a falhas, que, nas redes modernas, é viabilizado pela combinação de',
    options: [
      {
        letter: 'A',
        text: 'comutação por circuito, que reserva um caminho físico fixo por sessão, e uso de topologia sem redundância de enlaces.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A comutação por circuito trava um caminho dedicado; se o enlace cai, a sessão cai. Além disso, cita ausência de redundância.',
      },
      {
        letter: 'B',
        text: 'escalabilidade horizontal, que limita o número de rotas ativas, e priorização de pacotes tolerantes a atraso.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Mistura escalabilidade com limitação de rotas e priorização incorreta de tráfego.',
      },
      {
        letter: 'C',
        text: 'redundância de caminhos físicos e comutação por circuito, que garante que todos os pacotes sigam sempre a mesma rota dedicada.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Começa corretamente com "redundância de caminhos físicos", mas erra ao citar comutação por circuito.',
      },
      {
        letter: 'D',
        text: 'redundância de caminhos físicos, eliminando pontos únicos de falha, e comutação por pacotes, permitindo rotas dinâmicas e independentes.',
      },
      {
        letter: 'E',
        text: 'controle de acesso por listas (ACLs) e segmentação de endpoints, impedindo que pacotes transitem por enlaces secundários.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'ACLs e segmentação são controles de segurança, não mecanismos de redirecionamento de tráfego por falha de enlace.',
      },
    ],
    correctLetter: 'D',
    justification: 'A tolerância a falhas em redes modernas combina redundância (múltiplos caminhos físicos, eliminando pontos únicos de falha) com comutação por pacotes (cada pacote pode seguir rotas diferentes e independentes até o destino).',
  },
];
