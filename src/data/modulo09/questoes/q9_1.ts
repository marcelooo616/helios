import type { CesgranrioQuestion } from '../../../types/course';

export const questoes9_1: CesgranrioQuestion[] = [
  {
    id: 'q9_1_1',
    topicTag: 'Endereços MAC vs. IP na Comunicação em Rede',
    sectionId: 'mod9-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante o treinamento de novos analistas de redes, compara-se a função do endereço físico (MAC) e do endereço lógico (IP) no encaminhamento de dados.\n\nSobre o escopo de atuação desses dois endereços, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O endereço MAC encaminha pacotes entre roteadores e o IP atua apenas no enlace local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte completamente as funções: o IP atua ponta a ponta e o MAC atua apenas no segmento local.',
      },
      {
        letter: 'B',
        text: 'O endereço MAC atua no mesmo segmento local e o IP conduz o pacote de ponta a ponta.',
      },
      {
        letter: 'C',
        text: 'O endereço MAC possui 32 bits em decimal e o IP possui 48 bits em hexadecimal.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Troca os formatos e tamanhos: MAC tem 48 bits (hexadecimal) e IPv4 tem 32 bits (decimal).',
      },
      {
        letter: 'D',
        text: 'O endereço MAC opera na camada de rede e o IP opera na camada de enlace.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte as camadas do modelo OSI: MAC é Camada 2 (Enlace) e IP é Camada 3 (Rede).',
      },
      {
        letter: 'E',
        text: 'O endereço MAC substitui o endereço IP sempre que o destino pertence a outra sub-rede.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Em redes remotas o endereço IP permanece obrigatório para o roteamento entre sub-redes.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O endereço MAC (Camada 2, 48 bits) viabiliza a entrega entre interfaces no mesmo segmento local, enquanto o endereço IP (Camada 3) encaminha o pacote desde a origem até o destino final.',
  },
  {
    id: 'q9_1_2',
    topicTag: 'Endereços MAC vs. IP na Comunicação em Rede',
    sectionId: 'mod9-sec1',
    difficulty: 'Média',
    statement:
      'Uma estação de trabalho configurada com 192.168.10.25/24 precisa enviar um pacote HTTPS para um servidor corporativo localizado na rede remota 10.50.0.100/24.\n\nNo quadro Ethernet que deixa a estação de trabalho rumo ao roteador local, os endereços de destino de Camada 2 e Camada 3 são:',
    options: [
      {
        letter: 'A',
        text: 'MAC de broadcast FF-FF-FF-FF-FF-FF e IP do roteador local.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O pacote de dados usa MAC unicast do gateway e mantém o IP do servidor remoto no destino.',
      },
      {
        letter: 'B',
        text: 'MAC do servidor remoto e IP da interface do gateway padrão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os destinos: o MAC é do gateway padrão e o IP de destino é do servidor remoto.',
      },
      {
        letter: 'C',
        text: 'MAC do gateway padrão e IP da interface do gateway padrão.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o MAC do gateway, mas o IP de destino precisa continuar sendo o do servidor 10.50.0.100.',
      },
      {
        letter: 'D',
        text: 'MAC do gateway padrão e IP do servidor remoto 10.50.0.100.',
      },
      {
        letter: 'E',
        text: 'MAC do servidor remoto e IP do servidor remoto 10.50.0.100.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O MAC do servidor remoto não é conhecido nem utilizado no enlace local quando há roteamento.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Para destinos em redes remotas, o IP de destino permanece sendo o do host final (10.50.0.100), enquanto o MAC de destino do quadro de saída é o da interface do gateway padrão local.',
  },
  {
    id: 'q9_1_3',
    topicTag: 'Endereços MAC vs. IP na Comunicação em Rede',
    sectionId: 'mod9-sec1',
    difficulty: 'Média',
    statement:
      'Analise a transmissão de um pacote IPv4 sem NAT saindo do host A, atravessando os roteadores R1 e R2, até alcançar o servidor B em uma filial distante.\n\nSobre as alterações nos cabeçalhos durante esse trajeto, assinale a afirmação **INCORRETA**:',
    options: [
      {
        letter: 'A',
        text: 'O endereço MAC de destino permanece idêntico em todos os enlaces atravessados.',
      },
      {
        letter: 'B',
        text: 'O endereço IP de origem continua sendo o do host A até chegar ao servidor B.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Afirmação verdadeira em trajeto sem NAT; a questão solicita a afirmação incorreta.',
      },
      {
        letter: 'C',
        text: 'O endereço IP de destino continua sendo o do servidor B em cada roteador.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Afirmação correta, pois os roteadores usam o IP final sem reescrevê-lo quando não há NAT.',
      },
      {
        letter: 'D',
        text: 'O roteador R1 reescreve os endereços MAC de origem e destino ao reencapsular o quadro.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Afirmação correta; cada roteador remove o cabeçalho L2 recebido e cria um novo para o próximo enlace.',
      },
      {
        letter: 'E',
        text: 'O endereço MAC de origem do último enlace pertence à interface de saída de R2.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Afirmação correta; no trecho R2-servidor B, o quadro sai com o MAC da interface de saída de R2.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Os endereços MAC de origem e destino mudam a cada segmento atravessado por um roteador. Apenas os endereços IP (origem e destino) permanecem inalterados ponta a ponta na ausência de NAT.',
  },
];
