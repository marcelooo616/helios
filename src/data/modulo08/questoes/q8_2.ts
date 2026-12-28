import type { CesgranrioQuestion } from '../../../types/course';

export const questoes8_2: CesgranrioQuestion[] = [
  {
    id: 'q8_2_1',
    topicTag: 'Estrutura e Campos do Pacote IPv4',
    sectionId: 'mod8-sec2',
    difficulty: 'Média',
    statement:
      'Durante uma captura no Wireshark, um analista inspeciona um pacote IPv4 sem campos opcionais e observa os valores de TTL, Protocolo e IHL.\n\nO tamanho padrão desse cabeçalho IPv4 e a função do campo Protocolo são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '40 bytes e definir o número da porta TCP ou UDP de destino.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '40 bytes é o tamanho fixo do cabeçalho IPv6, e portas pertencem à camada de transporte.',
      },
      {
        letter: 'B',
        text: '20 bits e indicar a versão binária do protocolo de camada 3.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Troca bytes por bits e confunde o campo Protocolo com o campo Versão (4 bits).',
      },
      {
        letter: 'C',
        text: '32 bytes e armazenar o checksum completo da carga útil IPv4.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: '32 bytes não é o tamanho do cabeçalho IPv4 e o checksum protege apenas o cabeçalho.',
      },
      {
        letter: 'D',
        text: '20 bytes e indicar a MTU suportada pelo próximo enlace físico.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta os 20 bytes padrão, mas a MTU não é armazenada no campo Protocolo do IPv4.',
      },
      {
        letter: 'E',
        text: '20 bytes e identificar o protocolo de camada superior encapsulado.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Sem opções, o cabeçalho IPv4 ocupa exatamente 20 bytes (160 bits). O campo Protocolo (8 bits) identifica qual protocolo de camada superior está encapsulado no pacote (como ICMP = 1, TCP = 6 ou UDP = 17).',
  },
  {
    id: 'q8_2_2',
    topicTag: 'Estrutura e Campos do Pacote IPv4',
    sectionId: 'mod8-sec2',
    difficulty: 'Fácil',
    statement:
      'Em uma topologia corporativa com falha de roteamento, pacotes ficam circulando entre dois roteadores vizinhos até serem descartados.\n\nO campo do cabeçalho IPv4 responsável por impedir esse tráfego indefinido é o:',
    options: [
      {
        letter: 'A',
        text: 'DiffServ, incrementado em um a cada enlace atravessado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'DiffServ é usado para marcação de QoS e não sofre incremento a cada salto para evitar loops.',
      },
      {
        letter: 'B',
        text: 'Tamanho Total, reduzido pelo valor da MTU a cada salto.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Tamanho Total indica o comprimento do pacote em bytes, sem relação com prevenção de loops.',
      },
      {
        letter: 'C',
        text: 'TTL, decrementado em um a cada salto de roteador no trajeto.',
      },
      {
        letter: 'D',
        text: 'Header Checksum, zerado quando o destino fica inacessível.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Header Checksum verifica integridade do cabeçalho IPv4; não controla o tempo de vida do pacote.',
      },
      {
        letter: 'E',
        text: 'Fragment Offset, alterado para ordenar pacotes em loop.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Fragment Offset serve apenas para posicionar fragmentos durante a remontagem no destino.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O campo TTL (Time to Live) é decrementado em 1 por cada roteador atravessado. Quando um roteador decrementa o TTL para 0, o pacote é descartado, evitando loops infinitos na rede.',
  },
  {
    id: 'q8_2_3',
    topicTag: 'Estrutura e Campos do Pacote IPv4',
    sectionId: 'mod8-sec2',
    difficulty: 'Difícil',
    statement:
      'Um roteador Cisco recebe um pacote IPv4 com TTL igual a 1 destinado a uma rede remota situada a dois saltos de distância.\n\nSobre as ações imediatas executadas por esse roteador no cabeçalho IPv4, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Decrementa o TTL para zero e descarta o pacote por tempo expirado.',
      },
      {
        letter: 'B',
        text: 'Encaminha o pacote normalmente com TTL igual a zero ao próximo salto.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Pacotes cujo TTL atinge zero ao serem decrementados não são encaminhados; devem ser descartados.',
      },
      {
        letter: 'C',
        text: 'Recalcula o checksum do payload inteiro e reinicia o TTL para 64.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O roteador nunca reinicia o TTL para evitar loops, e o checksum IPv4 cobre apenas o cabeçalho.',
      },
      {
        letter: 'D',
        text: 'Mantém o TTL em um e fragmenta o pacote para acelerar o percurso.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Fragmentar não altera o TTL nem evita o decremento obrigatório realizado por cada roteador.',
      },
      {
        letter: 'E',
        text: 'Decrementa o TTL para dois e reencapsula o quadro para a próxima rede.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Troca o sinal da operação: o TTL é sempre subtraído em 1, nunca somado em 1.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Ao receber um pacote IPv4 destinado a outra rede com TTL = 1, o roteador decrementa o valor para 0 e descarta o pacote imediatamente, podendo enviar uma mensagem ICMP Time Exceeded à origem.',
  },
];
