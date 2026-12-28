import type { LessonSection } from '../../types/course';
import { questoes14_2 } from './questoes/q14_2';

export const secao14_2: LessonSection = {
  id: 'mod14-sec2',
  numero: '14.2',
  titulo: 'TCP vs. UDP e Estrutura dos Cabeçalhos',
  tempoLeituraMin: 8,
  palavrasChave: [
    'tcp',
    'udp',
    'stateful',
    'stateless',
    'cabeçalho tcp',
    'cabeçalho udp',
    '20 bytes',
    '8 bytes',
    'confiabilidade',
    'melhor esforço',
  ],
  resumoCurto:
    'Diferenças arquiteturais entre TCP (orientado a conexão, stateful, 20 bytes) e UDP (sem conexão, stateless, 8 bytes), detalhamento campo a campo dos cabeçalhos e seleção por tipo de aplicação.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Diferentes aplicações exigem compromissos distintos entre integridade absoluta e baixa latência. Enquanto a transferência de um arquivo bancário ou o carregamento de uma página web não toleram dados faltantes nem fora de ordem, uma chamada de voz em tempo real (VoIP) prefere descartar milissegundos de áudio perdido a sofrer atrasos causados por retransmissões. Para atender a esses dois mundos, a Camada de Transporte oferece dois protocolos principais: TCP e UDP.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Protocolo TCP (Transmission Control Protocol)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O TCP (RFC 793 / RFC 9293) é um protocolo orientado a conexão, confiável e com estado (stateful). Antes de enviar qualquer byte de aplicação, ele estabelece uma sessão formal com o host de destino para verificar sua disponibilidade e negociar parâmetros. Durante toda a comunicação, o TCP rastreia o estado da sessão, numera os dados enviados, exige confirmações de recebimento, retransmite segmentos perdidos, remonta os dados na ordem exata e aplica controle de fluxo.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Protocolo UDP (User Datagram Protocol)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O UDP (RFC 768) é um protocolo sem conexão, sem estado (stateless) e de melhor esforço (best-effort). Ele não realiza negociação prévia com o destino, não confirma entrega, não retransmite datagramas perdidos e não reordena pacotes fora de sequência — os dados são entregues à aplicação exatamente na ordem em que chegam. Em troca, o UDP oferece sobrecarga mínima e latência muito menor. Quando uma aplicação sobre UDP necessita de confiabilidade (como TFTP ou SNMP), ela própria implementa o controle de retransmissão na Camada de Aplicação.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo direto entre os protocolos TCP e UDP',
      cabecalhos: ['Característica', 'TCP', 'UDP'],
      linhas: [
        ['Tipo de serviço', 'Orientado a conexão (estabelece sessão prévia)', 'Sem conexão (envio imediato sem handshake)'],
        ['Estado da sessão', 'Stateful (rastreia estado, SEQ e ACK)', 'Stateless (não mantém estado da sessão)'],
        ['Confiabilidade', 'Alta (confirmações e retransmissão automática)', 'Melhor esforço (sem confirmação nem retransmissão)'],
        ['Ordenação no destino', 'Garantida pelo Número de Sequência', 'Nenhuma (entregue na ordem de chegada)'],
        ['Controle de fluxo', 'Sim (Window Size / janela deslizante)', 'Não possui'],
        ['Tamanho do cabeçalho', '20 bytes (padrão, sem opções; até 60 bytes)', '8 bytes (fixo)'],
        ['Sobrecarga (overhead)', 'Maior', 'Mínima (baixa latência)'],
        ['PDU', 'Segmento', 'Datagrama'],
        ['Aplicações típicas', 'HTTP, HTTPS, FTP, SMTP, SSH, POP3, IMAP', 'VoIP, videoconferência, DNS, DHCP, TFTP, SNMP'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Anatomia do Cabeçalho TCP (20 Bytes) vs. Cabeçalho UDP (8 Bytes)',
    },
    {
      tipo: 'codigo',
      titulo: 'Comparação Estrutural dos Cabeçalhos (Largura de 32 bits por linha)',
      linguagem: 'text',
      codigo:
        '=== CABEÇALHO TCP (20 bytes mínimos = 5 linhas de 32 bits) ===\n' +
        ' 0                   1                   2                   3\n' +
        ' 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1\n' +
        '+-------------------------------+-------------------------------+\n' +
        '|     Porta de Origem (16)      |     Porta de Destino (16)     |\n' +
        '+-------------------------------+-------------------------------+\n' +
        '|                    Número de Sequência (32)                   |\n' +
        '+---------------------------------------------------------------+\n' +
        '|                  Número de Confirmação / ACK (32)             |\n' +
        '+-------+-----------+-----------+-------------------------------+\n' +
        '|HdrLen | Reservado |  Flags(6) |     Tamanho da Janela (16)    |\n' +
        '+-------+-----------+-----------+-------------------------------+\n' +
        '|         Checksum (16)         |     Ponteiro Urgente (16)     |\n' +
        '+-------------------------------+-------------------------------+\n\n' +
        '=== CABEÇALHO UDP (8 bytes fixos = 2 linhas de 32 bits) ===\n' +
        '+-------------------------------+-------------------------------+\n' +
        '|     Porta de Origem (16)      |     Porta de Destino (16)     |\n' +
        '+-------------------------------+-------------------------------+\n' +
        '|        Comprimento (16)       |         Checksum (16)         |\n' +
        '+-------------------------------+-------------------------------+',
      observacao:
        'O cabeçalho TCP possui 10 campos fixos em 20 bytes (160 bits), enquanto o UDP possui apenas 4 campos em 8 bytes (64 bits).',
    },
    {
      tipo: 'tabela',
      legenda: 'Descrição técnica dos campos do cabeçalho TCP (20 bytes padrão)',
      cabecalhos: ['Campo TCP', 'Tamanho', 'Função Técnica'],
      linhas: [
        ['Porta de Origem', '16 bits', 'Identifica a aplicação/processo remetente no host de origem'],
        ['Porta de Destino', '16 bits', 'Identifica o serviço ou aplicação destinatária no host remoto'],
        ['Número de Sequência (SEQ)', '32 bits', 'Indica a posição do primeiro byte de dados do segmento para remontagem ordenada'],
        ['Número de Confirmação (ACK)', '32 bits', 'Indica o próximo número de sequência (byte) esperado pelo receptor'],
        ['Comprimento do Cabeçalho', '4 bits', 'Tamanho do cabeçalho TCP em palavras de 32 bits (valor mínimo 5 = 20 bytes)'],
        ['Reservado', '6 bits', 'Bits reservados para uso futuro (zerados no padrão clássico)'],
        ['Bits de Controle (Flags)', '6 bits', 'Define o propósito do segmento (URG, ACK, PSH, RST, SYN, FIN)'],
        ['Tamanho da Janela (Window)', '16 bits', 'Informa quantos bytes o receptor aceita receber (controle de fluxo)'],
        ['Checksum', '16 bits', 'Verifica a integridade de erros no cabeçalho e nos dados do segmento'],
        ['Ponteiro Urgente', '16 bits', 'Indica o fim dos dados urgentes quando a flag URG está ativada'],
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Descrição técnica dos campos do cabeçalho UDP (8 bytes fixos)',
      cabecalhos: ['Campo UDP', 'Tamanho', 'Função Técnica'],
      linhas: [
        ['Porta de Origem', '16 bits', 'Identifica o processo remetente (opcional se não houver resposta esperada)'],
        ['Porta de Destino', '16 bits', 'Identifica o serviço destinatário no servidor ou cliente'],
        ['Comprimento (Length)', '16 bits', 'Tamanho total em bytes do datagrama UDP (cabeçalho de 8 bytes + payload)'],
        ['Checksum', '16 bits', 'Verificação de integridade do cabeçalho e dados (opcional em IPv4, obrigatório em IPv6)'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em aplicações de solicitação e resposta curtas como DNS e DHCP, o UDP evita o custo de estabelecer e encerrar uma sessão TCP completa apenas para trocar duas mensagens pequenas. Se a resposta não chegar em poucos segundos, o próprio cliente simplesmente reenvia a consulta.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Questões da Cesgranrio adoram cobrar os tamanhos mínimos dos cabeçalhos e a classificação stateful/stateless: TCP = 20 bytes (160 bits), stateful, 10 campos; UDP = 8 bytes (64 bits), stateless, 4 campos (Porta Origem, Porta Destino, Comprimento e Checksum). Atenção: o UDP POSSUI campo Checksum para verificação de integridade — ele apenas não realiza retransmissão automática!',
    },
  ],
  practiceQuestions: questoes14_2,
};
