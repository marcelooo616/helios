import type { LessonSection } from '../../types/course';
import { questoes14_1 } from './questoes/q14_1';

export const secao14_1: LessonSection = {
  id: 'mod14-sec1',
  numero: '14.1',
  titulo: 'Papel da Camada de Transporte e Multiplexação',
  tempoLeituraMin: 7,
  palavrasChave: [
    'camada de transporte',
    'camada 4',
    'segmentação',
    'remontagem',
    'multiplexação',
    'rastreamento de conversas',
    'comunicação lógica',
    'melhor esforço',
  ],
  resumoCurto:
    'Comunicação lógica entre aplicações em hosts distintos, responsabilidades da Camada 4, segmentação e remontagem de dados, multiplexação de conversas e relação com o protocolo IP.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Em uma estação de trabalho corporativa, um usuário pode abrir simultaneamente diversas abas de navegador, manter um cliente de e-mail sincronizado, participar de uma videoconferência e transferir arquivos via FTP — tudo pela mesma placa de rede. A camada responsável por garantir que os dados de cada aplicativo cheguem exatamente ao processo correto no host de destino é a Camada de Transporte (Camada 4 do modelo OSI e Camada de Transporte do modelo TCP/IP).',
    },
    {
      tipo: 'paragrafo',
      texto:
        'A Camada de Transporte estabelece a comunicação lógica fim a fim entre aplicações executadas em hosts diferentes. Ela atua como interface entre a Camada de Aplicação (que gera e consome os dados do usuário) e as camadas inferiores (Rede, Enlace e Física), que cuidam do roteamento e da transmissão efetiva pelos meios físicos. Por esse isolamento modular, os protocolos da Camada 4 não se preocupam se o enlace local utiliza Ethernet cabeada, fibra óptica ou Wi-Fi.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Responsabilidades da Camada de Transporte',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Rastreamento de conversas individuais',
          texto:
            'Cada fluxo ativo entre uma aplicação cliente e um servidor é monitorado de maneira independente, evitando que pacotes de uma aba web se misturem com o fluxo de um aplicativo de mensagens.',
        },
        {
          rotulo: 'Segmentação de dados e remontagem',
          texto:
            'Dados extensos vindos da camada de aplicação são divididos em blocos menores e gerenciáveis (segmentos ou datagramas) adequados aos limites do meio físico; no destino, a camada de transporte remonta esses blocos no fluxo original.',
        },
        {
          rotulo: 'Adição de informações de cabeçalho',
          texto:
            'Cada bloco recebe um cabeçalho de Camada 4 contendo identificadores essenciais — em especial os números de porta de origem e destino — que permitem direcionar o conteúdo ao processo correto.',
        },
        {
          rotulo: 'Identificação da aplicação',
          texto:
            'Ao receber dados das camadas inferiores, a Camada de Transporte lê o número de porta de destino no cabeçalho e entrega o payload ao serviço ou aplicativo correspondente no sistema operacional.',
        },
        {
          rotulo: 'Multiplexação de conversas',
          texto:
            'Como os dados foram divididos em pequenos segmentos, fluxos de diferentes aplicações podem ser intercalados no mesmo enlace físico simultaneamente, otimizando a largura de banda e impedindo que uma única transferência extensa monopolize a rede.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Camada de Rede (IP) vs. Camada de Transporte',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O protocolo IP (Camada 3) opera sob o modelo de melhor esforço (best-effort): sua função exclusiva é endereçar logicamente os hosts e encaminhar pacotes da origem até o destino através dos roteadores intermediários. O IP não verifica se o host de destino está acessível, não confirma entregas, não retransmite pacotes perdidos e não distingue qual aplicativo deve receber o conteúdo. Todas essas decisões — entrega confiável ou entrega rápida sem sobrecarga, bem como a separação por aplicativo — pertencem aos protocolos da Camada de Transporte (TCP e UDP).',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo de papéis entre a Camada de Rede (IP) e a Camada de Transporte (TCP/UDP)',
      cabecalhos: ['Aspecto', 'Camada de Rede (IP)', 'Camada de Transporte (TCP/UDP)'],
      linhas: [
        ['Escopo da comunicação', 'Host a host (endereçamento lógico de dispositivos)', 'Processo a processo (aplicação a aplicação entre hosts)'],
        ['Identificador principal', 'Endereço IP de origem e destino', 'Número de porta de origem e destino'],
        ['Unidade de dados (PDU)', 'Pacote', 'Segmento (TCP) ou Datagrama (UDP)'],
        ['Confiabilidade', 'Sempre melhor esforço (sem confirmação)', 'Opcional: confiável no TCP ou melhor esforço no UDP'],
        ['Segmentação de fluxos', 'Fragmentação de pacotes (IPv4) quando excede MTU', 'Segmentação de dados de aplicação e multiplexação de conversas'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Multiplexação de Múltiplas Conversas no Mesmo Enlace',
      linguagem: 'text',
      codigo:
        'Aplicações no Host A (IP 192.168.10.20):\n' +
        '  [Navegador HTTP]  -> Segmentos H1, H2, H3  (Porta Origem 49200 -> Destino 80)\n' +
        '  [Cliente E-mail]  -> Segmentos E1, E2      (Porta Origem 49201 -> Destino 25)\n' +
        '  [Chamada VoIP]    -> Datagramas V1, V2, V3 (Porta Origem 49202 -> Destino 5060)\n\n' +
        'Fluxo intercalado (multiplexado) trafegando no cabo Ethernet:\n' +
        '  | H1 | V1 | E1 | H2 | V2 | H3 | E2 | V3 |\n\n' +
        'Vantagem: se o segmento H2 se perder, apenas H2 precisa ser retransmitido,\n' +
        'e a chamada VoIP não fica bloqueada esperando o término do download HTTP.',
      observacao:
        'A segmentação reduz o custo de retransmissão em caso de erro e viabiliza a multiplexação de conversas concorrentes.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Sem segmentação e multiplexação, o download de uma imagem ISO de 4 GB ocuparia integralmente o enlace até o último byte, congelando chamadas VoIP, consultas DNS e sessões SSH. Ao fatiar o fluxo em segmentos de até ~1.460 bytes, o sistema operacional e os switches intercalam pacotes de todas as aplicações em milissegundos, criando a percepção de uso simultâneo contínuo.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Fundação Cesgranrio frequentemente testa a fronteira entre Camada 3 e Camada 4. Memorize: a Camada de Rede (IP) entrega pacotes entre hosts (endereços IP), enquanto a Camada de Transporte entrega dados entre processos/aplicações (números de porta), além de realizar segmentação, remontagem e multiplexação de conversas.',
    },
  ],
  practiceQuestions: questoes14_1,
};
