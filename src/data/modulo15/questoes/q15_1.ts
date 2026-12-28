import type { CesgranrioQuestion } from '../../../types/course';

export const questoes15_1: CesgranrioQuestion[] = [
  {
    id: 'q15_1_1',
    topicTag: 'Camadas de Aplicação, Apresentação e Sessão',
    sectionId: 'mod15-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante o treinamento de novos analistas de redes, o arquiteto compara a pilha OSI com o modelo TCP/IP utilizado na internet.\n\nNo modelo TCP/IP, as funções das camadas 5, 6 e 7 do modelo OSI são agrupadas na camada de:',
    options: [
      {
        letter: 'A',
        text: 'Aplicação, responsável por interfacear programas e formatar mensagens.',
      },
      {
        letter: 'B',
        text: 'Transporte, encarregada de segmentar fluxos e controlar janelas de envio.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A camada de Transporte corresponde apenas à camada 4 do modelo OSI, não agrupando as camadas 5, 6 e 7.',
      },
      {
        letter: 'C',
        text: 'Internet, voltada exclusivamente ao roteamento lógico entre sub-redes.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A camada Internet equivale à camada 3 (Rede) do modelo OSI, sem assumir funções de sessão ou apresentação.',
      },
      {
        letter: 'D',
        text: 'Sessão, mantida como nível isolado acima da camada de Transporte no TCP/IP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O modelo TCP/IP não possui uma camada de Sessão separada; ela é incorporada à camada de Aplicação.',
      },
      {
        letter: 'E',
        text: 'Acesso à Rede, responsável por codificar bits no meio físico e enlaces locais.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Acesso à Rede agrupa as camadas inferiores (Física e Enlace — 1 e 2 do OSI), opostas às camadas superiores.',
      },
    ],
    correctLetter: 'A',
    justification:
      'No modelo TCP/IP, as responsabilidades das camadas de Sessão (5), Apresentação (6) e Aplicação (7) do modelo OSI são consolidadas em uma única camada chamada Aplicação.',
  },
  {
    id: 'q15_1_2',
    topicTag: 'Camadas de Aplicação, Apresentação e Sessão',
    sectionId: 'mod15-sec1',
    difficulty: 'Média',
    statement:
      'Um sistema corporativo de videoconferência precisa converter o vídeo em formato compatível com o destino, comprimir o fluxo para economizar banda e cifrar o conteúdo.\n\nNo modelo OSI, essas três funções pertencem, respectivamente, à camada de:',
    options: [
      {
        letter: 'A',
        text: 'Sessão, pois administra a sincronização e a recuperação de diálogos ociosos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A camada de Sessão cuida dos diálogos entre aplicações, não de codecs, compactação ou criptografia.',
      },
      {
        letter: 'B',
        text: 'Transporte, pois garante confiabilidade por meio de confirmações TCP.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Embora o TCP ofereça entrega confiável, formatação de mídia, compressão e criptografia não são funções da camada 4.',
      },
      {
        letter: 'C',
        text: 'Apresentação, que trata codificação, compactação e criptografia dos dados.',
      },
      {
        letter: 'D',
        text: 'Enlace, pois encapsula quadros com cabeçalho físico e checagem de erros.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A camada 2 atua sobre quadros e endereços MAC no meio local, sem interpretar formatos de arquivo ou cifras de aplicação.',
      },
      {
        letter: 'E',
        text: 'Rede, pois encapsula pacotes com endereçamento lógico e encaminha rotas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'A camada 3 ocupa-se de pacotes e roteamento lógico, não realizando tradução de formato de dados do usuário.',
      },
    ],
    correctLetter: 'C',
    justification:
      'As três funções clássicas da camada de Apresentação (camada 6 do modelo OSI) são: formatação/codificação de dados (codecs), compactação/descompactação e criptografia/descriptografia.',
  },
  {
    id: 'q15_1_3',
    topicTag: 'Camadas de Aplicação, Apresentação e Sessão',
    sectionId: 'mod15-sec1',
    difficulty: 'Difícil',
    statement:
      'Analise as atribuições abaixo relativas às camadas superiores do modelo OSI em uma arquitetura corporativa de sistemas distribuídos:\n\nI — A camada de Sessão inicia, mantém e reinicia diálogos entre aplicações quando ficam ociosos por longos períodos.\nII — A camada de Aplicação confunde-se com o software do usuário, dispensando protocolos padronizados quando ambos os hosts usam o mesmo navegador.\nIII — Origem e destino devem executar protocolos compatíveis na camada de Aplicação para que as solicitações sejam interpretadas com sucesso.\nIV — A camada de Apresentação aplica compactação apenas na origem, cabendo à camada de Sessão descompactar os dados no receptor.\n\nEstá correto o que se afirma **APENAS** em:',
    options: [
      {
        letter: 'A',
        text: 'I e II, pois a camada de Aplicação é idêntica ao software navegador.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'O item I está correto, mas o II está errado porque software do usuário e protocolo de aplicação são conceitos distintos.',
      },
      {
        letter: 'B',
        text: 'II e IV, pois codecs e descompactação ocorrem exclusivamente na sessão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Ambos os itens II e IV estão incorretos; a descompactação também é responsabilidade da camada de Apresentação.',
      },
      {
        letter: 'C',
        text: 'I, II e III, excluindo apenas o papel de descompactação no destino.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Inclui indevidamente o item II, que nega a necessidade de protocolos padronizados entre origem e destino.',
      },
      {
        letter: 'D',
        text: 'III e IV, restringindo o reinício de diálogos ao protocolo de transporte.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Ignora o item I verdadeiro e valida incorretamente o item IV, que atribui a descompactação à camada de Sessão.',
      },
      {
        letter: 'E',
        text: 'I e III, pois preservam as funções corretas de sessão e interoperabilidade.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Os itens I e III estão corretos: a camada de Sessão gerencia o ciclo de vida dos diálogos e a comunicação requer protocolos compatíveis entre origem e destino. O item II erra ao confundir software com protocolo, e o IV erra ao transferir a descompactação para a camada de Sessão.',
  },
];
