import type { LessonSection } from '../../types/course';
import { questoes14_4 } from './questoes/q14_4';

export const secao14_4: LessonSection = {
  id: 'mod14-sec4',
  numero: '14.4',
  titulo: 'Processo de Comunicação TCP: Handshake, Flags e Encerramento',
  tempoLeituraMin: 8,
  palavrasChave: [
    'three-way handshake',
    'syn',
    'syn-ack',
    'ack',
    'fin',
    'rst',
    'psh',
    'urg',
    'flags tcp',
    'encerramento de quatro vias',
  ],
  resumoCurto:
    'Estabelecimento de sessão TCP via Three-Way Handshake (SYN, SYN-ACK, ACK), encerramento gracioso em quatro vias (FIN/ACK) para fluxos full-duplex e papel exato dos 6 bits de controle (flags).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Por ser um protocolo orientado a conexão e com estado (stateful), o TCP exige um ciclo de vida bem definido para cada sessão: estabelecimento prévio antes da troca de dados da aplicação, transferência controlada em modo full-duplex e encerramento formal ao término da comunicação. Cada etapa desse ciclo é sinalizada pelos bits de controle (flags) do cabeçalho TCP.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estabelecimento de Sessão: Three-Way Handshake (3 Vias)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O Three-Way Handshake cumpre três objetivos simultâneos antes de trafegar qualquer byte de aplicação: (1) verificar se o host de destino está ativo e acessível na rede; (2) confirmar se o serviço desejado está escutando na porta de destino especificada; e (3) sincronizar os números de sequência iniciais (ISN) e parâmetros como tamanho da janela e MSS em ambas as direções.',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Etapa 1 — Cliente envia SYN',
          texto:
            'O host iniciador envia um segmento com a flag SYN ativada e escolhe um Número de Sequência Inicial (ex.: SEQ = 100), solicitando abertura de sessão na porta de destino.',
        },
        {
          rotulo: 'Etapa 2 — Servidor responde SYN, ACK',
          texto:
            'Estando disponível na porta solicitada, o servidor responde com as flags SYN e ACK ativadas, definindo seu próprio SEQ inicial (ex.: SEQ = 300) e confirmando o SYN do cliente com ACK = 101 (SEQ recebido + 1).',
        },
        {
          rotulo: 'Etapa 3 — Cliente envia ACK',
          texto:
            'O cliente confirma o recebimento do SYN do servidor enviando um segmento com a flag ACK ativada, SEQ = 101 e ACK = 301 (SEQ do servidor + 1). A sessão passa ao estado ESTABLISHED e os dados podem fluir.',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Diagrama do Three-Way Handshake e Encerramento em Quatro Vias',
      linguagem: 'text',
      codigo:
        '=== ESTABELECIMENTO (3 VIAS) ===\n' +
        'Cliente                                   Servidor\n' +
        '   | ---- [SYN]      SEQ=100 --------------> |\n' +
        '   | <--- [SYN, ACK] SEQ=300, ACK=101 ------ |\n' +
        '   | ---- [ACK]      SEQ=101, ACK=301 -----> |\n' +
        '   |       (Sessão ESTABLISHED - Dados)      |\n\n' +
        '=== ENCERRAMENTO GRACIOSO (4 VIAS - FULL-DUPLEX) ===\n' +
        'Cliente                                   Servidor\n' +
        '   | ---- [FIN, ACK] ----------------------> | (Cliente encerra envio)\n' +
        '   | <--- [ACK] ---------------------------- | (Servidor confirma FIN)\n' +
        '   | <--- [FIN, ACK] ----------------------- | (Servidor encerra envio)\n' +
        '   | ---- [ACK] ---------------------------> | (Cliente confirma FIN)\n' +
        '   |           (Sessão CLOSED)               |',
      observacao:
        'As flags SYN e FIN consomem 1 número de sequência virtual cada uma, mesmo sem carregar payload de aplicação.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Encerramento de Sessão: Por que Quatro Vias?',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Uma conexão TCP é full-duplex, o que significa que existem dois fluxos de dados independentes (cliente para servidor e servidor para cliente). Quando o cliente termina de enviar seus dados, ele transmite um segmento com a flag FIN e recebe um ACK do servidor, encerrando apenas a direção cliente -> servidor. O servidor pode ainda enviar dados pendentes antes de transmitir seu próprio FIN, que então recebe o ACK final do cliente, liberando os recursos de memória em ambos os hosts.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Os 6 Bits de Controle (Flags TCP)',
    },
    {
      tipo: 'tabela',
      legenda: 'Descrição oficial das 6 flags clássicas do cabeçalho TCP',
      cabecalhos: ['Flag', 'Nome Completo', 'Função Operacional'],
      linhas: [
        ['URG', 'Urgent Pointer Significant', 'Indica que o campo Ponteiro Urgente contém dados prioritários válidos'],
        ['ACK', 'Acknowledgment', 'Indica que o campo Número de Confirmação (ACK) é significativo'],
        ['PSH', 'Push Function', 'Instrui o receptor a entregar os dados imediatamente à aplicação sem esperar encher o buffer'],
        ['RST', 'Reset the Connection', 'Encerra abruptamente a conexão em caso de erro crítico ou porta fechada'],
        ['SYN', 'Synchronize Sequence Numbers', 'Inicia a conexão e sincroniza os números de sequência iniciais (ISN)'],
        ['FIN', 'No More Data from Sender', 'Solicita o encerramento ordenado do fluxo de envio do remetente'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Quando um cliente tenta conectar-se via TCP a uma porta que não possui nenhum serviço ativo (por exemplo, porta 23 Telnet desabilitada em um servidor Linux), o servidor não responde com SYN-ACK: ele envia imediatamente um segmento com a flag RST (Reset), informando que a conexão foi recusada (Connection Refused).',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Na prova Cesgranrio, atenção a dois detalhes frequentes: (1) a diferença entre FIN (encerramento gracioso e bilateral, 4 vias) e RST (encerramento abrupto/unilateral por erro ou recusa); (2) no Three-Way Handshake, o valor do ACK na segunda e terceira mensagens é sempre o SEQ recebido acrescido de 1 (por exemplo, SYN SEQ=100 gera SYN-ACK com ACK=101).',
    },
  ],
  practiceQuestions: questoes14_4,
};
