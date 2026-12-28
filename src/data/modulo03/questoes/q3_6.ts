import type { CesgranrioQuestion } from '../../../types/course';

export const questoes3_6: CesgranrioQuestion[] = [
  {
    id: 'q3_6_1',
    topicTag: 'Acesso aos Dados: Endereçamento Camada 2 vs. Camada 3',
    sectionId: 'mod3-sec6',
    difficulty: 'Difícil',
    statement:
      'Um pacote IP sai do PC1 (192.168.1.110) com destino a um servidor web em uma rede remota (172.16.1.99), atravessando os roteadores R1 e R2.\n\nConsiderando o encapsulamento nas Camadas 3 e 2 ao longo de todos os saltos até o destino final, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Os endereços IP mudam a cada roteador atravessado, enquanto os endereços MAC permanecem fixos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte completamente o comportamento das Camadas 2 e 3.',
      },
      {
        letter: 'B',
        text: 'Tanto os endereços IP quanto os endereços MAC permanecem idênticos do PC1 ao servidor.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Os endereços MAC são de escopo local e mudam a cada salto.',
      },
      {
        letter: 'C',
        text: 'Tanto os endereços IP quanto os endereços MAC são substituídos em cada enlace atravessado.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Os endereços IP de origem e destino permanecem os mesmos de ponta a ponta.',
      },
      {
        letter: 'D',
        text: 'Os endereços IP permanecem fixos ponta a ponta, enquanto os endereços MAC mudam a cada salto.',
      },
      {
        letter: 'E',
        text: 'Apenas o IP de origem permanece fixo, pois o IP de destino muda pelos endereços de R1 e R2.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Tanto o IP de origem quanto o IP de destino permanecem inalterados.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Os endereços IP (Camada 3) permanecem fixos da origem ao destino final; os endereços MAC (Camada 2) são reescritos a cada salto entre redes.',
  },
  {
    id: 'q3_6_2',
    topicTag: 'Acesso aos Dados: Endereçamento Camada 2 vs. Camada 3',
    sectionId: 'mod3-sec6',
    difficulty: 'Média',
    statement:
      'O PC1 (192.168.1.110/24) precisa enviar dados para um servidor web localizado em outra rede (172.16.1.99/24).\n\nNo cabeçalho do primeiro quadro Ethernet gerado pelo PC1, qual endereço MAC de destino será utilizado?',
    options: [
      {
        letter: 'A',
        text: 'O endereço MAC da interface do seu Gateway Padrão (roteador local).',
      },
      {
        letter: 'B',
        text: 'O endereço MAC da placa de rede do servidor remoto 172.16.1.99.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O MAC do destino final só é usado quando ambos estão na mesma rede local.',
      },
      {
        letter: 'C',
        text: 'O próprio endereço MAC do PC1 repetido na origem e no destino.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O quadro precisa ser endereçado ao próximo salto (gateway), não a si mesmo.',
      },
      {
        letter: 'D',
        text: 'Nenhum endereço MAC, pois comunicações remotas usam apenas IP.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Todo quadro Ethernet na LAN exige MAC de origem e destino para trafegar.',
      },
      {
        letter: 'E',
        text: 'O endereço MAC do segundo roteador (R2) diretamente.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O PC1 só alcança dispositivos do seu segmento local (R1/gateway), não R2 diretamente.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Ao identificar que o destino está em rede remota, o host endereça o quadro de Camada 2 ao MAC da interface do seu Gateway Padrão.',
  },
  {
    id: 'q3_6_3',
    topicTag: 'Acesso aos Dados: Endereçamento Camada 2 vs. Camada 3',
    sectionId: 'mod3-sec6',
    difficulty: 'Fácil',
    statement:
      'Um endereço IP é dividido em duas partes: a porção mais à esquerda (comum a todos os dispositivos da mesma rede) e a porção restante (única para cada equipamento).\n\nEm **IPv4** e **IPv6**, respectivamente, essas duas partes são denominadas:',
    options: [
      {
        letter: 'A',
        text: 'Endereço MAC e NIC (IPv4); Prefixo e Quadro Ethernet (IPv6).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Mistura conceitos de Camada 2 (MAC/Quadro) com Camada 3.',
      },
      {
        letter: 'B',
        text: 'Porção de Host e Porção de Rede (IPv4); ID da Interface e Prefixo (IPv6).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Inverte a ordem esquerda/direita das porções.',
      },
      {
        letter: 'C',
        text: 'Porção de Rede e Porção de Host (IPv4); Prefixo e ID da Interface (IPv6).',
      },
      {
        letter: 'D',
        text: 'Gateway Padrão e Máscara (IPv4); Segmento TCP e Pacote IP (IPv6).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Confunde nomenclatura do endereço com parâmetros auxiliares e PDUs.',
      },
      {
        letter: 'E',
        text: 'Prefixo Lógico e Porta (IPv4); Sub-rede e Socket de Rede (IPv6).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Porta e socket pertencem à Camada 4 (Transporte), não à estrutura do IP.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No IPv4 as partes são Porção de Rede e Porção de Host; no IPv6 são denominadas Prefixo e ID da Interface.',
  },
];
