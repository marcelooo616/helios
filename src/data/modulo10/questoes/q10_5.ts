import type { CesgranrioQuestion } from '../../../types/course';

export const questoes10_5: CesgranrioQuestion[] = [
  {
    id: 'q10_5_1',
    topicTag: 'Gateway Padrão em Hosts e Switches Gerenciáveis',
    sectionId: 'mod10-sec5',
    difficulty: 'Fácil',
    statement:
      'O computador PC1 (192.168.10.10/24) precisa enviar pacotes ao PC3 na rede remota 192.168.11.10/24, usando o roteador R1 (G0/0/0 em 192.168.10.1/24).\n\nSobre o endereço do gateway padrão configurado no PC1, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Deve ser 192.168.10.1, pertencendo obrigatoriamente à mesma sub-rede do PC1.',
      },
      {
        letter: 'B',
        text: 'Deve ser 192.168.11.10, apontando diretamente para o IP de destino final.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O gateway padrão é o roteador local da própria sub-rede do host, e não o endereço remoto do servidor de destino.',
      },
      {
        letter: 'C',
        text: 'Deve ser 209.165.200.225, pois o tráfego sempre sai pela interface WAN do R1.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'A interface WAN está em outra sub-rede e não é diretamente alcançável pelo PC1 via ARP na rede local.',
      },
      {
        letter: 'D',
        text: 'Deve ser 192.168.10.10, correspondendo ao próprio endereço lógico do PC1.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Configurar o próprio IP como gateway impede o encaminhamento dos pacotes para o roteador local.',
      },
      {
        letter: 'E',
        text: 'Pode ficar em branco, pois o PC1 envia broadcast direto para alcançar o PC3.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Roteadores não encaminham broadcasts locais entre sub-redes; sem gateway padrão, destinos remotos ficam inacessíveis.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O gateway padrão de um host deve ser sempre o endereço IP da interface do roteador local conectada à mesma sub-rede do host — neste cenário, 192.168.10.1 (interface G0/0/0 do R1).',
  },
  {
    id: 'q10_5_2',
    topicTag: 'Gateway Padrão em Hosts e Switches Gerenciáveis',
    sectionId: 'mod10-sec5',
    difficulty: 'Média',
    statement:
      'O switch L2 S1 recebeu o IP 192.168.10.2/24 na SVI VLAN 1 e precisa aceitar gerenciamento SSH vindo da estação remota em 10.50.1.20/24.\n\nO comando exato e o modo CLI corretos para definir o gateway padrão no switch S1 são:',
    options: [
      {
        letter: 'A',
        text: 'ip default-gateway 192.168.10.1 dentro do modo config-if da interface vlan 1.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O comando ip default-gateway é configurado no modo de configuração global (config), não dentro de config-if.',
      },
      {
        letter: 'B',
        text: 'ip route 192.168.10.1 255.255.255.0 dentro do modo EXEC privilegiado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'ip route é comando de roteamento em roteadores (no modo global), e não é executado no modo privilegiado nem no switch L2.',
      },
      {
        letter: 'C',
        text: 'default-gateway 10.50.1.1 dentro do modo config-line das linhas VTY 0 4.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A sintaxe exige o prefixo ip, o modo é config global e o gateway deve estar na mesma sub-rede 192.168.10.0/24 do switch.',
      },
      {
        letter: 'D',
        text: 'ip default-gateway 10.50.1.20 dentro do modo de configuração global.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o comando e o modo, mas aponta para o IP da estação remota em vez do roteador local na sub-rede do switch.',
      },
      {
        letter: 'E',
        text: 'ip default-gateway 192.168.10.1 dentro do modo de configuração global.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Para switches gerenciáveis de Camada 2, o comando ip default-gateway <ip-do-roteador> é inserido no modo de configuração global, apontando para o endereço da interface do roteador na mesma sub-rede da SVI (192.168.10.1).',
  },
  {
    id: 'q10_5_3',
    topicTag: 'Gateway Padrão em Hosts e Switches Gerenciáveis',
    sectionId: 'mod10-sec5',
    difficulty: 'Média',
    statement:
      'Durante uma manutenção, o comando ip default-gateway foi removido acidentalmente de um switch de Camada 2 S1 cuja SVI VLAN 1 possui endereço 192.168.10.2/24.\n\nConsiderando o funcionamento de comutação e gerenciamento, o impacto imediato esperado é:',
    options: [
      {
        letter: 'A',
        text: 'Estações na mesma LAN param de trocar quadros Ethernet pelas portas do S1.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A comutação de Camada 2 entre portas da mesma VLAN utiliza apenas endereços MAC e independe de gateway padrão.',
      },
      {
        letter: 'B',
        text: 'Sessões SSH originadas na própria sub-rede 192.168.10.0/24 deixam de funcionar.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Acesso de gerenciamento dentro da mesma sub-rede da SVI não exige roteamento nem gateway padrão.',
      },
      {
        letter: 'C',
        text: 'O gerenciamento remoto do S1 a partir de outras sub-redes deixa de responder.',
      },
      {
        letter: 'D',
        text: 'O roteador R1 perde imediatamente a interface GigabitEthernet0/0/0 (down/down).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A ausência de gateway no switch não derruba o enlace físico nem o protocolo de linha no roteador conectado.',
      },
      {
        letter: 'E',
        text: 'Todas as configurações da NVRAM do switch são apagadas automaticamente.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Remover ip default-gateway altera apenas o encaminhamento L3 do plano de gerenciamento, sem apagar a NVRAM.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Um switch de Camada 2 não depende do gateway padrão para comutar quadros locais nem para gerenciamento vindo da mesma VLAN. Entretanto, sem ip default-gateway, ele não consegue devolver respostas para sessões de gerenciamento originadas em outras sub-redes.',
  },
];
