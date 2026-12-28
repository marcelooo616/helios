import type { CesgranrioQuestion } from '../../../types/course';

export const questoes8_5: CesgranrioQuestion[] = [
  {
    id: 'q8_5_1',
    topicTag: 'Processo de Roteamento e Encaminhamento entre Roteadores',
    sectionId: 'mod8-sec5',
    difficulty: 'Média',
    statement:
      'Um pacote é enviado de PC1 (192.168.10.10) para PC2 (10.1.1.10), atravessando dois roteadores (R1 e R2) em uma rede corporativa sem uso de NAT.\n\nNo enlace entre R1 e R2, os endereços presentes no quadro transmitido serão:',
    options: [
      {
        letter: 'A',
        text: 'IP de origem R1, IP de destino R2, MAC de origem PC1 e MAC de destino PC2.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte completamente o comportamento das camadas 2 e 3 durante o roteamento sem NAT.',
      },
      {
        letter: 'B',
        text: 'IP de origem PC1, IP de destino PC2, MAC de origem R1 e MAC de destino R2.',
      },
      {
        letter: 'C',
        text: 'IP de origem PC1, IP de destino R2, MAC de origem R1 e MAC de destino PC2.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta IP de origem e MAC de origem, mas troca incorretamente o IP de destino e o MAC de destino.',
      },
      {
        letter: 'D',
        text: 'IP de origem R1, IP de destino PC2, MAC de origem R1 e MAC de destino R2.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'O IP de origem não é substituído pelo IP de R1 em um roteamento tradicional sem NAT.',
      },
      {
        letter: 'E',
        text: 'IP de origem PC1, IP de destino PC2, MAC de origem PC1 e MAC de destino PC2.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Os endereços MAC não atravessam roteadores; são reescritos a cada salto de camada 2.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Sem NAT, os endereços IP de origem (PC1) e destino (PC2) permanecem inalterados ponta a ponta. Já os endereços MAC são reescritos a cada enlace: entre R1 e R2, o MAC de origem é o da interface de saída de R1 e o MAC de destino é o da interface de entrada de R2.',
  },
  {
    id: 'q8_5_2',
    topicTag: 'Processo de Roteamento e Encaminhamento entre Roteadores',
    sectionId: 'mod8-sec5',
    difficulty: 'Difícil',
    statement:
      'Um roteador recebe um pacote IPv4 destinado ao endereço 172.16.0.10 e encontra quatro entradas válidas em sua tabela de roteamento.\n\nConsidere as entradas abaixo.\n\nRota I — 172.16.0.0/12\nRota II — 172.16.0.0/18\nRota III — 172.16.0.0/26\nRota IV — 0.0.0.0/0\n\nAplicando o critério padrão de decisão de roteamento IP, o roteador encaminhará o pacote pela:',
    options: [
      {
        letter: 'A',
        text: 'Rota IV, pois a rota padrão tem prioridade absoluta na tabela.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A rota padrão (0.0.0.0/0) é sempre o último recurso, usada apenas se nenhuma rota mais específica corresponder.',
      },
      {
        letter: 'B',
        text: 'Rota I, pois abrange o maior conjunto de endereços da sub-rede.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Escolhe a rota menos específica (/12); o roteador seleciona exatamente o oposto (maior prefixo).',
      },
      {
        letter: 'C',
        text: 'Rota II, pois representa o comprimento intermediário entre as rotas.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Não existe critério de escolha por comprimento mediano de máscara na tabela de roteamento.',
      },
      {
        letter: 'D',
        text: 'Rota I e Rota III em balanceamento automático de carga igual.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Balanceamento de carga ocorre entre rotas de mesmo prefixo e mesma métrica, não com máscaras distintas.',
      },
      {
        letter: 'E',
        text: 'Rota III, pois possui a máscara de sub-rede mais longa correspondente.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O critério de seleção na tabela de roteamento é o Longest Prefix Match (correspondência mais longa): entre todas as rotas que incluem 172.16.0.10, a rota /26 tem 26 bits correspondentes, sendo mais específica que /18, /12 e /0.',
  },
  {
    id: 'q8_5_3',
    topicTag: 'Processo de Roteamento e Encaminhamento entre Roteadores',
    sectionId: 'mod8-sec5',
    difficulty: 'Média',
    statement:
      'Ao receber um quadro Ethernet destinado à sua própria interface LAN contendo um pacote IPv4 para uma rede remota, um roteador executa uma sequência fixa de operações.\n\nSobre o processamento realizado pelo roteador nesse salto, é **INCORRETA** a afirmação:',
    options: [
      {
        letter: 'A',
        text: 'Remove o cabeçalho e o trailer Ethernet do quadro recebido.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta sobre desencapsulamento L2; o enunciado pede a afirmação incorreta.',
      },
      {
        letter: 'B',
        text: 'Consulta a tabela de roteamento usando o IPv4 de destino.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Afirmação correta sobre a decisão de encaminhamento; não corresponde à exceção pedida.',
      },
      {
        letter: 'C',
        text: 'Mantém intacto o mesmo quadro Ethernet original até o destino final.',
      },
      {
        letter: 'D',
        text: 'Decrementa o campo TTL em um e recalcula o checksum do cabeçalho.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Afirmação correta para roteadores encaminhando pacotes IPv4; não é a incorreta.',
      },
      {
        letter: 'E',
        text: 'Encapsula o pacote em novo quadro com novos endereços MAC.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Afirmação correta sobre reencapsulamento L2 para o próximo salto.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Um quadro Ethernet nunca é mantido intacto através de um roteador. O roteador desencapsula o quadro antigo, inspeciona o pacote IP, decrementa o TTL e cria um novo quadro Ethernet (novo cabeçalho MAC e novo FCS) para cada enlace de saída.',
  },
];
