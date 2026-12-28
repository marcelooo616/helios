import type { LessonSection } from '../../types/course';
import { questoes15_4 } from './questoes/q15_4';

export const secao15_4: LessonSection = {
  id: 'mod15-sec4',
  numero: '15.4',
  titulo: 'Protocolos de E-mail: SMTP, POP3 e IMAP',
  tempoLeituraMin: 7,
  palavrasChave: [
    'email',
    'smtp',
    'pop3',
    'imap',
    'porta 25',
    'porta 110',
    'porta 143',
    'correio eletronico',
    'sincronizacao',
    'buffer',
  ],
  resumoCurto:
    'Como funciona o correio eletrônico na camada de Aplicação: envio e encaminhamento via SMTP, recuperação de mensagens com exclusão padrão no POP3 e sincronização de pastas no IMAP.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O correio eletrônico é um serviço assíncrono no qual as mensagens ficam armazenadas em bancos de dados nos servidores de e-mail até que o destinatário utilize um cliente de e-mail (como Outlook ou Thunderbird) para recuperá-las. Diferentemente da navegação web, que usa um único protocolo principal (HTTP/HTTPS), o ecossistema de e-mail separa claramente o protocolo de envio dos protocolos de recebimento.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'SMTP — Envio e Encaminhamento entre Servidores (TCP 25)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O SMTP (Simple Mail Transfer Protocol) é responsável por enviar mensagens do cliente para o servidor de saída e por encaminhá-las (relay) entre servidores de e-mail até o destino final, operando classicamente na porta TCP 25.',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Formato obrigatório de endereçamento',
          texto:
            'As mensagens SMTP exigem o formato adequado para remetente e destinatário (usuario@dominio.com), sendo o cabeçalho do destinatário obrigatório para o roteamento da mensagem, além do corpo da mensagem.',
        },
        {
          rotulo: 'Entrega local vs. encaminhamento',
          texto:
            'Ao receber uma mensagem, o servidor verifica se o destinatário pertence ao próprio domínio. Caso contrário, encaminha a mensagem para outro servidor de e-mail utilizando o próprio SMTP.',
        },
        {
          rotulo: 'Armazenamento em buffer (fila)',
          texto:
            'Se o servidor de destino estiver offline ou ocupado no momento do envio, a mensagem é mantida em um buffer interno (fila de saída) no servidor remetente para novas tentativas de entrega posteriores.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'POP3 vs. IMAP — Protocolos de Recebimento',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para baixar ou ler as mensagens armazenadas na caixa postal do servidor, os clientes de e-mail utilizam POP3 (Post Office Protocol v3, porta TCP 110) ou IMAP (Internet Message Access Protocol, porta TCP 143). A escolha entre eles impacta diretamente a disponibilidade das mensagens em múltiplos dispositivos e a rotina de backup.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo direto entre SMTP, POP3 e IMAP',
      cabecalhos: ['Protocolo', 'Função Principal', 'Porta TCP Padrão', 'Armazenamento no Servidor', 'Uso em Múltiplos Dispositivos'],
      linhas: [
        [
          'SMTP',
          'Envio (cliente para servidor) e relay entre servidores',
          '25',
          'Apenas temporário em buffer/fila até a entrega',
          'Não se aplica (apenas transporte de saída)',
        ],
        [
          'POP3',
          'Recuperação (download) de e-mails do servidor',
          '110',
          'Exclui as mensagens do servidor após o download (comportamento padrão)',
          'Desfavorável: e-mails ficam restritos ao primeiro dispositivo que os baixou',
        ],
        [
          'IMAP',
          'Recuperação e sincronização de e-mails no servidor',
          '143',
          'Mantém os originais no servidor e baixa cópias; exclusão é manual e sincronizada',
          'Ideal: suporta acesso simultâneo e hierarquia de pastas sincronizada',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Diálogo SMTP real (sessão simplificada na porta TCP 25)',
      linguagem: 'text',
      codigo: `S: 220 mail.empresa.com.br ESMTP pronto
C: HELO estacao.filial.local
S: 250 Ola estacao.filial.local
C: MAIL FROM:<ana@empresa.com.br>
S: 250 OK
C: RCPT TO:<carlos@destino.org.br>
S: 250 OK
C: DATA
S: 354 Envie o corpo da mensagem; finalize com ponto (.) em linha isolada
C: From: Ana <ana@empresa.com.br>
C: To: Carlos <carlos@destino.org.br>
C: Subject: Relatorio de Infraestrutura
C:
C: Seguem os logs consolidados do turno.
C: .
S: 250 Mensagem aceita para entrega
C: QUIT
S: 221 Encerrando conexao`,
      observacao:
        'A troca de comandos e respostas mostra o controle estruturado do SMTP. O destinatário informado em RCPT TO é essencial para que o servidor decida entre entrega local ou encaminhamento para o servidor do domínio remoto.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em empresas nas quais os colaboradores acessam o mesmo e-mail pelo computador corporativo, notebook e smartphone, o IMAP é preferido em relação ao POP3 porque preserva a estrutura hierárquica de pastas e mantém as mensagens centralizadas no servidor, facilitando também o backup corporativo.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Não caia na inversão de papéis: SMTP NÃO é usado para baixar mensagens da caixa postal do usuário — sua função é enviar e encaminhar entre servidores (TCP 25). Já POP3 (TCP 110) exclui do servidor por padrão após baixar, enquanto IMAP (TCP 143) mantém as mensagens no servidor e permite sincronização de pastas hierárquicas.',
    },
  ],
  practiceQuestions: questoes15_4,
};
