import type { CesgranrioQuestion } from '../../../types/course';

export const questoes6_5: CesgranrioQuestion[] = [
  {
    id: 'q6_5_1',
    topicTag: 'Endereços de Camada 2 e Encaminhamento Salto a Salto',
    sectionId: 'mod6-sec5',
    difficulty: 'Média',
    statement:
      'Um pacote IPv4 parte da estação PC1 (192.168.1.110) atravessando os roteadores R1 e R2 até alcançar o servidor web (172.16.1.99) em outra rede remota.\n\nConsiderando o comportamento dos endereços de camada 2 e de camada 3 ao longo do trajeto, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Os endereços MAC permanecem fixos e os endereços IP são trocados a cada salto.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte completamente o comportamento: os endereços IP permanecem fixos ponta a ponta (sem NAT), e os MAC mudam a cada salto.',
      },
      {
        letter: 'B',
        text: 'Os endereços IP e MAC permanecem inalterados do PC1 até o servidor web.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Os endereços MAC têm escopo apenas local e são reescritos por cada roteador intermediário ao reencapsular o pacote.',
      },
      {
        letter: 'C',
        text: 'Os endereços IP e MAC são substituídos por novos valores em cada roteador.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Apenas os endereços de camada 2 (MAC) são atualizados a cada enlace; os endereços IP seguem originais até o destino (sem NAT).',
      },
      {
        letter: 'D',
        text: 'O MAC de origem permanece fixo, mas o MAC de destino é alterado pelo switch.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Switches de camada 2 não alteram endereços MAC; quem reescreve MAC de origem e destino ao encaminhar é o roteador.',
      },
      {
        letter: 'E',
        text: 'Os endereços IP se mantêm fixos e os endereços MAC mudam a cada enlace.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Na ausência de NAT, os endereços IP de origem e destino (Camada 3) identificam os extremos da comunicação e não mudam durante o roteamento. Já os endereços MAC (Camada 2) servem apenas para entrega local e são substituídos a cada salto pelos roteadores.',
  },
  {
    id: 'q6_5_2',
    topicTag: 'Endereços de Camada 2 e Encaminhamento Salto a Salto',
    sectionId: 'mod6-sec5',
    difficulty: 'Média',
    statement:
      'Na topologia em que o PC1 está conectado via Ethernet ao roteador R1 (seu gateway padrão) e o servidor web está em uma rede remota atrás do roteador R2, o PC1 precisa montar o quadro L2 para iniciar o envio.\n\nNo cabeçalho desse primeiro quadro que deixa a placa de rede do PC1, os endereços MAC de origem e de destino correspondem, respectivamente, a:',
    options: [
      {
        letter: 'A',
        text: 'Interface do servidor web e interface do roteador R2.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O PC1 não envia o quadro diretamente ao servidor remoto nem conhece o MAC da interface remota de R2.',
      },
      {
        letter: 'B',
        text: 'Interface de rede do PC1 e interface de entrada do roteador R1.',
      },
      {
        letter: 'C',
        text: 'Interface de rede do PC1 e interface de rede do servidor web.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta a origem (PC1), mas o MAC de destino de um host em outra rede é o do gateway local (R1), não o do servidor remoto.',
      },
      {
        letter: 'D',
        text: 'Interface de entrada do roteador R1 e interface de rede do PC1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte a ordem solicitada pelo enunciado entre endereço MAC de origem e endereço MAC de destino.',
      },
      {
        letter: 'E',
        text: 'Interface de saída do roteador R1 e interface de entrada do R2.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Esses endereços MAC pertencem ao segundo salto (entre R1 e R2), e não ao primeiro quadro emitido pelo PC1.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Como o destino está em outra rede IP, o PC1 encapsula o pacote IP em um quadro com seu próprio endereço MAC como origem e o endereço MAC da interface do gateway padrão (R1) como destino.',
  },
  {
    id: 'q6_5_3',
    topicTag: 'Endereços de Camada 2 e Encaminhamento Salto a Salto',
    sectionId: 'mod6-sec5',
    difficulty: 'Difícil',
    statement:
      'Um roteador de borda recebe um quadro vindo de uma rede local Ethernet e precisa encaminhar o pacote IP nele contido por um enlace WAN serial ponto a ponto rumo à matriz.\n\nA sequência exata de ações executadas pelo roteador na camada de enlace para concluir esse encaminhamento é:',
    options: [
      {
        letter: 'A',
        text: 'Alterar apenas o campo Tipo do quadro Ethernet e enviá-lo direto ao enlace serial.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O formato de quadro Ethernet é incompatível com um enlace WAN serial; apenas alterar o campo Tipo não funciona.',
      },
      {
        letter: 'B',
        text: 'Preservar o trailer Ethernet original, descartar o cabeçalho IP e gerar novo endereço MAC.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O roteador preserva o pacote IP e descarta o cabeçalho e trailer Ethernet, nunca descarta o cabeçalho IP.',
      },
      {
        letter: 'C',
        text: 'Desencapsular o quadro Ethernet, ler o IP e reencapsular em um novo quadro WAN.',
      },
      {
        letter: 'D',
        text: 'Duplicar o quadro Ethernet completo e anexar um cabeçalho IP externo para a serial.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O roteamento padrão não aninha o quadro Ethernet inteiro dentro de um cabeçalho IP; ocorre desencapsulamento L2.',
      },
      {
        letter: 'E',
        text: 'Substituir o endereço IP de origem pelo da serial mantendo o mesmo trailer FCS.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O roteador não substitui o IP de origem (sem NAT) e precisa recalcular um novo trailer no novo quadro WAN.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Ao receber o quadro da LAN, o roteador remove o cabeçalho e o trailer Ethernet, analisa o endereço IP de destino na camada 3 para escolher a rota e encapsula o pacote IP em um novo quadro compatível com o protocolo WAN (como PPP ou HDLC) do enlace de saída.',
  },
];
