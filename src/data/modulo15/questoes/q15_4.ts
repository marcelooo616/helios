import type { CesgranrioQuestion } from '../../../types/course';

export const questoes15_4: CesgranrioQuestion[] = [
  {
    id: 'q15_4_1',
    topicTag: 'Protocolos de E-mail: SMTP, POP3 e IMAP',
    sectionId: 'mod15-sec4',
    difficulty: 'Fácil',
    statement:
      'Um analista configura regras de segurança no servidor de correio eletrônico corporativo e precisa liberar o tráfego de envio entre o cliente de e-mail e o servidor de saída.\n\nO protocolo e a porta TCP padrão empregados para envio e encaminhamento de e-mails são:',
    options: [
      {
        letter: 'A',
        text: 'POP3 na porta TCP 110, que mantém as mensagens em fila entre servidores.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'POP3 é protocolo de recebimento pelo cliente, não de envio ou relay entre servidores.',
      },
      {
        letter: 'B',
        text: 'IMAP na porta TCP 143, exclusivo para despachar e-mails para outros domínios.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'IMAP recupera e sincroniza mensagens na caixa postal; não realiza envio entre servidores.',
      },
      {
        letter: 'C',
        text: 'SMTP na porta UDP 25, dispensando confirmação de entrega na sessão.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'O protocolo SMTP utiliza TCP (não UDP) na porta 25 para troca confiável de comandos e mensagens.',
      },
      {
        letter: 'D',
        text: 'SMTP na porta TCP 25, utilizado para envio e relay entre servidores.',
      },
      {
        letter: 'E',
        text: 'DNS na porta TCP 110, responsável por encaminhar anexos de correio.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'DNS resolve nomes de domínio na porta 53 e não transfere mensagens de correio eletrônico.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O SMTP (Simple Mail Transfer Protocol) opera classicamente na porta TCP 25 e é responsável tanto pelo envio do cliente ao servidor quanto pelo encaminhamento (relay) entre servidores de e-mail.',
  },
  {
    id: 'q15_4_2',
    topicTag: 'Protocolos de E-mail: SMTP, POP3 e IMAP',
    sectionId: 'mod15-sec4',
    difficulty: 'Média',
    statement:
      'Técnicos de campo acessam seus e-mails pelo desktop, notebook e celular, precisando manter pastas hierárquicas organizadas e sincronizadas.\n\nO protocolo de recebimento mais adequado e sua porta TCP padrão são:',
    options: [
      {
        letter: 'A',
        text: 'IMAP na porta TCP 143, mantendo as mensagens originais armazenadas no servidor.',
      },
      {
        letter: 'B',
        text: 'POP3 na porta TCP 110, que sincroniza automaticamente pastas em todos os aparelhos.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'A porta TCP 110 está correta para POP3, porém ele exclui mensagens do servidor por padrão e não sincroniza pastas.',
      },
      {
        letter: 'C',
        text: 'SMTP na porta TCP 25, ideal para baixar cópias sincronizadas da caixa de entrada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'SMTP serve para envio e relay de mensagens, não para leitura e sincronização de caixa postal.',
      },
      {
        letter: 'D',
        text: 'POP3 na porta TCP 143, que exige exclusão manual em cada dispositivo cliente.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Troca a porta do POP3 (110) pela do IMAP (143) e atribui ao POP3 o comportamento de exclusão do IMAP.',
      },
      {
        letter: 'E',
        text: 'IMAP na porta TCP 110, removendo automaticamente a cópia do servidor ao abrir.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Usa a porta do POP3 (110) e atribui ao IMAP a remoção automática que caracteriza o POP3 padrão.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O IMAP (porta TCP 143) mantém as mensagens no servidor, baixa apenas cópias para os clientes, permite organização hierárquica em pastas e sincroniza exclusões manuais entre múltiplos dispositivos.',
  },
  {
    id: 'q15_4_3',
    topicTag: 'Protocolos de E-mail: SMTP, POP3 e IMAP',
    sectionId: 'mod15-sec4',
    difficulty: 'Média',
    statement:
      'Durante o envio de um relatório por e-mail para um domínio externo, o servidor SMTP do destino encontra-se temporariamente indisponível devido a uma janela de manutenção.\n\nNesse cenário, o comportamento padrão do servidor SMTP de origem é:',
    options: [
      {
        letter: 'A',
        text: 'Converter automaticamente a sessão de saída para o protocolo POP3 na porta 110.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'POP3 não realiza encaminhamento entre servidores e não substitui o SMTP em caso de indisponibilidade.',
      },
      {
        letter: 'B',
        text: 'Transmitir o conteúdo diretamente ao navegador do destinatário via HTTP 80.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Servidores SMTP não desviam e-mails para conexões HTTP 80 em navegadores finais.',
      },
      {
        letter: 'C',
        text: 'Armazenar a mensagem em um buffer interno para tentar novo envio depois.',
      },
      {
        letter: 'D',
        text: 'Excluir a mensagem imediatamente se o servidor remoto não responder em um byte.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Não existe descarte imediato por limite de um byte; o SMTP enfileira a mensagem em buffer temporário.',
      },
      {
        letter: 'E',
        text: 'Rejeitar qualquer destinatário que contenha o símbolo arroba e nome de domínio.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Pelo contrário: o formato usuario@dominio é justamente o padrão obrigatório exigido pelo SMTP.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Quando o servidor de destino está offline ou ocupado, o servidor SMTP armazena a mensagem em um buffer interno (fila de saída) para realizar novas tentativas de encaminhamento posteriormente.',
  },
];
