import type { CesgranrioQuestion } from '../../../types/course';

export const questoes1_2b: CesgranrioQuestion[] = [
  {
    id: 'm1-s2-q3',
    topicTag: 'Meios Físicos de Transmissão',
    sectionId: 'mod1-sec2',
    difficulty: 'Média',
    statement:
      'Para interligar dois prédios industriais separados por longa distância, atravessando uma área com motores elétricos de alta potência que geram forte interferência eletromagnética (EMI) e exigindo altíssimas taxas de transmissão, a escolha técnica adequada é utilizar',
    options: [
      {
        letter: 'A',
        text: 'fibra óptica, pois transmite dados por pulsos de luz e é imune a EMI.',
      },
      {
        letter: 'B',
        text: 'fibra óptica, pois transmite dados por pulsos elétricos sem atenuação.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Fibra óptica transmite dados por pulsos de luz, não por pulsos elétricos.',
      },
      {
        letter: 'C',
        text: 'cabo metálico par trançado, pois é imune a interferências eletromagnéticas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Cabos metálicos de cobre são suscetíveis a interferência eletromagnética (EMI) e limitados em distância.',
      },
      {
        letter: 'D',
        text: 'enlace sem fio Wi-Fi, pois não sofre atenuação por obstáculos nem interferências.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A transmissão sem fio está sujeita a interferências, atenuação por obstáculos e maiores riscos de segurança.',
      },
      {
        letter: 'E',
        text: 'cabo de cobre coaxial, pois suporta longas distâncias por sinais luminosos.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Cabos metálicos transmitem por pulsos elétricos e não por sinais luminosos.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A fibra óptica utiliza pulsos de luz para transmitir dados, garantindo imunidade a interferência eletromagnética (EMI), suporte a longas distâncias e altíssimas taxas.',
  },
  {
    id: 'm1-s2-q4',
    topicTag: 'Dispositivos Finais e Intermediários',
    sectionId: 'mod1-sec2',
    difficulty: 'Difícil',
    statement:
      'Uma revisão técnica analisou a classificação entre dispositivos finais (hosts), dispositivos intermediários e suas funções na infraestrutura corporativa.\n\nConsiderando esses conceitos, assinale a afirmativa **INCORRETA**.',
    options: [
      {
        letter: 'A',
        text: 'Telefones IP e impressoras de rede atuam como hosts por serem origem ou destino final dos dados.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmativa correta conforme a definição de hosts na seção 1.2; o enunciado pede a incorreta.',
      },
      {
        letter: 'B',
        text: 'Servidores utilizam hardware e software dedicados para prover serviços como HTTP/HTTPS, SMTP/IMAP e SMB/NFS.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmativa correta sobre o papel e os protocolos típicos de servidores; não é a exceção.',
      },
      {
        letter: 'C',
        text: 'Dispositivos intermediários regeneram sinais, mantêm rotas, notificam falhas e redirecionam tráfego alternativo.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Lista exatamente as quatro funções técnicas principais dos dispositivos intermediários.',
      },
      {
        letter: 'D',
        text: 'Switches Multilayer combinam comutação de alta velocidade na Camada 2 com roteamento na Camada 3.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Descreve corretamente a função híbrida do Switch Multilayer; não atende ao comando negativo.',
      },
      {
        letter: 'E',
        text: 'Switches LAN comuns de Camada 2 realizam roteamento entre redes distintas e filtragem nativa como firewall.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Switches LAN de Camada 2 apenas conectam dispositivos dentro da mesma LAN; roteamento entre redes distintas cabe ao Roteador (Camada 3) ou Switch Multilayer, e a filtragem de segurança cabe ao Firewall.',
  },
];
