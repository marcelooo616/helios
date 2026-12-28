import type { CesgranrioQuestion } from '../../../types/course';

export const questoes6_2: CesgranrioQuestion[] = [
  {
    id: 'q6_2_1',
    topicTag: 'Topologias de Rede Física e Lógica em WANs e LANs',
    sectionId: 'mod6-sec2',
    difficulty: 'Fácil',
    statement:
      'Durante a auditoria de infraestrutura de um centro de dados, o analista solicita ao time de operação os diagramas atualizados que indicam em qual sala, rack e bastidor cada servidor está instalado, bem como os caminhos físicos de cabeamento.\n\nO tipo de documentação que apresenta exatamente essas informações é a topologia:',
    options: [
      {
        letter: 'A',
        text: 'Lógica, pois registra o fluxo de pacotes IP e as máscaras de sub-rede de cada interface.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Descreve corretamente a topologia lógica, mas o cenário solicita a localização física dos equipamentos e cabos.',
      },
      {
        letter: 'B',
        text: 'De roteamento, pois documenta exclusivamente os saltos lógicos de camada 3 entre sub-redes.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A topologia de roteamento não indica salas, racks, bastidores nem trajetos de cabeamento físico.',
      },
      {
        letter: 'C',
        text: 'Física, pois mapeia a localização real dos ativos e as interconexões diretas de cabeamento.',
      },
      {
        letter: 'D',
        text: 'Virtual, pois agrupa dispositivos em domínios lógicos independentes do local de instalação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Agrupamentos virtuais (como VLANs) independem da localização física do rack e do bastidor.',
      },
      {
        letter: 'E',
        text: 'De transporte, pois lista as portas TCP/UDP ativas e o tempo de resposta entre servidores.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Portas TCP/UDP e latência pertencem à análise de serviços de transporte, não ao mapeamento físico do datacenter.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A topologia física documenta a localização exata dos dispositivos (sala, rack, bastidor ou prateleira) e o modo como os cabos e interfaces os interligam fisicamente.',
  },
  {
    id: 'q6_2_2',
    topicTag: 'Topologias de Rede Física e Lógica em WANs e LANs',
    sectionId: 'mod6-sec2',
    difficulty: 'Média',
    statement:
      'Uma empresa com sede corporativa e quatro filiais precisa escolher uma topologia WAN que ofereça alta disponibilidade, garantindo múltiplos caminhos alternativos entre os sites em caso de rompimento de um enlace.\n\nConsiderando as características clássicas das topologias WAN, a alternativa correta é:',
    options: [
      {
        letter: 'A',
        text: 'A ponto a ponto cria redundância automática total ao interligar todos os sites em paralelo.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A topologia ponto a ponto liga apenas dois nós diretamente; não oferece múltiplos caminhos alternativos por si só.',
      },
      {
        letter: 'B',
        text: 'A hub-and-spoke elimina pontos únicos de falha ao interligar diretamente todas as filiais entre si.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Na hub-and-spoke as filiais (spokes) dependem do nó central (hub), que constitui justamente um ponto único de falha.',
      },
      {
        letter: 'C',
        text: 'A de barramento é a mais comum em WANs modernas por utilizar conectores T em fibra óptica.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Barramento com conectores T é uma topologia LAN legada associada a cabo coaxial, não uma topologia WAN moderna.',
      },
      {
        letter: 'D',
        text: 'A estrela estendida é exclusiva de redes WAN ponto a ponto sem dispositivos intermediários.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Estrela estendida é uma topologia LAN que interliga switches centrais de múltiplas estrelas, não exclusiva de WAN.',
      },
      {
        letter: 'E',
        text: 'A em malha oferece alta disponibilidade entre nós, porém envolve maior custo de implementação.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A topologia WAN em malha (mesh) interconecta os nós por múltiplos caminhos, proporcionando alta disponibilidade e tolerância a falhas, mas exige maior investimento em enlaces e manutenção.',
  },
  {
    id: 'q6_2_3',
    topicTag: 'Topologias de Rede Física e Lógica em WANs e LANs',
    sectionId: 'mod6-sec2',
    difficulty: 'Difícil',
    statement:
      'No projeto de interligação de filiais e redes locais de uma corporação de energia, o arquiteto avalia as afirmações a seguir sobre topologias WAN e LAN:\n\nI — A topologia WAN ponto a ponto simplifica o protocolo de enlace porque há apenas dois nós em cada extremo.\nII — A topologia LAN em anel era típica de redes Token Ring e hoje é aplicada em backbones de fibra óptica.\nIII — A topologia LAN em barramento utiliza um nó central inteligente para isolar cada estação em seu próprio enlace.\n\nEstá correto o que se afirma **EXCETO** em:',
    options: [
      {
        letter: 'A',
        text: 'II, pois redes Token Ring operam apenas em estrela estendida sem formação de anel lógico.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O item II está correto: Token Ring utilizava anel, e topologias em anel seguem relevantes em backbones ópticos.',
      },
      {
        letter: 'B',
        text: 'III, pois o barramento compartilha um cabo único legado sem comutação central por estação.',
      },
      {
        letter: 'C',
        text: 'I, pois a comunicação ponto a ponto exige algoritmos complexos de disputa entre múltiplos nós.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O item I está correto: havendo apenas dois nós conectados diretamente, o endereçamento e o protocolo WAN tornam-se simples.',
      },
      {
        letter: 'D',
        text: 'I e II, pois ambas descrevem topologias que dependem exclusivamente de enlaces via rádio.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Tanto ponto a ponto quanto anel em backbone óptico usam meios cabeados (cobre ou fibra), e ambos os itens estão corretos.',
      },
      {
        letter: 'E',
        text: 'II e III, pois apenas redes WAN modernas utilizam topologias em anel e em barramento.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Barramento é LAN legada e anel está correto no item II; portanto, apenas III está incorreto.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Os itens I e II estão tecnicamente corretos. Apenas o item III é incorreto (a exceção pedida), pois a topologia em barramento utiliza um meio compartilhado único (historicamente cabo coaxial com conectores T), sem nó central isolando estações — característica da topologia em estrela.',
  },
];
