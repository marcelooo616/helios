import type { CesgranrioQuestion } from '../../../types/course';

export const questoes15_2: CesgranrioQuestion[] = [
  {
    id: 'q15_2_1',
    topicTag: 'Modelos Cliente-Servidor e Ponto a Ponto (P2P)',
    sectionId: 'mod15-sec2',
    difficulty: 'Fácil',
    statement:
      'Em um escritório sem servidor dedicado, a estação Alfa compartilha planilhas pela LAN e imprime relatórios na impressora USB ligada à estação Beta.\n\nNessa comunicação em rede ponto a ponto (P2P), a estação Beta atua como:',
    options: [
      {
        letter: 'A',
        text: 'Servidora de arquivos e cliente exclusiva de todo o tráfego de internet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte os papéis: quem compartilha a pasta de planilhas é Alfa, não Beta.',
      },
      {
        letter: 'B',
        text: 'Servidora de impressão para Alfa e cliente do compartilhamento de arquivos.',
      },
      {
        letter: 'C',
        text: 'Cliente de ambos os recursos, exigindo um roteador como servidor central.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Beta fornece o recurso de impressão (logo é servidora de impressão), e não depende de roteador como servidor central.',
      },
      {
        letter: 'D',
        text: 'Controladora dedicada de domínio que impede Alfa de fornecer arquivos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Redes P2P não utilizam controlador dedicado nem impedem hosts de compartilharem recursos simultaneamente.',
      },
      {
        letter: 'E',
        text: 'Servidora dedicada exclusiva, impedindo o acesso local às suas próprias pastas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Em uma rede P2P não existe servidor dedicado exclusivo, e o host mantém acesso normal aos recursos locais.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Em uma rede P2P, cada dispositivo pode assumir papéis distintos conforme o recurso: Beta oferece a impressora USB (servidora de impressão) e consome a pasta compartilhada por Alfa (cliente de arquivos).',
  },
  {
    id: 'q15_2_2',
    topicTag: 'Modelos Cliente-Servidor e Ponto a Ponto (P2P)',
    sectionId: 'mod15-sec2',
    difficulty: 'Média',
    statement:
      'Uma equipe de segurança analisa o tráfego gerado por um software de distribuição de arquivos baseado em aplicação P2P híbrida que utiliza o modelo de diretório central.\n\nSobre o funcionamento desse sistema híbrido, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O servidor central armazena cópias completas de todos os arquivos compartilhados.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'No P2P híbrido, o servidor central mantém apenas índices de localização, não os arquivos completos em si.',
      },
      {
        letter: 'B',
        text: 'As máquinas participantes dispensam qualquer serviço ativo em segundo plano.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Aplicações P2P exigem obrigatoriamente um serviço em segundo plano e uma interface de cliente em cada nó.',
      },
      {
        letter: 'C',
        text: 'A transferência de conteúdo sempre trafega obrigatoriamente pelo gateway web.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Após localizar o recurso no índice, os dados trafegam diretamente entre os pares, sem exigir gateway web intermediário.',
      },
      {
        letter: 'D',
        text: 'Um servidor indexa a localização dos recursos, mas a troca ocorre entre pares.',
      },
      {
        letter: 'E',
        text: 'Cada nó atua apenas como cliente ou servidor, nunca acumulando ambos os papéis.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve o modelo cliente-servidor rígido; em aplicações P2P, um nó atua como cliente e servidor na mesma comunicação.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Nos sistemas P2P híbridos, o servidor central apenas indexa os metadados indicando onde os recursos estão disponíveis; a transferência real do conteúdo ocorre diretamente entre os dispositivos pares.',
  },
  {
    id: 'q15_2_3',
    topicTag: 'Modelos Cliente-Servidor e Ponto a Ponto (P2P)',
    sectionId: 'mod15-sec2',
    difficulty: 'Média',
    statement:
      'Uma empresa de engenharia avalia adotar o modelo cliente-servidor para hospedar seu sistema de e-mail corporativo e repositório de projetos, comparando-o com uma aplicação P2P.\n\nTodas as afirmativas sobre esses modelos estão corretas, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'No modelo cliente-servidor, o download transfere dados do cliente ao servidor.',
      },
      {
        letter: 'B',
        text: 'No modelo cliente-servidor, quem solicita o recurso atua como cliente na sessão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Afirmação correta sobre o papel do cliente; o enunciado solicita a exceção.',
      },
      {
        letter: 'C',
        text: 'Em aplicações P2P como as baseadas em Gnutella, cada host roda cliente e serviço.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Afirmação correta sobre aplicações P2P com protocolo Gnutella; o enunciado pede a única afirmativa incorreta.',
      },
      {
        letter: 'D',
        text: 'A arquitetura cliente-servidor facilita backup centralizado e controle de acesso.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta sobre as vantagens administrativas do modelo cliente-servidor.',
      },
      {
        letter: 'E',
        text: 'Em uma aplicação P2P, um host pode enviar e receber recursos sem servidor dedicado.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Afirmação correta sobre a operação direta entre pares na arquitetura P2P.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O download transfere dados do servidor para o cliente (por exemplo, baixar e-mails do servidor para a estação). O sentido inverso — do cliente para o servidor — denomina-se upload.',
  },
];
