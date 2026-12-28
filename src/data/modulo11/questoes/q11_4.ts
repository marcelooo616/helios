import type { CesgranrioQuestion } from '../../../types/course';

export const questoes11_4: CesgranrioQuestion[] = [
  {
    id: 'q11_4_1',
    topicTag: 'Segmentação de Rede e Domínios de Broadcast',
    sectionId: 'mod11-sec4',
    difficulty: 'Fácil',
    statement:
      'Uma planta industrial possui três switches de 24 portas em uma única VLAN padrão interligados a três interfaces GigabitEthernet distintas de um roteador de núcleo.\n\nConsiderando o comportamento padrão desses equipamentos, o total de domínios de broadcast criados pelas três interfaces ativas do roteador é:',
    options: [
      {
        letter: 'A',
        text: '1 domínio de broadcast unificado entre todas as redes.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Roteadores não propagam broadcasts entre interfaces diferentes, impedindo um domínio único.',
      },
      {
        letter: 'B',
        text: '72 domínios de broadcast, um por porta de switch.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Confunde domínio de broadcast com domínio de colisão; cada porta de switch separa apenas colisão.',
      },
      {
        letter: 'C',
        text: '24 domínios de broadcast divididos entre as portas.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          '24 representa a quantidade de portas de um único switch, não o número de interfaces roteadas.',
      },
      {
        letter: 'D',
        text: '3 domínios de broadcast, um por interface do roteador.',
      },
      {
        letter: 'E',
        text: '6 domínios de broadcast somando switches e roteador.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Switches na VLAN padrão não criam domínios de broadcast adicionais; apenas as 3 interfaces do roteador o fazem.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Cada interface de roteador (Camada 3) encerra e delimita um domínio de broadcast independente. Como os três switches estão conectados a três interfaces distintas do roteador, existem exatamente 3 domínios de broadcast.',
  },
  {
    id: 'q11_4_2',
    topicTag: 'Segmentação de Rede e Domínios de Broadcast',
    sectionId: 'mod11-sec4',
    difficulty: 'Média',
    statement:
      'Na rede 172.16.0.0/16 com 400 usuários no mesmo domínio de broadcast, detectou-se excesso de pacotes ARP e tempestade de broadcast.\n\nA ação mais adequada e os benefícios ao segmentar o ambiente em duas sub-redes de 200 usuários são:',
    options: [
      {
        letter: 'A',
        text: 'Separar por roteador ou VLANs, reduzindo tráfego e isolando falhas.',
      },
      {
        letter: 'B',
        text: 'Substituir switches por hubs, aumentando a largura de banda útil.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Hubs criam um único domínio de colisão compartilhado e agravam drasticamente a degradação da rede.',
      },
      {
        letter: 'C',
        text: 'Manter a mesma LAN e dobrar o tempo de concessão do servidor DHCP.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Aumentar lease reduz parcialmente tráfego DHCP, mas não reduz o domínio de broadcast nem o ARP.',
      },
      {
        letter: 'D',
        text: 'Desabilitar o protocolo ARP nos hosts para eliminar pacotes locais.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Sem ARP a resolução dinâmica IPv4 para MAC falha na LAN Ethernet, inviabilizando a comunicação.',
      },
      {
        letter: 'E',
        text: 'Interligar os andares com switch L2 único mantendo a VLAN nativa.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Manter todos os usuários na mesma VLAN em Camada 2 preserva o mesmo domínio de broadcast extenso.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Segmentar a rede em sub-redes menores delimitadas por roteador ou VLANs com roteamento inter-VLAN reduz o alcance e o volume de broadcasts, melhora o desempenho, facilita políticas de segurança (ACLs) e contém falhas ou tráfego anômalo.',
  },
  {
    id: 'q11_4_3',
    topicTag: 'Segmentação de Rede e Domínios de Broadcast',
    sectionId: 'mod11-sec4',
    difficulty: 'Média',
    statement:
      'Um switch de acesso Camada 2 recebe na porta FastEthernet0/5 um quadro Ethernet contendo um pacote de broadcast IPv4 enviado por um host que executa resolução ARP.\n\nDesconsiderando filtros especiais e supondo todas as portas na mesma VLAN, o comportamento padrão do switch será:',
    options: [
      {
        letter: 'A',
        text: 'Descartar o quadro imediatamente para impedir tempestade local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Switches L2 não descartam broadcasts válidos; apenas roteadores bloqueiam sua propagação entre redes.',
      },
      {
        letter: 'B',
        text: 'Encaminhar o quadro apenas para o endereço MAC do gateway padrão.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Um quadro de broadcast (FF-FF-FF-FF-FF-FF) não pode ser restringido apenas ao MAC do gateway pelo switch.',
      },
      {
        letter: 'C',
        text: 'Inundar o quadro em todas as portas da VLAN, exceto a Fa0/5.',
      },
      {
        letter: 'D',
        text: 'Reenviar o quadro por todas as portas, incluindo a porta Fa0/5.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Switches nunca reenviam um quadro recebido de volta pela mesma porta de entrada (split horizon L2).',
      },
      {
        letter: 'E',
        text: 'Traduzir o endereço de destino para o grupo multicast 224.0.0.1.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Switches de Camada 2 não modificam cabeçalhos IPv4 nem convertem broadcast em multicast.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Por operar na Camada 2, o switch inunda (flood) todo quadro broadcast e multicast desconhecido em todas as demais portas ativas pertencentes à mesma VLAN, exceto na porta pela qual o quadro entrou.',
  },
];
