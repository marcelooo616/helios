import type { CesgranrioQuestion } from '../../../types/course';

export const questoes14_5: CesgranrioQuestion[] = [
  {
    id: 'q14_5_1',
    topicTag: 'Confiabilidade TCP: SEQ, ACK, Retransmissão e SACK',
    sectionId: 'mod14-sec5',
    difficulty: 'Média',
    statement:
      'Durante uma captura de tráfego TCP após a conclusão do Three-Way Handshake, o Host A envia ao Host B um segmento contendo SEQ = 1001 e exatamente 500 bytes de dados da camada de aplicação (payload).\n\nSupondo que o segmento chegue íntegro e sem perdas, o valor do campo ACK (Número de Confirmação) que o Host B enviará de volta ao Host A será:',
    options: [
      {
        letter: 'A',
        text: '1002, pois o ACK sempre soma 1 ao SEQ recebido.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Somar apenas 1 ocorre para flags SYN/FIN sem payload; com dados, soma-se o número de bytes recebidos.',
      },
      {
        letter: 'B',
        text: '1500, correspondente ao último byte entregue nesse segmento.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '1500 é o último byte recebido (1001 a 1500), mas o TCP usa ACK de expectativa (próximo byte esperado).',
      },
      {
        letter: 'C',
        text: '1501, indicando o próximo byte esperado pelo receptor.',
      },
      {
        letter: 'D',
        text: '501, equivalente ao total de bytes do payload acrescido de 1.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Desconsiderou o número de sequência inicial (1001) ao calcular o próximo byte esperado.',
      },
      {
        letter: 'E',
        text: '1521, somando os 20 bytes do cabeçalho TCP ao payload recebido.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O número de sequência contabiliza apenas os bytes de dados da aplicação, nunca o cabeçalho TCP.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Pela regra do Expectational Acknowledgment (ACK de expectativa), o receptor responde com SEQ + tamanho do payload = 1001 + 500 = 1501, sinalizando que recebeu até o byte 1500 e aguarda o byte 1501.',
  },
  {
    id: 'q14_5_2',
    topicTag: 'Confiabilidade TCP: SEQ, ACK, Retransmissão e SACK',
    sectionId: 'mod14-sec5',
    difficulty: 'Média',
    statement:
      'Em uma rede corporativa com múltiplos caminhos redundantes, o Host A envia seis segmentos TCP numerados de 1 a 6 ao Host B. Por variação de latência nos roteadores, os segmentos chegam ao destino na sequência 1, 2, 6, 5, 4, 3.\n\nNesse cenário, o comportamento padrão do protocolo TCP no Host B consiste em:',
    options: [
      {
        letter: 'A',
        text: 'Armazenar os segmentos fora de ordem no buffer e remontá-los usando o campo SEQ.',
      },
      {
        letter: 'B',
        text: 'Entregar imediatamente os segmentos à aplicação na exata ordem de chegada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Entregar na ordem de chegada sem reordenação é o comportamento do UDP, não do TCP.',
      },
      {
        letter: 'C',
        text: 'Encerrar a sessão com a flag RST ao detectar o primeiro segmento fora de ordem.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Chegada fora de ordem é comum em redes IP e tratada normalmente pelo buffer TCP, sem enviar RST.',
      },
      {
        letter: 'D',
        text: 'Descartar todos os segmentos após o segmento 2 e reiniciar o Three-Way Handshake.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O TCP não reinicia o handshake por desordenação; ele guarda os segmentos e reordena pelo SEQ.',
      },
      {
        letter: 'E',
        text: 'Solicitar ao protocolo IP que reorganize os pacotes antes de passá-los à Camada 4.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O protocolo IP (Camada 3) não controla ordem de entrega; a reordenação é responsabilidade do TCP.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O TCP garante entrega ordenada armazenando segmentos fora de sequência em seu buffer de recepção e utilizando os números de sequência (SEQ) para remontar o fluxo corretamente antes de passá-lo à aplicação.',
  },
  {
    id: 'q14_5_3',
    topicTag: 'Confiabilidade TCP: SEQ, ACK, Retransmissão e SACK',
    sectionId: 'mod14-sec5',
    difficulty: 'Difícil',
    statement:
      'Em um enlace WAN de longa distância, o Host A transmite uma rajada de 10 segmentos TCP (numerados de 1 a 10) para o Host B. Durante o percurso, os segmentos 3 e 4 são descartados por um roteador intermediário, enquanto os segmentos 1, 2 e 5 a 10 chegam íntegros ao destino.\n\nConsiderando que ambos os hosts negociaram suporte ao recurso SACK (Selective Acknowledgment) durante o handshake, o ganho direto obtido na recuperação dessa perda é que o Host A:',
    options: [
      {
        letter: 'A',
        text: 'Substitui temporariamente o TCP pelo UDP até que os segmentos 3 e 4 cheguem.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O SACK é uma extensão do próprio TCP e jamais alterna a sessão para o protocolo UDP.',
      },
      {
        letter: 'B',
        text: 'Ignora a perda dos segmentos 3 e 4 e prossegue enviando a partir do segmento 11.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Ignorar perdas sem retransmitir caracteriza melhor esforço (UDP); o TCP com SACK ainda garante entrega integral.',
      },
      {
        letter: 'C',
        text: 'Retransmite obrigatoriamente todos os segmentos de 3 até 10 para manter a ordem.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Retransmitir tudo a partir do ponto de perda é a limitação do ACK cumulativo sem SACK.',
      },
      {
        letter: 'D',
        text: 'Dobra o tamanho do cabeçalho TCP para dispensar o envio de confirmações ACK.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O SACK utiliza opções TCP junto aos ACKs, sem eliminar o mecanismo de confirmação.',
      },
      {
        letter: 'E',
        text: 'Retransmite apenas os segmentos 3 e 4, evitando reenviar os segmentos 5 a 10.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O SACK (Selective Acknowledgment) permite que o receptor informe exatamente quais blocos não contíguos (5 a 10) já foram recebidos, permitindo ao remetente retransmitir exclusivamente os segmentos perdidos (3 e 4).',
  },
];
