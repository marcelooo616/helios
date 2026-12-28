import type { CesgranrioQuestion } from '../../../types/course';

export const simulado1P2: CesgranrioQuestion[] = [
  {
    id: 'm1-final-q06',
    topicTag: 'Dispositivos Intermediários',
    sectionId: 'mod1-sec2',
    difficulty: 'Média',
    statement: 'Os dispositivos intermediários desempenham papel essencial na interconexão de dispositivos finais e no gerenciamento do fluxo de dados em uma infraestrutura corporativa.\n\nSobre as funções e características desses equipamentos, assinale a afirmação **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'O roteador atua na Camada 3 para interconectar redes distintas e determinar o melhor caminho para encaminhar os pacotes.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta: define exatamente o papel do roteador na Camada 3; o comando pede a incorreta.',
      },
      {
        letter: 'B',
        text: 'O switch LAN de Camada 2 interconecta redes logicamente diferentes e executa o roteamento de pacotes com base em endereços IP.',
      },
      {
        letter: 'C',
        text: 'O switch multilayer reúne em um mesmo equipamento a comutação de alta velocidade da Camada 2 e o roteamento da Camada 3.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta: define corretamente o switch multilayer (Camada 2 e Camada 3).',
      },
      {
        letter: 'D',
        text: 'O firewall filtra o tráfego de rede e bloqueia acessos não autorizados de acordo com regras de segurança previamente estabelecidas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta: descreve a função central do firewall.',
      },
      {
        letter: 'E',
        text: 'Os dispositivos intermediários têm entre suas funções técnicas regenerar sinais de dados, notificar erros e direcionar tráfego por rotas alternativas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta: lista funções técnicas oficiais dos dispositivos intermediários.',
      },
    ],
    correctLetter: 'B',
    justification: 'O switch LAN de Camada 2 conecta dispositivos dentro da mesma rede local (LAN) e não executa roteamento entre redes distintas com base em IP — essa é função do roteador ou de um switch multilayer (Camada 3).',
  },
  {
    id: 'm1-final-q07',
    topicTag: 'Intranet, Extranet e Internet',
    sectionId: 'mod1-sec4',
    difficulty: 'Fácil',
    statement: 'Uma grande companhia do setor de energia disponibilizou um portal corporativo para que empresas terceirizadas e fornecedores homologados consultem especificações técnicas, acompanhem ordens de serviço e enviem notas fiscais, mantendo esse acesso restrito, autenticado e isolado dos demais sistemas internos da organização.\n\nSob a ótica da classificação de redes quanto ao escopo de acesso, esse ambiente caracteriza uma',
    options: [
      {
        letter: 'A',
        text: 'Intranet, por permitir o acesso irrestrito de parceiros externos a todos os recursos das LANs internas da companhia.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Confunde com Intranet e fala erroneamente em "acesso irrestrito a todos os recursos".',
      },
      {
        letter: 'B',
        text: 'Internet, por ser uma rede global de domínio público administrada exclusivamente pela equipe de TI da contratante.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta a definição de Internet (rede global pública), mas erra ao dizer que é administrada exclusivamente pela TI da contratante.',
      },
      {
        letter: 'C',
        text: 'Rede Ponto a Ponto, por conceder aos fornecedores controle descentralizado sobre os servidores internos da matriz.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Confunde escopo de acesso organizacional com arquitetura P2P.',
      },
      {
        letter: 'D',
        text: 'Intranet, por restringir o tráfego de dados exclusivamente a colaboradores com vínculo empregatício direto na empresa.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Define corretamente o conceito de Intranet, mas esse conceito não corresponde ao cenário do enunciado (que trata de terceirizados e fornecedores).',
      },
      {
        letter: 'E',
        text: 'Extranet, por fornecer a parceiros externos autorizados acesso controlado e seguro a recursos específicos da rede interna.',
      },
    ],
    correctLetter: 'E',
    justification: 'A Extranet fornece a parceiros externos autorizados (fornecedores, clientes, terceirizados) acesso controlado e seguro a recursos específicos da rede interna.',
  },
  {
    id: 'm1-final-q08',
    topicTag: 'Conexões com a Internet',
    sectionId: 'mod1-sec5',
    difficulty: 'Média',
    statement: 'Uma plataforma de produção de petróleo localizada em alto-mar necessita de conectividade com o centro de dados em terra para envio de relatórios operacionais e comunicação corporativa, além de redundância para contingência. Já a sede administrativa, localizada em grande centro urbano, exige alta disponibilidade, SLA garantido e mesma taxa de transmissão tanto para envio quanto para recebimento de dados.\n\nConsiderando as tecnologias de acesso corporativo à Internet e WAN, é tecnicamente adequado empregar, respectivamente, para a unidade remota/contingência e para os requisitos da sede,',
    options: [
      {
        letter: 'A',
        text: 'satélite corporativo para a unidade remota ou backup e enlaces dedicados ou Metro Ethernet com banda simétrica para a sede.',
      },
      {
        letter: 'B',
        text: 'conexão discada (dial-up) para a plataforma em alto-mar e acesso residencial a cabo com banda assimétrica para a sede.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Dial-up é legado e acesso residencial a cabo é assimétrico e sem SLA corporativo.',
      },
      {
        letter: 'C',
        text: 'tecnologia Powerline via rede elétrica pública para a plataforma e DSL residencial (ADSL) sem garantia de SLA para a sede.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Powerline funciona apenas na rede elétrica interna de um imóvel, nunca em alto-mar; ADSL residencial é assimétrico.',
      },
      {
        letter: 'D',
        text: 'rede celular 4G/5G de uso doméstico como link principal da sede e enlace dial-up dedicado para a unidade offshore.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Troca o foco corporativo por soluções domésticas e dial-up.',
      },
      {
        letter: 'E',
        text: 'link dedicado de fibra óptica sem redundância para a plataforma em alto-mar e acesso via WISP rural para a sede urbana.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte os cenários (WISP é voltado a áreas rurais, não à sede urbana; fibra sem redundância viola o requisito de contingência).',
      },
    ],
    correctLetter: 'A',
    justification: 'O satélite corporativo é utilizado para unidades remotas (como plataformas de petróleo) e links de backup/contingência; já links dedicados e Metro Ethernet entregam alta disponibilidade, SLA garantido e banda simétrica para sedes corporativas.',
  },
  {
    id: 'm1-final-q09',
    topicTag: 'Qualidade de Serviço (QoS)',
    sectionId: 'mod1-sec6',
    difficulty: 'Média',
    statement: 'Após a migração para uma rede convergente — na qual tráfego de dados, telefonia VoIP e videoconferências compartilham a mesma infraestrutura física e o mesmo conjunto de protocolos —, usuários passaram a relatar cortes no áudio e atrasos perceptíveis durante reuniões virtuais sempre que ocorrem grandes downloads simultâneos de arquivos.\n\nPara solucionar esse problema de forma estruturada, a equipe de redes deve implementar políticas de',
    options: [
      {
        letter: 'A',
        text: 'escalabilidade aberta, bloqueando definitivamente o tráfego de e-mail e transferência de arquivos durante o expediente.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Bloquear definitivamente downloads e e-mails não é escalabilidade nem solução estruturada de rede.',
      },
      {
        letter: 'B',
        text: 'redundância física, separando novamente voz, vídeo e dados em três cabeamentos metálicos independentes.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Separar os cabeamentos anula o próprio conceito de rede convergente.',
      },
      {
        letter: 'C',
        text: 'integridade criptográfica, aplicando funções de hash aos pacotes de voz para aumentar a largura de banda disponível.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Hashes garantem integridade (segurança), não aumentam largura de banda nem priorizam tráfego.',
      },
      {
        letter: 'D',
        text: 'Qualidade de Serviço (QoS), priorizando tráfegos sensíveis ao tempo (voz e vídeo) e controlando a latência e o jitter.',
      },
      {
        letter: 'E',
        text: 'comutação por circuito, convertendo a rede local Ethernet em enlaces telefônicos analógicos dedicados por chamada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Voltar para enlaces telefônicos analógicos por circuito contraria a arquitetura convergente IP.',
      },
    ],
    correctLetter: 'D',
    justification: 'Em redes convergentes, o QoS (Qualidade de Serviço) gerencia congestionamentos priorizando tráfegos sensíveis ao tempo (voz e vídeo em tempo real) sobre tráfegos tolerantes a atraso (downloads, e-mail), controlando latência e jitter.',
  },
  {
    id: 'm1-final-q10',
    topicTag: 'Segurança (Tríade CIA)',
    sectionId: 'mod1-sec6',
    difficulty: 'Fácil',
    statement: 'Durante uma auditoria de segurança da informação, foram registrados três requisitos críticos para a transmissão de dados financeiros entre filiais:\n\n(1) Garantir que somente destinatários autorizados consigam ler o conteúdo trafegado.\n(2) Assegurar que os arquivos transmitidos não sejam alterados ou corrompidos no percurso.\n(3) Manter os sistemas acessíveis de forma confiável e pontual, mesmo diante de tentativas de sobrecarga por ataques DDoS.\n\nOs pilares da Tríade CIA correspondentes aos requisitos 1, 2 e 3, nessa ordem, são',
    options: [
      {
        letter: 'A',
        text: 'Integridade, Confidencialidade e Disponibilidade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Permuta Confidencialidade e Integridade nos dois primeiros requisitos.',
      },
      {
        letter: 'B',
        text: 'Confidencialidade, Disponibilidade e Integridade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte Integridade (alteração de dados) com Disponibilidade (acesso sob DDoS).',
      },
      {
        letter: 'C',
        text: 'Confidencialidade, Integridade e Disponibilidade.',
      },
      {
        letter: 'D',
        text: 'Disponibilidade, Integridade e Confidencialidade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte Confidencialidade com Disponibilidade entre o primeiro e o terceiro requisito.',
      },
      {
        letter: 'E',
        text: 'Integridade, Disponibilidade e Confidencialidade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Desalinhamento completo da ordem dos três pilares da Tríade CIA.',
      },
    ],
    correctLetter: 'C',
    justification: 'Na Tríade CIA: apenas destinatários autorizados leem os dados = Confidencialidade; dados não alterados ou corrompidos = Integridade; acesso confiável e pontual mesmo sob DDoS = Disponibilidade.',
  },
];
