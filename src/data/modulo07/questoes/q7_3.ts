import type { CesgranrioQuestion } from '../../../types/course';

export const questoes7_3: CesgranrioQuestion[] = [
  {
    id: 'q7_3_1',
    topicTag: 'Tabela de Endereços MAC e Encaminhamento',
    sectionId: 'mod7-sec3',
    difficulty: 'Fácil',
    statement:
      'Um novo switch Ethernet acabou de ser energizado e sua tabela de endereços MAC (CAM) encontra-se completamente vazia.\n\nNo primeiro quadro recebido em uma porta de acesso, o switch constrói a tabela e decide o encaminhamento examinando, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'MAC de destino para aprender e MAC de origem para encaminhar.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os campos estão invertidos: o switch aprende pelo MAC de origem e encaminha consultando o MAC de destino.',
      },
      {
        letter: 'B',
        text: 'IP de origem para aprender e IP de destino para encaminhar.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Switches de Camada 2 operam sobre endereços MAC, não sobre endereços IP (Camada 3).',
      },
      {
        letter: 'C',
        text: 'MAC de origem para ambas as decisões de aprendizagem e filtragem.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O MAC de origem serve apenas para registrar ou atualizar a localização do remetente; o destino é obrigatório para encaminhar.',
      },
      {
        letter: 'D',
        text: 'MAC de origem para aprender e MAC de destino para encaminhar.',
      },
      {
        letter: 'E',
        text: 'Número da porta de saída para aprender e EtherType para encaminhar.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A tabela CAM associa MAC à porta de entrada (não de saída), e o EtherType identifica o protocolo de camada superior.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Em cada quadro recebido, o switch realiza duas etapas sequenciais: aprende a porta associada ao MAC de origem e decide o encaminhamento ou inundação consultando o MAC de destino na tabela CAM.',
  },
  {
    id: 'q7_3_2',
    topicTag: 'Tabela de Endereços MAC e Encaminhamento',
    sectionId: 'mod7-sec3',
    difficulty: 'Média',
    statement:
      'Em um switch Cisco Catalyst de 24 portas pertencentes à VLAN 1, o Host A envia um quadro unicast para o Host B. A tabela CAM já contém o MAC do Host A associado à porta Fa0/1, mas ainda não possui registro para o MAC do Host B.\n\nO comportamento exato do switch diante desse quadro é:',
    options: [
      {
        letter: 'A',
        text: 'Renovar o timer da entrada do Host A e inundar o quadro em todas as portas da VLAN 1, exceto Fa0/1.',
      },
      {
        letter: 'B',
        text: 'Descartar o quadro imediatamente até que o Host B envie um broadcast ARP pela rede.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Switches não descartam quadros unicast desconhecidos; eles os inundam para garantir que o destino os receba.',
      },
      {
        letter: 'C',
        text: 'Inundar o quadro em todas as portas ativas da VLAN 1, incluindo a própria porta Fa0/1.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A inundação ocorre corretamente, mas um switch nunca devolve o quadro pela mesma porta em que o recebeu.',
      },
      {
        letter: 'D',
        text: 'Remover a entrada do Host A da tabela e encaminhar o quadro apenas para o gateway padrão.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O switch renova a entrada do remetente em vez de removê-la, e não encaminha quadros L2 desconhecidos ao gateway.',
      },
      {
        letter: 'E',
        text: 'Adicionar o MAC do Host B na porta Fa0/1 e encerrar a operação sem enviar o quadro.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O switch só adiciona endereços observados como MAC de origem, nunca como MAC de destino.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Como o MAC de origem (Host A) já consta na porta Fa0/1, o switch renova seu temporizador (padrão de 5 minutos / 300 segundos). Como o destino é unicast desconhecido, ele inunda o quadro por todas as demais portas da VLAN 1, exceto Fa0/1.',
  },
  {
    id: 'q7_3_3',
    topicTag: 'Tabela de Endereços MAC e Encaminhamento',
    sectionId: 'mod7-sec3',
    difficulty: 'Difícil',
    statement:
      'Durante uma mudança física de estação de trabalho, o analista desconectou o Host D (MAC 0000.0000.000d) da porta Fa0/4 e conectou-o à porta Fa0/12 do mesmo switch Cisco IOS, mantendo o temporizador padrão de envelhecimento dinâmico.\n\nConsiderando o instante em que o Host D transmite seu primeiro quadro pela porta Fa0/12, assinale a opção correta sobre a tabela MAC:',
    options: [
      {
        letter: 'A',
        text: 'A entrada antiga em Fa0/4 é mantida intacta por 5 minutos, impedindo o tráfego para Fa0/12.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O switch não bloqueia a atualização até o término do timer; ele atualiza a associação imediatamente ao receber o MAC de origem em outra porta.',
      },
      {
        letter: 'B',
        text: 'O switch duplica o endereço MAC em Fa0/4 e Fa0/12 simultaneamente até o comando clear mac.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Um mesmo MAC na mesma VLAN não fica associado a duas portas ao mesmo tempo; a entrada mais recente substitui a anterior.',
      },
      {
        letter: 'C',
        text: 'O temporizador padrão de entradas dinâmicas no Cisco IOS é de 30 segundos antes da remoção.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O tempo de envelhecimento padrão na tabela MAC é de 5 minutos (300 segundos), e não de 30 segundos.',
      },
      {
        letter: 'D',
        text: 'A alteração só é registrada após consulta ao roteador ou ao servidor DHCP da sub-rede.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A aprendizagem da tabela CAM é um processo autônomo de Camada 2 no próprio switch, sem dependência de roteador ou DHCP.',
      },
      {
        letter: 'E',
        text: 'A entrada de 0000.0000.000d é substituída pela porta Fa0/12 com temporizador renovado para 300 segundos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Ao receber um MAC de origem já existente na tabela por uma porta diferente da armazenada, o switch substitui imediatamente o mapeamento pela nova porta (Fa0/12) e reinicia o temporizador padrão de 5 minutos (300 segundos).',
  },
];
