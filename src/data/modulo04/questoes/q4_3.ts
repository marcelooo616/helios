import type { CesgranrioQuestion } from '../../../types/course';

export const questoes4_3: CesgranrioQuestion[] = [
  {
    id: 'q4_3_1',
    topicTag: 'Cabeamento de Cobre',
    sectionId: 'mod4-sec3',
    difficulty: 'Fácil',
    statement:
      'Em redes locais cabeadas com par trançado não blindado (UTP), o cabo não possui malha metálica protetora, mas ainda assim consegue reduzir interferências eletromagnéticas externas e diafonia.\n\nAs duas técnicas físicas utilizadas no cabo UTP para mitigar essas interferências são:',
    options: [
      {
        letter: 'A',
        text: 'Aterramento da malha metálica e uso de conectores BNC blindados.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Aterramento de malha aplica-se ao STP e conector BNC ao cabo coaxial.',
      },
      {
        letter: 'B',
        text: 'Emissão óptica por laser e revestimento interno de vidro puro.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Laser e núcleo de vidro são características da fibra óptica monomodo.',
      },
      {
        letter: 'C',
        text: 'Blindagem metálica por par e capa externa de proteção rígida.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Blindagem por par é característica do cabo STP, não do UTP.',
      },
      {
        letter: 'D',
        text: 'Cancelamento por campos opostos e variação de torções nos pares.',
      },
      {
        letter: 'E',
        text: 'Modulação em micro-ondas e controle de acesso em half-duplex.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Micro-ondas e half-duplex pertencem às comunicações sem fio (wireless).',
      },
    ],
    correctLetter: 'D',
    justification:
      'O cabo UTP utiliza o cancelamento (campos eletromagnéticos opostos nos fios do mesmo circuito) e diferentes quantidades de torções em cada par para reduzir EMI/RFI e crosstalk.',
  },
  {
    id: 'q4_3_2',
    topicTag: 'Cabeamento de Cobre',
    sectionId: 'mod4-sec3',
    difficulty: 'Média',
    statement:
      'Uma indústria instalou cabeamento de par trançado blindado (**STP**) próximo a motores elétricos pesados, porém o técnico utilizou conectores comuns e deixou de realizar o aterramento da blindagem.\n\nO efeito prático esperado dessa falha de instalação é que a blindagem metálica:',
    options: [
      {
        letter: 'A',
        text: 'Atuará como uma antena, captando ruídos e piorando a interferência.',
      },
      {
        letter: 'B',
        text: 'Funcionará normalmente com a mesma proteção de uma fibra óptica.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Apenas a fibra óptica é imune a EMI; STP mal aterrado degrada o sinal.',
      },
      {
        letter: 'C',
        text: 'Reduzirá a taxa máxima de 1 Gbps para 10 Mbps devido a erro de pinagem.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A falta de aterramento degrada o sinal por ruído, não altera a categoria ou pinagem.',
      },
      {
        letter: 'D',
        text: 'Dobrará o alcance máximo do cabo de 100 metros para 200 metros.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Blindagem não estende o limite de distância de atenuação do cobre.',
      },
      {
        letter: 'E',
        text: 'Manterá a blindagem individual por par ativa mesmo sem conectores blindados.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Sem conectores blindados e aterramento contínuo, a blindagem perde eficácia e capta ruído.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O cabo STP exige conectores blindados e aterramento adequado; sem aterramento, a blindagem age como antena e agrava a interferência.',
  },
  {
    id: 'q4_3_3',
    topicTag: 'Cabeamento de Cobre',
    sectionId: 'mod4-sec3',
    difficulty: 'Média',
    statement:
      'Durante a manutenção de enlaces de acesso à internet residencial e conexões de antenas wireless em campo, o técnico inspeciona trechos de **cabo coaxial**.\n\nSobre a estrutura física e as aplicações típicas desse cabo, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Possui quatro pares trançados internos codificados por cor e emprega conector RJ-45.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve o cabo UTP, não o cabo coaxial.',
      },
      {
        letter: 'B',
        text: 'Emprega fios finos de vidro para guiar pulsos de luz sem sofrer atenuação elétrica.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve a fibra óptica, não o cabo coaxial.',
      },
      {
        letter: 'C',
        text: 'Usa condutor interno de cobre e malha metálica em enlaces de TV a cabo e antenas.',
      },
      {
        letter: 'D',
        text: 'Dispensa revestimento externo plástico por ser imune a danos mecânicos e umidade.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O cabo coaxial possui capa externa de revestimento justamente para proteção física.',
      },
      {
        letter: 'E',
        text: 'Substituiu integralmente o cabeamento UTP nas portas Ethernet de switches de acesso.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O UTP continua sendo o padrão dominante em LANs corporativas.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O cabo coaxial possui condutor interno de cobre, isolador plástico, malha metálica (segundo condutor e blindagem) e capa externa, sendo usado em internet a cabo e antenas wireless.',
  },
];
