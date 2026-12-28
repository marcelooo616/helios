import type { CesgranrioQuestion } from '../../../types/course';

export const questoes17_1: CesgranrioQuestion[] = [
  {
    id: 'q17_1_1',
    topicTag: 'Dispositivos, Topologia, Endereçamento e Redundância em Redes Pequenas',
    sectionId: 'mod17-sec1',
    difficulty: 'Fácil',
    statement:
      'Uma empresa de contabilidade com 35 funcionários está projetando sua nova rede local e precisa selecionar switches e um roteador de borda adequados ao orçamento e ao crescimento previsto para os próximos anos.\n\nEntre os fatores essenciais na seleção de dispositivos para uma rede pequena, destacam-se:',
    options: [
      {
        letter: 'A',
        text: 'custo, velocidade e tipos de portas, expansibilidade e recursos do sistema operacional.',
      },
      {
        letter: 'B',
        text: 'fabricante exclusivo de cabos, tensão elétrica da sala e quantidade de racks disponíveis.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Embora infraestrutura física importe na instalação, esses não são os quatro fatores técnicos centrais de seleção de dispositivos de rede.',
      },
      {
        letter: 'C',
        text: 'apenas o menor preço unitário, pois redes pequenas dispensam recursos de expansão futura.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Priorizar apenas o menor preço ignora expansibilidade, tipos de portas e recursos do sistema operacional necessários ao crescimento.',
      },
      {
        letter: 'D',
        text: 'somente o número de portas RJ-45, uma vez que switches de acesso não executam sistema operacional.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O número de portas é relevante, mas switches gerenciáveis executam sistema operacional com recursos como VLANs, segurança e QoS.',
      },
      {
        letter: 'E',
        text: 'quantidade de servidores de domínio, política de senhas locais e marca das estações clientes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses elementos dizem respeito à administração de sistemas e hosts finais, não aos critérios de seleção de switches e roteadores.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Na seleção de dispositivos para redes pequenas, o administrador deve avaliar custo, velocidade e tipos de portas/interfaces, capacidade de expansão (modularidade e densidade de portas) e recursos/serviços oferecidos pelo sistema operacional.',
  },
  {
    id: 'q17_1_2',
    topicTag: 'Dispositivos, Topologia, Endereçamento e Redundância em Redes Pequenas',
    sectionId: 'mod17-sec1',
    difficulty: 'Média',
    statement:
      'Durante a implantação da rede de uma filial, o analista decidiu estruturar a sub-rede 192.168.10.0/24 reservando faixas distintas para servidores, periféricos, dispositivos intermediários e estações de usuários, registrando tudo em documentação.\n\nO principal benefício operacional de manter um esquema de endereçamento IP planejado por tipo de dispositivo é:',
    options: [
      {
        letter: 'A',
        text: 'dispensar o uso de máscaras de sub-rede e gateway padrão nas interfaces dos hosts finais.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Todo host IPv4 continua exigindo máscara de sub-rede e gateway padrão para comunicação fora da rede local.',
      },
      {
        letter: 'B',
        text: 'eliminar a necessidade de atribuir endereços IP a switches gerenciáveis e access points.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Dispositivos intermediários como switches gerenciáveis e access points também devem constar no esquema de endereçamento para gestão remota.',
      },
      {
        letter: 'C',
        text: 'facilitar a identificação de equipamentos e agilizar o diagnóstico durante rotinas de troubleshooting.',
      },
      {
        letter: 'D',
        text: 'permitir que dois servidores críticos compartilhem simultaneamente o mesmo endereço IPv4 unicast.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Cada dispositivo na rede deve possuir um endereço IP único e exclusivo; IPs duplicados causam falhas graves de conectividade.',
      },
      {
        letter: 'E',
        text: 'substituir integralmente o serviço de DNS na resolução de nomes externos da internet.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O esquema facilita a leitura humana na LAN, mas não substitui o protocolo DNS para resolução de nomes de domínio.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Um esquema de endereçamento IP planejado e documentado por categoria de dispositivo (hosts, servidores, periféricos e intermediários) torna a identificação imediata e reduz drasticamente o tempo de solução de problemas.',
  },
  {
    id: 'q17_1_3',
    topicTag: 'Dispositivos, Topologia, Endereçamento e Redundância em Redes Pequenas',
    sectionId: 'mod17-sec1',
    difficulty: 'Média',
    statement:
      'Uma clínica médica de pequeno porte depende de seu prontuário eletrônico em nuvem e não pode interromper o atendimento caso ocorra falha física em seu enlace com a internet ou no equipamento de borda.\n\nPara eliminar pontos únicos de falha e minimizar o tempo de inatividade, o projeto de redundância deve contemplar:',
    options: [
      {
        letter: 'A',
        text: 'um único roteador de borda com duas senhas administrativas distintas para acesso remoto.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Credenciais adicionais não previnem falha física do equipamento nem garantem continuidade do enlace WAN.',
      },
      {
        letter: 'B',
        text: 'a substituição do link DSL por um switch não gerenciável de maior número de portas.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Um switch de acesso não substitui o roteador nem o enlace WAN com a operadora de telecomunicações.',
      },
      {
        letter: 'C',
        text: 'o bloqueio do protocolo DHCP para evitar alterações automáticas de endereços IP internos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Desativar o DHCP não cria redundância física de hardware nem protege contra queda de enlace externo.',
      },
      {
        letter: 'D',
        text: 'a concentração de todos os servidores críticos em uma única porta Gigabit do switch principal.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Concentrar servidores em um único ponto cria exatamente um ponto único de falha, o oposto de redundância.',
      },
      {
        letter: 'E',
        text: 'equipamentos duplicados em áreas críticas e links WAN redundantes de operadoras distintas.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A redundância no design de rede elimina pontos únicos de falha por meio da instalação de equipamentos duplicados e do provisionamento de links redundantes (preferencialmente de operadoras diferentes) para áreas críticas.',
  },
];
