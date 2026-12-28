import type { CesgranrioQuestion } from '../../../types/course';

export const questoes17_6: CesgranrioQuestion[] = [
  {
    id: 'q17_6_1',
    topicTag: 'Metodologia de Troubleshooting, Debug e Falhas Comuns',
    sectionId: 'mod17-sec6',
    difficulty: 'Média',
    statement:
      'Um analista acessou um roteador Cisco remotamente via SSH (linha VTY) e ativou o comando debug ip icmp para acompanhar pacotes em tempo real, porém nenhuma mensagem de depuração apareceu no terminal.\n\nPara que as saídas do comando debug sejam exibidas na sessão SSH e posteriormente desativadas com segurança, o analista deve executar, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'terminal monitor e undebug all.',
      },
      {
        letter: 'B',
        text: 'show running-config e reload.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando show running-config não ativa saída em VTY e reload reinicia o roteador inteiro, causando parada desnecessária.',
      },
      {
        letter: 'C',
        text: 'logging synchronous e debug all.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando logging synchronous apenas organiza mensagens no prompt, enquanto debug all sobrecarrega a CPU em vez de desativar a depuração.',
      },
      {
        letter: 'D',
        text: 'terminal no monitor e no ip icmp.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'O comando terminal no monitor desativa a exibição na sessão VTY, produzindo exatamente o efeito oposto ao desejado.',
      },
      {
        letter: 'E',
        text: 'show debugging e clear counters.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O comando show debugging apenas lista depurações ativas, e clear counters zera estatísticas de interface sem encerrar o debug.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Por padrão, mensagens de debug são enviadas apenas à porta console. Em sessões remotas SSH/Telnet (VTY), é necessário habilitar terminal monitor para visualizá-las e encerrar toda depuração com undebug all (u all) para preservar a CPU.',
  },
  {
    id: 'q17_6_2',
    topicTag: 'Metodologia de Troubleshooting, Debug e Falhas Comuns',
    sectionId: 'mod17-sec6',
    difficulty: 'Média',
    statement:
      'Em uma estação de trabalho Windows, o usuário relata que não consegue abrir sites externos pelo navegador. O técnico executa ping 8.8.8.8 e recebe respostas normais, mas ping www.cisco.com falha imediatamente informando que não foi possível encontrar o host.\n\nCom base nesses sintomas, a causa mais provável do problema é:',
    options: [
      {
        letter: 'A',
        text: 'ausência de gateway padrão configurado na placa de rede do usuário.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Se o gateway padrão estivesse ausente ou incorreto, o ping para o endereço externo 8.8.8.8 também falharia.',
      },
      {
        letter: 'B',
        text: 'cabo Ethernet desconectado ou porta do switch administrativamente desligada.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Uma falha física ou de porta desligada impediria qualquer comunicação, inclusive o ping para 8.8.8.8.',
      },
      {
        letter: 'C',
        text: 'falha na configuração ou indisponibilidade do servidor DNS da estação.',
      },
      {
        letter: 'D',
        text: 'conflito de endereço MAC na tabela ARP do switch de acesso local.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Um conflito de Camada 2 afetaria o encaminhamento para o gateway e comprometeria o ping por endereço IP.',
      },
      {
        letter: 'E',
        text: 'incompatibilidade de velocidade entre fibra óptica e par trançado na WAN.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O teste bem-sucedido contra 8.8.8.8 comprova conectividade IP fim a fim pela WAN, isolando a falha na resolução de nomes.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Quando há conectividade normal para endereços IP externos (ping 8.8.8.8), a Camada 1, a Camada 2, o IP e o gateway padrão funcionam corretamente; a falha exclusiva ao usar nomes de domínio aponta diretamente para problema de DNS.',
  },
  {
    id: 'q17_6_3',
    topicTag: 'Metodologia de Troubleshooting, Debug e Falhas Comuns',
    sectionId: 'mod17-sec6',
    difficulty: 'Difícil',
    statement:
      'Após a troca manual de parâmetros em um link Ethernet entre um switch e um servidor, o throughput caiu drasticamente, embora o link permaneça ativo. Ao executar show interfaces no switch, o analista observa grande volume de colisões tardias e erros de CRC.\n\nConsiderando esse sintoma e a metodologia de solução de problemas, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O sintoma indica falta de rota estática no roteador de borda, exigindo análise Top-Down.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Colisões tardias e erros de CRC são falhas de Camadas 1 e 2 no enlace local, não de tabela de roteamento de Camada 3.',
      },
      {
        letter: 'B',
        text: 'O sintoma caracteriza incompatibilidade de duplex (half-duplex em um lado e full-duplex no outro).',
      },
      {
        letter: 'C',
        text: 'A solução exige executar debug all em produção para corrigir automaticamente o modo de duplex.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando debug apenas monitora eventos (e debug all pode travar o equipamento), nunca corrige configurações de interface.',
      },
      {
        letter: 'D',
        text: 'A abordagem Divide-and-Conquer proíbe iniciar o diagnóstico em camadas intermediárias como a Camada 3.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Justamente a essência do método Divide-and-Conquer é começar por uma camada intermediária (ex.: ping na Camada 3) e decidir subir ou descer.',
      },
      {
        letter: 'E',
        text: 'Após corrigir o enlace, o técnico deve pular a etapa de documentação para evitar sobrecarga operacional.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A sexta e última etapa da metodologia estruturada é justamente documentar achados, ações tomadas e resultados obtidos.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A incompatibilidade de duplex (duplex mismatch — um lado em half-duplex e outro em full-duplex) mantém o link ativo, porém gera colisões tardias, erros de CRC e queda acentuada de desempenho, sendo diagnosticada com show interfaces.',
  },
];
