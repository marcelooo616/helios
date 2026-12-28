import type { CesgranrioQuestion } from '../../../types/course';

export const questoes14_2: CesgranrioQuestion[] = [
  {
    id: 'q14_2_1',
    topicTag: 'TCP vs. UDP e Estrutura dos Cabeçalhos',
    sectionId: 'mod14-sec2',
    difficulty: 'Fácil',
    statement:
      'Uma empresa de engenharia implanta um sistema interno de telefonia IP (VoIP) e videoconferência em tempo real, no qual atrasos por retransmissão degradam mais a experiência do que a perda pontual de pequenas amostras de áudio.\n\nO protocolo de Camada de Transporte mais adequado a essa aplicação, por oferecer baixa sobrecarga e cabeçalho fixo de 8 bytes, é o:',
    options: [
      {
        letter: 'A',
        text: 'TCP, que garante entrega ordenada com cabeçalho mínimo de 8 bytes.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O cabeçalho mínimo do TCP tem 20 bytes, e sua retransmissão introduz latência indesejada no VoIP.',
      },
      {
        letter: 'B',
        text: 'ICMP, que realiza controle de fluxo entre processos de voz.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O ICMP atua na Camada 3 para diagnóstico e mensagens de erro, não para transporte de aplicações.',
      },
      {
        letter: 'C',
        text: 'UDP, que opera sem conexão, de forma stateless e com melhor esforço.',
      },
      {
        letter: 'D',
        text: 'ARP, que dispensa estabelecimento de sessão para acelerar chamadas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O ARP resolve endereços IPv4 em endereços MAC na rede local, não sendo protocolo de transporte.',
      },
      {
        letter: 'E',
        text: 'IP, que gerencia diretamente a entrega de datagramas às portas de voz.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O IP pertence à Camada de Rede e não possui campos de número de porta para identificar aplicações.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O UDP (User Datagram Protocol) é um protocolo sem conexão, stateless e de melhor esforço, com cabeçalho fixo de apenas 8 bytes, ideal para tráfego em tempo real como VoIP e videoconferência.',
  },
  {
    id: 'q14_2_2',
    topicTag: 'TCP vs. UDP e Estrutura dos Cabeçalhos',
    sectionId: 'mod14-sec2',
    difficulty: 'Média',
    statement:
      'Durante a inspeção de capturas de pacotes no Wireshark, um analista de infraestrutura compara os cabeçalhos padrão de um segmento TCP (sem opções) e de um datagrama UDP.\n\nConsiderando a estrutura oficial dos dois protocolos, assinale a afirmação correta.',
    options: [
      {
        letter: 'A',
        text: 'O cabeçalho UDP possui 20 bytes fixos e inclui número de sequência.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Essas características pertencem ao cabeçalho TCP; o UDP tem 8 bytes e não possui número de sequência.',
      },
      {
        letter: 'B',
        text: 'O cabeçalho TCP não possui campo Checksum porque usa confirmações ACK.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O TCP inclui obrigatoriamente um campo Checksum de 16 bits para verificar integridade.',
      },
      {
        letter: 'C',
        text: 'O cabeçalho UDP dispensa o campo Checksum por ser um protocolo stateless.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O cabeçalho UDP possui o campo Checksum de 16 bits entre seus 4 campos (obrigatório em IPv6).',
      },
      {
        letter: 'D',
        text: 'O cabeçalho TCP tem 8 bytes mínimos, enquanto o UDP ocupa 16 bytes.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Os valores corretos são 20 bytes mínimos para o TCP e 8 bytes fixos para o UDP.',
      },
      {
        letter: 'E',
        text: 'O cabeçalho TCP tem 20 bytes mínimos, enquanto o UDP possui 8 bytes fixos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O cabeçalho TCP padrão (sem opções) ocupa 20 bytes (160 bits) com 10 campos, enquanto o cabeçalho UDP tem tamanho fixo de 8 bytes (64 bits) com apenas 4 campos: Porta de Origem, Porta de Destino, Comprimento e Checksum.',
  },
  {
    id: 'q14_2_3',
    topicTag: 'TCP vs. UDP e Estrutura dos Cabeçalhos',
    sectionId: 'mod14-sec2',
    difficulty: 'Difícil',
    statement:
      'Um arquiteto de infraestrutura analisa o comportamento de quatro campos de cabeçalho na Camada de Transporte durante uma auditoria de tráfego:\n\nI — Porta de Origem (16 bits) e Porta de Destino (16 bits).\nII — Número de Sequência (32 bits) e Número de Confirmação (32 bits).\nIII — Campo Checksum (16 bits) para verificação de integridade.\nIV — Tamanho da Janela (16 bits) para controle de fluxo.\n\nOs campos presentes simultaneamente tanto no cabeçalho TCP quanto no cabeçalho UDP são apenas:',
    options: [
      {
        letter: 'A',
        text: 'I e II.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O item II (SEQ e ACK) existe exclusivamente no cabeçalho TCP, não estando presente no UDP.',
      },
      {
        letter: 'B',
        text: 'I e III.',
      },
      {
        letter: 'C',
        text: 'I, III e IV.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O Tamanho da Janela (IV) pertence apenas ao TCP, pois o UDP não implementa controle de fluxo.',
      },
      {
        letter: 'D',
        text: 'II e IV.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Tanto SEQ/ACK quanto Window Size são campos exclusivos do protocolo TCP.',
      },
      {
        letter: 'E',
        text: 'I, II, III e IV.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Generaliza campos de confiabilidade e fluxo do TCP para o UDP, que possui apenas 4 campos.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Tanto o TCP quanto o UDP possuem os campos de Porta de Origem (16 bits), Porta de Destino (16 bits) e Checksum (16 bits). Já SEQ, ACK e Window Size são exclusivos do cabeçalho TCP.',
  },
];
