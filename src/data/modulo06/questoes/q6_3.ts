import type { CesgranrioQuestion } from '../../../types/course';

export const questoes6_3: CesgranrioQuestion[] = [
  {
    id: 'q6_3_1',
    topicTag: 'Modos de Comunicação (Half-Duplex e Full-Duplex) e Controle de Acesso ao Meio',
    sectionId: 'mod6-sec3',
    difficulty: 'Fácil',
    statement:
      'Um técnico substituiu antigos hubs Ethernet de um setor administrativo por switches gerenciáveis modernos, configurando as portas dos computadores para operar em modo full-duplex.\n\nA principal característica do modo de comunicação full-duplex é permitir que o enlace opere de forma:',
    options: [
      {
        letter: 'A',
        text: 'Bidirecional simultânea, transmitindo e recebendo quadros ao mesmo tempo.',
      },
      {
        letter: 'B',
        text: 'Bidirecional alternada, impedindo envio e recepção no mesmo instante.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Comunicação bidirecional alternada define o modo half-duplex, típico de hubs e redes sem fio, não full-duplex.',
      },
      {
        letter: 'C',
        text: 'Unidirecional fixa, permitindo apenas a transmissão do host para o switch.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Transmissão em apenas um sentido descreve o modo simplex, não o full-duplex.',
      },
      {
        letter: 'D',
        text: 'Compartilhada com colisões frequentes tratadas por temporizador aleatório.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Enlaces Ethernet comutados em full-duplex eliminam o compartilhamento e as colisões típicas de hubs half-duplex.',
      },
      {
        letter: 'E',
        text: 'Dependente de passagem de bastão para liberar cada quadro na porta Ethernet.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Passagem de bastão (token) pertence a redes determinísticas legadas como Token Ring, não ao Ethernet full-duplex.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O modo full-duplex possibilita comunicação bidirecional simultânea, ou seja, ambos os extremos do enlace podem enviar e receber dados ao mesmo tempo sem colisões.',
  },
  {
    id: 'q6_3_2',
    topicTag: 'Modos de Comunicação (Half-Duplex e Full-Duplex) e Controle de Acesso ao Meio',
    sectionId: 'mod6-sec3',
    difficulty: 'Média',
    statement:
      'Em uma rede corporativa sem fio padrão IEEE 802.11 (Wi-Fi), múltiplos notebooks e smartphones disputam o mesmo canal de rádio em modo half-duplex.\n\nPara evitar colisões nesse meio compartilhado, o método de controle de acesso ao meio adotado é o:',
    options: [
      {
        letter: 'A',
        text: 'CSMA/CD, que interrompe o sinal após detectar colisão no canal de rádio.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'CSMA/CD é usado em Ethernet cabeada legada (hubs), pois o rádio não detecta colisões de forma confiável enquanto transmite.',
      },
      {
        letter: 'B',
        text: 'Acesso determinístico por token, que impede qualquer estação de ouvir o meio.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Redes Wi-Fi utilizam método baseado em contenção (CSMA/CA), e não passagem determinística de token.',
      },
      {
        letter: 'C',
        text: 'Full-duplex assíncrono, que reserva uma faixa exclusiva para cada cliente.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O padrão IEEE 802.11 tradicional opera em half-duplex, compartilhando o canal por disputa entre estações.',
      },
      {
        letter: 'D',
        text: 'CSMA/CA, que informa a duração da transmissão para prevenir colisões.',
      },
      {
        letter: 'E',
        text: 'HDLC multiponto, que coordena enlaces sem fio usando janelas fixas de tempo.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'HDLC é um protocolo de enlace WAN síncrono, não o método de acesso ao meio de redes locais sem fio 802.11.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Redes WLAN IEEE 802.11 operam em half-duplex e adotam o CSMA/CA (Collision Avoidance), método baseado em contenção que previne colisões divulgando o tempo estimado de ocupação do meio para que os demais nós aguardem.',
  },
  {
    id: 'q6_3_3',
    topicTag: 'Modos de Comunicação (Half-Duplex e Full-Duplex) e Controle de Acesso ao Meio',
    sectionId: 'mod6-sec3',
    difficulty: 'Difícil',
    statement:
      'Durante uma revisão técnica sobre métodos de controle de acesso ao meio na camada de enlace, o engenheiro compara redes Ethernet legadas (com hubs), redes Wi-Fi e redes determinísticas (como Token Ring).\n\nAssinale a alternativa **INCORRETA** sobre o funcionamento desses mecanismos:',
    options: [
      {
        letter: 'A',
        text: 'No CSMA/CD, ao detectar colisão, os hosts interrompem o envio e aguardam tempo aleatório.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta sobre o CSMA/CD; o enunciado solicita a alternativa incorreta.',
      },
      {
        letter: 'B',
        text: 'Em redes controladas determinísticas, cada host transmite apenas na sua vez ou janela.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta sobre o acesso controlado determinístico; o enunciado busca o erro técnico.',
      },
      {
        letter: 'C',
        text: 'CSMA/CD e CSMA/CA pertencem à categoria de métodos baseados em contenção do meio.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação correta: ambos resolvem a disputa pelo meio compartilhado sem turno fixo pré-alocado.',
      },
      {
        letter: 'D',
        text: 'A necessidade de controlar o acesso ao meio surge em canais compartilhados por vários nós.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Afirmação correta: enlaces ponto a ponto full-duplex não exigem disputa de acesso ao meio.',
      },
      {
        letter: 'E',
        text: 'No CSMA/CD, a detecção de colisão é dispensada porque cada host recebe um turno fixo.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A alternativa E é incorreta porque descreve o conceito de acesso controlado determinístico (como passagem de token ou turno fixo), e não o CSMA/CD — que é um método baseado em contenção no qual colisões ocorrem, são detectadas e tratadas com backoff aleatório.',
  },
];
