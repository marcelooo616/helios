import type { CesgranrioQuestion } from '../../../types/course';

export const questoes17_3: CesgranrioQuestion[] = [
  {
    id: 'q17_3_1',
    topicTag: 'Escalabilidade para Redes Maiores e Análise de Protocolos',
    sectionId: 'mod17-sec3',
    difficulty: 'Fácil',
    statement:
      'Uma startup dobrou o número de colaboradores em seis meses e contratou um especialista para planejar o escalonamento ordenado de sua rede pequena para um ambiente corporativo maior.\n\nAntes de adquirir novos equipamentos, o administrador deve reunir quatro elementos essenciais, que incluem:',
    options: [
      {
        letter: 'A',
        text: 'troca imediata de todo o cabeamento, bloqueio de Wi-Fi, troca de ISP e desativação de logs.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Essas medidas são arbitrárias e não constituem os quatro pilares de planejamento de escalabilidade.',
      },
      {
        letter: 'B',
        text: 'apenas o orçamento anual de TI, pois inventário e topologia são dispensáveis em redes pequenas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Sem documentação física/lógica, inventário e análise de tráfego, o orçamento não reflete as reais necessidades da rede.',
      },
      {
        letter: 'C',
        text: 'documentação física e lógica, inventário de dispositivos, orçamento de TI e análise de tráfego.',
      },
      {
        letter: 'D',
        text: 'somente a lista de senhas de usuários, modelo de monitores e contratos de energia elétrica.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses itens não fornecem visão técnica da topologia, dos ativos de rede nem dos fluxos de protocolos.',
      },
      {
        letter: 'E',
        text: 'instalação exclusiva de hubs de camada física para ampliar a quantidade de portas disponíveis.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Hubs ampliam domínios de colisão e degradam o desempenho, sendo inadequados para escalonar redes modernas.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Para escalonar uma rede pequena de forma previsível, o administrador precisa de quatro elementos: documentação física e lógica, inventário atualizado de dispositivos, orçamento de TI (incluindo compras do ano fiscal) e análise de tráfego.',
  },
  {
    id: 'q17_3_2',
    topicTag: 'Escalabilidade para Redes Maiores e Análise de Protocolos',
    sectionId: 'mod17-sec3',
    difficulty: 'Média',
    statement:
      'Para identificar gargalos e mapear os fluxos de tráfego reais antes de redimensionar os enlaces internos, o analista de redes decidiu utilizar um analisador de protocolos como o Wireshark.\n\nPara obter uma leitura representativa do comportamento da rede, o procedimento técnico mais adequado é:',
    options: [
      {
        letter: 'A',
        text: 'capturar pacotes exclusivamente de madrugada, quando não há usuários ativos na rede local.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Capturar fora do horário de uso oculta os picos reais de demanda e impede a identificação de gargalos.',
      },
      {
        letter: 'B',
        text: 'executar a captura em um único computador isolado, ignorando a origem e o destino dos fluxos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A captura em um único ponto sem avaliar origem, destino e tipo de tráfego não revela gargalos em outros segmentos.',
      },
      {
        letter: 'C',
        text: 'desabilitar todos os servidores internos durante a captura para reduzir o volume de arquivos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Desligar servidores inviabiliza a observação dos serviços e protocolos efetivamente consumidos pela empresa.',
      },
      {
        letter: 'D',
        text: 'substituir o analisador de protocolos pelo comando ipconfig em todas as estações de trabalho.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando ipconfig exibe configurações de interface local, não realiza captura e análise de fluxos de pacotes.',
      },
      {
        letter: 'E',
        text: 'capturar tráfego em horários de pico e em diferentes segmentos, avaliando origem, destino e tipo.',
      },
    ],
    correctLetter: 'E',
    justification:
      'A análise de protocolos com ferramentas como o Wireshark deve ser feita em horários de pico (horário comercial) e em diferentes pontos da rede, examinando origem, destino e tipo de tráfego para localizar gargalos com precisão.',
  },
  {
    id: 'q17_3_3',
    topicTag: 'Escalabilidade para Redes Maiores e Análise de Protocolos',
    sectionId: 'mod17-sec3',
    difficulty: 'Difícil',
    statement:
      'O técnico responsável por uma rede em expansão precisa monitorar a degradação gradual de desempenho ao longo dos meses para justificar investimentos de upgrade à diretoria.\n\nSobre o estabelecimento de uma linha de base (baseline) de desempenho de rede, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'A linha de base só pode ser iniciada após a compra de ferramentas corporativas de alto custo.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Em redes pequenas, pode-se iniciar a baseline de forma simples salvando saídas datadas de ping e traceroute em arquivos de texto.',
      },
      {
        letter: 'B',
        text: 'Registrar saídas datadas de ping e traceroute permite comparações históricas, evoluindo para ferramentas como Nagios.',
      },
      {
        letter: 'C',
        text: 'Uma linha de base deve ser coletada uma única vez na inauguração da rede, sem novas comparações.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O valor da baseline está justamente na comparação periódica (semanal ou mensal) com medições anteriores.',
      },
      {
        letter: 'D',
        text: 'A linha de base mede exclusivamente o consumo de disco rígido dos computadores dos usuários.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A baseline de rede acompanha métricas como tempos de resposta, taxas de erro e padrões de tráfego, não apenas disco local.',
      },
      {
        letter: 'E',
        text: 'Ao adotar um sistema como o Nagios, torna-se desnecessário documentar a topologia lógica da rede.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Ferramentas de monitoramento complementam, mas não substituem a documentação física e lógica da infraestrutura.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Uma linha de base pode começar de modo simples, copiando resultados de ping, traceroute e comandos show com data e hora em arquivos de texto para comparação periódica, evoluindo em redes maiores para softwares dedicados como o Nagios.',
  },
];
