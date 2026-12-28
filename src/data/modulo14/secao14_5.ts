import type { LessonSection } from '../../types/course';
import { questoes14_5 } from './questoes/q14_5';

export const secao14_5: LessonSection = {
  id: 'mod14-sec5',
  numero: '14.5',
  titulo: 'Confiabilidade TCP: SEQ, ACK, Retransmissão e SACK',
  tempoLeituraMin: 8,
  palavrasChave: [
    'número de sequência',
    'isn',
    'ack',
    'expectational acknowledgment',
    'retransmissão',
    'sack',
    'confirmação seletiva',
    'entrega ordenada',
  ],
  resumoCurto:
    'Rastreamento byte a byte com SEQ e ISN, regra do ACK de expectativa (SEQ + bytes recebidos), reordenação de segmentos fora de ordem, temporizador de retransmissão e ganho de eficiência do SACK.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Como a camada de rede (IP) pode rotear pacotes por caminhos distintos com atrasos diferentes ou descartar pacotes em filas congestionadas, os segmentos TCP podem chegar fora de ordem ou se perder completamente no trajeto. A confiabilidade do TCP nasce da combinação entre numeração de bytes (SEQ), confirmações de expectativa (ACK), temporizadores de retransmissão e extensões como o SACK.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Número de Sequência (SEQ) e Regra do ACK de Expectativa',
    },
    {
      tipo: 'paragrafo',
      texto:
        'No início da sessão, cada host gera um Número de Sequência Inicial (ISN) pseudoaleatório — medida importante para dificultar ataques de sequestro de sessão. O campo SEQ do TCP não conta "número de pacotes", mas sim a posição em bytes do primeiro byte de payload transportado naquele segmento. Ao receber dados sem erro, o receptor envia um número de confirmação (ACK) seguindo a regra do Expectational Acknowledgment (confirmação de expectativa): o valor do ACK corresponde exatamente ao próximo byte que o receptor espera receber.',
    },
    {
      tipo: 'codigo',
      titulo: 'Cálculo Passo a Passo de SEQ e ACK (Regra dos Bytes)',
      linguagem: 'text',
      codigo:
        'Fórmula geral para segmentos com dados:\n' +
        '  ACK enviado pelo receptor = SEQ recebido + Quantidade de bytes de payload recebidos\n\n' +
        'Exemplo 1 (Handshake + 1º envio de dados):\n' +
        '  1) Host A -> Host B: [SYN]       SEQ = 100   (0 bytes de dados; SYN consome 1)\n' +
        '  2) Host B -> Host A: [SYN, ACK]  SEQ = 500,  ACK = 101\n' +
        '  3) Host A -> Host B: [ACK]       SEQ = 101,  ACK = 501\n' +
        '  4) Host A -> Host B: [PSH, ACK]  SEQ = 101,  Payload = 10 bytes (bytes 101..110)\n' +
        '  5) Host B -> Host A: [ACK]       SEQ = 501,  ACK = 111  (101 + 10 = próximo byte)\n\n' +
        'Exemplo 2 (Transferência com segmentos de 1.460 bytes):\n' +
        '  Segmento 1: SEQ = 1,     Payload = 1460 bytes  -> Próximo esperado: 1461\n' +
        '  Segmento 2: SEQ = 1461,  Payload = 1460 bytes  -> Próximo esperado: 2921\n' +
        '  Host B envia ACK cumulativo = 2921 (confirma todos os bytes de 1 até 2920).',
      observacao:
        'O ACK cumulativo indica que TODOS os bytes anteriores ao valor informado foram recebidos corretamente e em ordem.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Entrega Ordenada e Remontagem no Destino',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Se o Host A enviar os segmentos 1, 2, 3, 4, 5 e 6, mas devido a roteamento dinâmico eles chegarem ao Host B na ordem 1, 2, 6, 5, 4, 3, o TCP não descarta os segmentos adiantados nem os entrega fora de ordem à aplicação. Ele armazena temporariamente os segmentos fora de sequência no buffer de recepção, aguarda a chegada dos intervalos faltantes e utiliza o campo SEQ para remontar o fluxo perfeitamente ordenado (1, 2, 3, 4, 5, 6) antes de entregá-lo à Camada de Aplicação.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Retransmissão Tradicional vs. SACK (Selective Acknowledgment)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para cada segmento transmitido, o remetente mantém um temporizador de retransmissão. Caso o ACK correspondente não chegue antes de o temporizador expirar, o TCP assume perda no caminho e retransmite os dados. Sem o recurso SACK, o receptor só consegue confirmar até o último byte contíguo recebido (ACK cumulativo), o que pode forçar o remetente a retransmitir segmentos que já haviam chegado ao destino após o ponto da perda.',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Com a opção SACK (Selective Acknowledgment — RFC 2018), negociada durante o Three-Way Handshake, o receptor inclui no cabeçalho TCP blocos indicando exatamente quais segmentos não contíguos foram recebidos com sucesso. Assim, o remetente retransmite apenas os segmentos efetivamente perdidos, economizando largura de banda e reduzindo o tempo de recuperação.',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparação de comportamento diante da perda dos segmentos 3 e 4 em uma rajada de 10 segmentos',
      cabecalhos: ['Mecanismo', 'Informação retornada pelo Receptor', 'O que o Remetente Retransmite'],
      linhas: [
        ['TCP Tradicional (ACK Cumulativo)', 'Confirma apenas até o segmento 2 (próximo esperado = 3)', 'Pode retransmitir a partir do segmento 3 em diante (3, 4, 5, 6, 7, 8, 9, 10)'],
        ['TCP com SACK (Confirmação Seletiva)', 'Confirma até o segmento 2 e sinaliza recebimento de 5 a 10 via opção SACK', 'Retransmite exclusivamente os segmentos perdidos (3 e 4)'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em enlaces WAN de longa distância com alta latência e perda eventual de pacotes (como links corporativos MPLS entre unidades remotas), o SACK é decisivo para manter o throughput estável: em vez de desperdiçar banda reenviando dezenas de segmentos já recebidos no buffer do destino, o TCP corrige cirurgicamente apenas os buracos da sequência.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Questões de cálculo de SEQ e ACK aparecem com frequência em provas de nível técnico/superior. Regra de ouro: se o host envia um segmento com SEQ = X e L bytes de dados, o ACK de confirmação será X + L (e não X + L - 1 nem X + 1). Lembre também que o SACK precisa ser suportado e negociado por ambos os hosts no handshake.',
    },
  ],
  practiceQuestions: questoes14_5,
};
