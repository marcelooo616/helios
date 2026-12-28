import type { LessonSection } from '../../types/course';
import { questoes8_2 } from './questoes/q8_2';

export const secao8_2: LessonSection = {
  id: 'mod8-sec2',
  numero: '8.2',
  titulo: 'Estrutura e Campos do Pacote IPv4',
  tempoLeituraMin: 8,
  palavrasChave: [
    'cabecalho ipv4',
    '20 bytes',
    'versao',
    'ihl',
    'diffserv',
    'ttl',
    'protocolo',
    'checksum',
    'fragmentacao',
    'limitacoes ipv4',
  ],
  resumoCurto:
    'Análise detalhada de cada campo do cabeçalho IPv4 (20 bytes mínimos), mecanismo do TTL, campos de fragmentação e limitações que motivaram o IPv6.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O cabeçalho IPv4 reúne informações em formato binário usadas por todos os dispositivos de camada 3 (hosts e roteadores) para processar e encaminhar o pacote na direção correta. Sem campos opcionais, o cabeçalho IPv4 possui exatamente 20 bytes (160 bits) de comprimento, podendo expandir-se até 60 bytes quando opções são incluídas.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Campos do Cabeçalho IPv4',
    },
    {
      tipo: 'tabela',
      legenda: 'Detalhamento dos principais campos do cabeçalho IPv4 (RFC 791)',
      cabecalhos: ['Campo', 'Tamanho', 'Função Principal'],
      linhas: [
        ['Versão (Version)', '4 bits', 'Identifica a versão do protocolo IP; no IPv4 contém 0100 (decimal 4).'],
        [
          'IHL (Internet Header Length)',
          '4 bits',
          'Indica o tamanho do cabeçalho em palavras de 32 bits (valor mínimo 5 = 20 bytes), pois há campos opcionais variáveis.',
        ],
        [
          'DS / DiffServ (antigo ToS)',
          '8 bits',
          'Utilizado para QoS (Qualidade de Serviço), permitindo marcar e priorizar pacotes (inclui DSCP e ECN).',
        ],
        [
          'Tamanho Total (Total Length)',
          '16 bits',
          'Define o tamanho inteiro do pacote IPv4 em bytes (cabeçalho + carga útil).',
        ],
        [
          'Identificação, Flags e Deslocamento',
          '16 + 3 + 13 bits',
          'Controlam a fragmentação e permitem ao destino reordenar e remontar corretamente os fragmentos recebidos.',
        ],
        [
          'TTL (Time to Live / Tempo de Vida)',
          '8 bits',
          'Limita a permanência do pacote na rede para evitar loops infinitos. Decrementado em 1 a cada salto de roteador.',
        ],
        [
          'Protocolo (Protocol)',
          '8 bits',
          'Identifica o protocolo de camada superior encapsulado no payload (ex.: ICMP = 1, TCP = 6, UDP = 17).',
        ],
        [
          'Checksum do Cabeçalho',
          '16 bits',
          'Verifica a integridade apenas do cabeçalho IPv4. Deve ser recalculado por cada roteador porque o TTL é alterado.',
        ],
        [
          'Endereço IPv4 de Origem',
          '32 bits (4 bytes)',
          'Identifica logicamente o host que originou o pacote.',
        ],
        [
          'Endereço IPv4 de Destino',
          '32 bits (4 bytes)',
          'Identifica logicamente o host ou rede de destino final do pacote.',
        ],
        [
          'Opções e Preenchimento',
          'Variável (0–40 bytes)',
          'Campos opcionais raramente usados no tráfego cotidiano; exigem preenchimento para fechar múltiplos de 32 bits.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Funcionamento do TTL e dos Campos de Fragmentação',
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo prático de decremento do TTL salto a salto',
      linguagem: 'text',
      codigo:
        'Host Origem  --[ TTL = 64 ]-->  R1  --[ TTL = 63 ]-->  R2  --[ TTL = 62 ]-->  Destino\n\n' +
        'Regra de descarte por loop de roteamento:\n' +
        'Roteador recebe pacote com TTL = 1  -->  decrementa para TTL = 0  -->  DESCARTA o pacote',
      observacao:
        'Quando o roteador descarta um pacote porque o TTL atingiu zero, ele impede que o tráfego circule indefinidamente em um loop e pode notificar a origem usando ICMP (Time Exceeded).',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando ocorre fragmentação, um pacote grande é quebrado em múltiplos fragmentos (por exemplo, fragmentos 1, 2 e 3). Como esses fragmentos podem percorrer rotas distintas e chegar fora de ordem ao destino, o host receptor utiliza conjuntamente os campos Identificação (para saber que pertencem ao mesmo pacote original), Flags (indicando se há mais fragmentos a caminho) e Deslocamento do Fragmento (indicando a posição relativa de cada parte) para remontar os dados na ordem exata.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Três Principais Limitações do IPv4',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Esgotamento de endereços IPv4',
          texto:
            'Com apenas 32 bits, o espaço total oferece aproximadamente 4,3 bilhões de endereços. Os registros regionais de internet (como o Registro.br no Brasil e demais RIRs) já esgotaram seus estoques livres de endereços IPv4 públicos.',
        },
        {
          rotulo: 'Falta de conectividade ponto a ponto (end-to-end)',
          texto:
            'Para prolongar a vida útil do IPv4, adotaram-se endereços privados combinados com NAT. Embora eficazes para economizar endereços públicos, esses mecanismos impedem que hosts se comuniquem diretamente ponta a ponta com endereços públicos exclusivos.',
        },
        {
          rotulo: 'Aumento da complexidade de rede e latência',
          texto:
            'O NAT obriga roteadores de borda a manter tabelas de tradução de estado e reescrever cabeçalhos IP (e muitas vezes portas TCP/UDP), elevando a complexidade operacional, dificultando diagnósticos e introduzindo latência adicional.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Ferramentas de diagnóstico como tracert (Windows) e traceroute (Linux/Cisco IOS) exploram exatamente o campo TTL do cabeçalho IPv4: enviam sondas com TTL = 1, depois TTL = 2, TTL = 3 e assim por diante, revelando o endereço IP de cada roteador no caminho conforme o TTL zera salto a salto.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção a duas confusões recorrentes em provas da Cesgranrio: primeiro, o Header Checksum do IPv4 protege apenas o cabeçalho IP, não a carga útil (payload); segundo, o campo Protocolo identifica o protocolo da camada superior (TCP = 6, UDP = 17, ICMP = 1) e não deve ser confundido com portas TCP/UDP.',
    },
  ],
  practiceQuestions: questoes8_2,
};
