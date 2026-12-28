import type { CesgranrioQuestion } from '../../../types/course';

export const questoes7_5: CesgranrioQuestion[] = [
  {
    id: 'q7_5_1',
    topicTag: 'Duplex, Velocidade e Auto-MDIX',
    sectionId: 'mod7-sec5',
    difficulty: 'Fácil',
    statement:
      'Na interconexão entre portas de um switch Ethernet moderno e estações de trabalho corporativas em cabos par trançado dedicados, o modo de operação full-duplex é o padrão desejável.\n\nA principal característica que diferencia full-duplex de half-duplex é:',
    options: [
      {
        letter: 'A',
        text: 'Comunicação unidirecional fixa com necessidade obrigatória de CSMA/CD.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Ambos os modos são bidirecionais (não unidirecionais), e o full-duplex dispensa o CSMA/CD.',
      },
      {
        letter: 'B',
        text: 'Comunicação bidirecional alternada sujeita a colisões no enlace dedicado.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Essa definição refere-se ao modo half-duplex, típico de hubs legados, e não ao full-duplex.',
      },
      {
        letter: 'C',
        text: 'Uso exclusivo de enlaces de fibra óptica e impossibilidade em par trançado.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O modo full-duplex opera normalmente sobre cabos par trançado (UTP/STP), além de fibra óptica.',
      },
      {
        letter: 'D',
        text: 'Redução da taxa nominal do enlace à metade para evitar perda de quadros.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O full-duplex aproveita integralmente a largura de banda em ambos os sentidos de forma simultânea.',
      },
      {
        letter: 'E',
        text: 'Comunicação bidirecional simultânea sem colisões no enlace ponto a ponto.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Full-duplex permite envio e recebimento simultâneos no enlace ponto a ponto dedicado, eliminando colisões e dispensando CSMA/CD. Half-duplex é bidirecional alternado e sujeito a colisões.',
  },
  {
    id: 'q7_5_2',
    topicTag: 'Duplex, Velocidade e Auto-MDIX',
    sectionId: 'mod7-sec5',
    difficulty: 'Média',
    statement:
      'Após a troca de um servidor de aplicação conectado a um switch gerenciável, a equipe relatou link ativo (up/up), porém com vazão extremamente baixa e aumento contínuo de colisões tardias.\n\nA causa operacional mais provável e a correção correta são:',
    options: [
      {
        letter: 'A',
        text: 'Duplex mismatch por uma ponta em full fixo e outra em auto; alinhar ambas em auto ou no mesmo modo fixo.',
      },
      {
        letter: 'B',
        text: 'Ativação do Auto-MDIX na porta do switch; executar no mdix auto para restabelecer o full-duplex.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O Auto-MDIX trata apenas do ajuste dos pares de cabo (direto/crossover), não causando colisões tardias por mismatch.',
      },
      {
        letter: 'C',
        text: 'Tabela CAM cheia no servidor; limpar o cache com clear mac address-table dynamic na placa de rede.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Servidores não mantêm tabela CAM de switch, e o comando citado pertence ao Cisco IOS.',
      },
      {
        letter: 'D',
        text: 'Uso de velocidade 1000 Mbps em ambas as pontas; reduzir obrigatoriamente para 10 Mbps half-duplex.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Operar em 1000/full em ambas as pontas é válido; reduzir para 10/half degrada ainda mais a rede.',
      },
      {
        letter: 'E',
        text: 'Falta de cabo crossover entre switch e servidor; substituir o cabo direto mesmo com Auto-MDIX ativo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A conexão entre switch e servidor (dispositivos diferentes) usa cabo direto tradicionalmente, e Auto-MDIX aceita ambos.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Quando um lado é fixado em full-duplex e o outro permanece em autonegociação, o lado em auto detecta a velocidade mas assume half-duplex por fallback, gerando duplex mismatch, colisões tardias e lentidão severa.',
  },
  {
    id: 'q7_5_3',
    topicTag: 'Duplex, Velocidade e Auto-MDIX',
    sectionId: 'mod7-sec5',
    difficulty: 'Média',
    statement:
      'Em um laboratório de testes com switches Cisco IOS modernos, um analista precisou desativar temporariamente a detecção automática de cabo direto ou crossover em uma interface FastEthernet.\n\nO recurso envolvido e o comando de interface Cisco IOS que desabilita essa função são:',
    options: [
      {
        letter: 'A',
        text: 'Autonegociação, desativada com o comando no speed auto.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando speed auto refere-se apenas à negociação de taxa de transmissão, não ao ajuste automático de pinagem do cabo.',
      },
      {
        letter: 'B',
        text: 'CSMA/CD, desativado com o comando no duplex full.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O CSMA/CD é mecanismo de controle de acesso ao meio em half-duplex, sem relação com detecção de cabo crossover.',
      },
      {
        letter: 'C',
        text: 'Auto-MDIX, desativado com o comando no mdix auto.',
      },
      {
        letter: 'D',
        text: 'Auto-MDIX, desativado com o comando mdix disable.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'A sintaxe correta no Cisco IOS para negar o recurso habilitado por padrão utiliza o prefixo no: no mdix auto.',
      },
      {
        letter: 'E',
        text: 'Auto-MDIX, que só atua em portas de fibra óptica monomodo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O Auto-MDIX é um recurso aplicado a interfaces metálicas de par trançado Ethernet para dispensar a escolha manual de cabo direto ou crossover.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O Auto-MDIX detecta automaticamente se o cabo Ethernet conectado é direto ou crossover e ajusta os pares de transmissão e recepção da porta. No Cisco IOS, ele é habilitado por padrão e desativado na interface com o comando no mdix auto.',
  },
];
