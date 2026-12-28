import type { CesgranrioQuestion } from '../../../types/course';

export const questoes17_5: CesgranrioQuestion[] = [
  {
    id: 'q17_5_1',
    topicTag: 'Comandos de Verificação em Hosts e no Cisco IOS',
    sectionId: 'mod17-sec5',
    difficulty: 'Fácil',
    statement:
      'Após conectar um novo cabo de rede em um roteador Cisco, o administrador deseja verificar rapidamente, em uma única tabela resumida, o endereço IP configurado e os estados de Camada 1 e Camada 2 de todas as interfaces.\n\nO comando do Cisco IOS mais indicado para essa verificação resumida é:',
    options: [
      {
        letter: 'A',
        text: 'show interfaces summary',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando show interfaces summary exibe estatísticas de fila e tráfego por interface, não os endereços IP e status L1/L2.',
      },
      {
        letter: 'B',
        text: 'show ip route connected',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando show ip route connected lista apenas redes diretamente conectadas ativas na tabela de roteamento, omitindo interfaces inativas.',
      },
      {
        letter: 'C',
        text: 'show cdp neighbors detail',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando show cdp neighbors detail lista dispositivos Cisco vizinhos diretamente conectados na Camada 2.',
      },
      {
        letter: 'D',
        text: 'show running-config all',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Exibe a configuração completa em RAM, mas não mostra o estado operacional em tempo real (up/down) de Camadas 1 e 2 em formato tabular.',
      },
      {
        letter: 'E',
        text: 'show ip interface brief',
      },
    ],
    correctLetter: 'E',
    justification:
      'O comando show ip interface brief apresenta um resumo tabular com cada interface, seu endereço IPv4 atribuído, o status físico (Camada 1) e o status do protocolo de linha (Camada 2).',
  },
  {
    id: 'q17_5_2',
    topicTag: 'Comandos de Verificação em Hosts e no Cisco IOS',
    sectionId: 'mod17-sec5',
    difficulty: 'Média',
    statement:
      'Ao assumir a manutenção de uma filial sem documentação física atualizada, o analista conectou-se via SSH ao roteador principal e precisa descobrir quais switches Cisco estão diretamente ligados às suas portas locais.\n\nO comando do Cisco IOS que permite identificar dispositivos Cisco vizinhos conectados diretamente na Camada 2 é:',
    options: [
      {
        letter: 'A',
        text: 'show ip route',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando show ip route exibe a tabela de roteamento de Camada 3, não os vizinhos físicos diretamente conectados via CDP.',
      },
      {
        letter: 'B',
        text: 'show cdp neighbors',
      },
      {
        letter: 'C',
        text: 'show interfaces',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Embora mostre estatísticas detalhadas e descrições manuais, show interfaces não descobre automaticamente modelos e portas de vizinhos.',
      },
      {
        letter: 'D',
        text: 'show startup-config',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Exibe apenas o arquivo de configuração salvo na NVRAM, sem consultar o estado dinâmico dos vizinhos conectados.',
      },
      {
        letter: 'E',
        text: 'show mac address-table',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Lista endereços MAC aprendidos por portas de switch, sem informar o nome do dispositivo, plataforma ou interface remota do vizinho.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O comando show cdp neighbors utiliza o protocolo Cisco Discovery Protocol (Camada 2) para exibir o identificador do dispositivo vizinho, a interface local, a capacidade, a plataforma e a porta remota conectada.',
  },
  {
    id: 'q17_5_3',
    topicTag: 'Comandos de Verificação em Hosts e no Cisco IOS',
    sectionId: 'mod17-sec5',
    difficulty: 'Média',
    statement:
      'Um técnico precisa auditar um roteador Cisco para confirmar a versão do IOS em execução, o tempo contínuo de atividade (uptime), a quantidade de memória instalada e o valor do registro de configuração.\n\nPara obter todas essas informações em uma única consulta na CLI, o comando adequado é:',
    options: [
      {
        letter: 'A',
        text: 'show ip interface brief',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Apresenta apenas o resumo de endereços IP e estado das interfaces, sem dados de hardware, memória ou uptime.',
      },
      {
        letter: 'B',
        text: 'show running-config',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Mostra a versão abreviada no topo e a configuração ativa, mas não informa uptime, memória disponível nem registro de configuração.',
      },
      {
        letter: 'C',
        text: 'show arp',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Exibe somente a tabela de resolução entre endereços IPv4 e endereços físicos MAC.',
      },
      {
        letter: 'D',
        text: 'show version',
      },
      {
        letter: 'E',
        text: 'show cdp neighbors detail',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Retorna informações detalhadas dos dispositivos vizinhos descobertos via CDP, e não o inventário completo do roteador local.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O comando show version exibe a imagem e a versão do Cisco IOS, o uptime do equipamento, o inventário de interfaces, o tamanho das memórias (RAM, NVRAM e Flash) e o valor do registro de configuração.',
  },
];
