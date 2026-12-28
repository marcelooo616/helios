import type { CesgranrioQuestion } from '../../../types/course';

export const questoes8_1: CesgranrioQuestion[] = [
  {
    id: 'q8_1_1',
    topicTag: 'Características e Operações da Camada de Rede',
    sectionId: 'mod8-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante o treinamento de novos analistas de infraestrutura, o instrutor descreve o funcionamento básico do protocolo IP na camada de rede.\n\nAssinale a alternativa que apresenta corretamente as três características estruturais do protocolo IP.',
    options: [
      {
        letter: 'A',
        text: 'Orientado a conexão, confiável e dependente do meio físico utilizado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Atribui ao IP as propriedades opostas, aproximando-o indevidamente do comportamento do TCP.',
      },
      {
        letter: 'B',
        text: 'Sem conexão, entrega de melhor esforço e independente do meio físico.',
      },
      {
        letter: 'C',
        text: 'Sem conexão, entrega garantida e dependente da fibra óptica local.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta que é sem conexão, mas erra ao afirmar entrega garantida e dependência de um meio específico.',
      },
      {
        letter: 'D',
        text: 'Orientado a conexão, melhor esforço e independente do enlace físico.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta melhor esforço e independência de meio, mas o IP não estabelece conexão prévia.',
      },
      {
        letter: 'E',
        text: 'Sem conexão, retransmissão automática e independente do enlace físico.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O IP não possui mecanismo próprio de retransmissão; isso fica a cargo das camadas superiores.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Projetado para operar com baixa sobrecarga, o protocolo IP (tanto IPv4 quanto IPv6) é sem conexão (connectionless), realiza entrega de melhor esforço (best effort / não confiável) e é independente do meio físico.',
  },
  {
    id: 'q8_1_2',
    topicTag: 'Características e Operações da Camada de Rede',
    sectionId: 'mod8-sec1',
    difficulty: 'Média',
    statement:
      'Um analista monitora uma sessão HTTP entre um cliente corporativo e um servidor remoto, passando por três roteadores sem uso de NAT.\n\nConsiderando as propriedades do encapsulamento IP, é **INCORRETA** a afirmação:',
    options: [
      {
        letter: 'A',
        text: 'A camada de rede encapsula o segmento TCP adicionando um cabeçalho IP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta sobre o encapsulamento L3; a questão exige identificar a exceção incorreta.',
      },
      {
        letter: 'B',
        text: 'O endereço IP de origem permanece igual do cliente até o servidor final.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Afirmação correta em trânsito sem NAT; a questão solicita a afirmação incorreta.',
      },
      {
        letter: 'C',
        text: 'A confiabilidade e ordenação dos dados ficam sob responsabilidade do TCP.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Descreve corretamente a delegação de confiabilidade à camada de transporte.',
      },
      {
        letter: 'D',
        text: 'O protocolo IP realiza um aperto de mão prévio antes de enviar pacotes.',
      },
      {
        letter: 'E',
        text: 'O endereço IP de destino permanece inalterado durante todo o percurso.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Afirmação verdadeira em roteamento sem NAT; não é a exceção procurada pelo enunciado.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O IP é um protocolo sem conexão (connectionless) e não realiza handshake nem negociação prévia com o destino antes de encaminhar pacotes; essa função pertence ao TCP na camada de transporte.',
  },
  {
    id: 'q8_1_3',
    topicTag: 'Características e Operações da Camada de Rede',
    sectionId: 'mod8-sec1',
    difficulty: 'Difícil',
    statement:
      'Em uma interconexão entre redes heterogêneas, um roteador de borda recebe um pacote com tamanho superior à MTU da interface de saída.\n\nAnalise as afirmações sobre MTU e fragmentação na camada de rede.\n\nI — A MTU é informada à camada de rede pela camada de enlace.\nII — Roteadores intermediários podem fragmentar pacotes IPv4 acima da MTU.\nIII — Roteadores intermediários também fragmentam pacotes IPv6 acima da MTU.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I e II, apenas.',
      },
      {
        letter: 'B',
        text: 'I e III, apenas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte o suporte à fragmentação entre versões: o IPv6 proíbe fragmentação por roteadores intermediários.',
      },
      {
        letter: 'C',
        text: 'II e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Desconsidera que a MTU provém da camada de enlace e inclui incorretamente fragmentação intermediária no IPv6.',
      },
      {
        letter: 'D',
        text: 'I, II e III.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Generaliza para o IPv6 a fragmentação em roteadores intermediários, recurso existente apenas no IPv4.',
      },
      {
        letter: 'E',
        text: 'II, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Ignora o item I, que descreve corretamente a origem da informação de MTU na camada de enlace.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Os itens I e II estão corretos: a camada de rede recebe a MTU da camada de enlace e, no IPv4, roteadores podem fragmentar pacotes maiores que a MTU. O item III é falso porque roteadores IPv6 não fragmentam pacotes em trânsito.',
  },
];
