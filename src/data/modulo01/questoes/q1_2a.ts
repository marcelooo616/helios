import type { CesgranrioQuestion } from '../../../types/course';

export const questoes1_2a: CesgranrioQuestion[] = [
  {
    id: 'm1-s2-q1',
    topicTag: 'Cliente-Servidor vs P2P',
    sectionId: 'mod1-sec2',
    difficulty: 'Fácil',
    statement:
      'Uma empresa em expansão precisa implantar um diretório centralizado (como Active Directory / Microsoft Entra ID) para auditar acessos, gerenciar permissões e aplicar políticas de segurança a centenas de estações.\n\nA arquitetura Ponto a Ponto (P2P) mostra-se inadequada para esse cenário porque',
    options: [
      {
        letter: 'A',
        text: 'exige servidores dedicados com hardware robusto e licenciamento complexo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A exigência de servidores dedicados caracteriza o modelo Cliente-Servidor, enquanto o P2P dispensa servidor dedicado.',
      },
      {
        letter: 'B',
        text: 'carece de administração centralizada, apresenta baixa segurança e não é escalável.',
      },
      {
        letter: 'C',
        text: 'impede que qualquer estação da rede atue como cliente ao solicitar arquivos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Em redes P2P, os dispositivos atuam simultaneamente como cliente e servidor.',
      },
      {
        letter: 'D',
        text: 'restringe a comunicação exclusivamente a enlaces de fibra óptica e roteadores.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A arquitetura lógica P2P independe exclusivamente de fibra óptica ou roteadores.',
      },
      {
        letter: 'E',
        text: 'oferece desempenho superior ao modelo corporativo quando há muitos usuários.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O modelo P2P possui desempenho inferior e não escala bem para médias e grandes empresas.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Na rede Ponto a Ponto (P2P), não há administração centralizada, a segurança é baixa, o desempenho é inferior e a arquitetura não é escalável, tornando-a inviável para médias e grandes empresas.',
  },
  {
    id: 'm1-s2-q2',
    topicTag: 'Dispositivos Intermediários',
    sectionId: 'mod1-sec2',
    difficulty: 'Média',
    statement:
      'No projeto de segmentação da rede de uma filial, o analista de infraestrutura precisa selecionar um dispositivo para conectar as estações dentro da mesma LAN e outro para interconectar redes diferentes decidindo o melhor caminho para os pacotes.\n\nEsses dispositivos correspondem, respectivamente, a',
    options: [
      {
        letter: 'A',
        text: 'Roteador (Camada 3) e Access Point (AP).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O Access Point fornece acesso sem fio à rede cabeada, não realizando roteamento entre redes distintas.',
      },
      {
        letter: 'B',
        text: 'Firewall dedicado e Switch LAN (Camada 2).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A função principal do Firewall é filtrar tráfego por regras de segurança, e a ordem exigida está invertida.',
      },
      {
        letter: 'C',
        text: 'Access Point (AP) e Switch LAN (Camada 2).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O Switch LAN conecta a mesma LAN, mas não decide o melhor caminho entre redes diferentes.',
      },
      {
        letter: 'D',
        text: 'Switch LAN (Camada 2) e Roteador (Camada 3).',
      },
      {
        letter: 'E',
        text: 'Roteador (Camada 3) e Switch LAN (Camada 2).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os papéis estão invertidos: o Switch LAN atua na mesma LAN e o Roteador interconecta redes diferentes.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O Switch LAN (Camada 2) conecta dispositivos dentro da mesma rede local, enquanto o Roteador (Camada 3) interconecta redes diferentes e decide o melhor caminho para os pacotes.',
  },
];
