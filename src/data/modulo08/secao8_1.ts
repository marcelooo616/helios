import type { LessonSection } from '../../types/course';
import { questoes8_1 } from './questoes/q8_1';

export const secao8_1: LessonSection = {
  id: 'mod8-sec1',
  numero: '8.1',
  titulo: 'Características e Operações da Camada de Rede',
  tempoLeituraMin: 7,
  palavrasChave: [
    'camada de rede',
    'ip',
    'ipv4',
    'ipv6',
    'encapsulamento',
    'sem conexao',
    'melhor esforco',
    'independente do meio',
    'mtu',
    'fragmentacao',
  ],
  resumoCurto:
    'Operações fundamentais da camada 3 (endereçamento, encapsulamento e roteamento), características de baixa sobrecarga do IP e influência da MTU.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A camada de rede (Camada 3 do modelo OSI) fornece os serviços necessários para permitir que dispositivos finais troquem dados através de redes locais e inter-redes. Seus dois principais protocolos são o IPv4 (Internet Protocol version 4) e o IPv6 (Internet Protocol version 6), ambos responsáveis por transportar pacotes da origem até o destino final.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Quatro Operações Básicas da Camada de Rede',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Endereçamento dos dispositivos finais',
          texto:
            'Cada dispositivo final recebe um endereço IP lógico único na rede para permitir sua identificação tanto como origem quanto como destino.',
        },
        {
          rotulo: 'Encapsulamento',
          texto:
            'A camada de rede encapsula a PDU da camada de transporte (segmento TCP ou datagrama UDP) em um pacote IP, adicionando um cabeçalho IP com informações de controle e endereçamento lógico.',
        },
        {
          rotulo: 'Roteamento',
          texto:
            'Roteadores analisam o endereço IP de destino contido no pacote e selecionam o melhor caminho para encaminhá-lo através de uma ou mais redes até o destino.',
        },
        {
          rotulo: 'Desencapsulamento',
          texto:
            'Ao chegar ao host de destino, a camada de rede verifica o endereço IP de destino, remove o cabeçalho IP e entrega a carga útil ao protocolo adequado da camada de transporte.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Encapsulamento IP e Invariabilidade dos Endereços Lógicos',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Durante o encapsulamento, os dados gerados na aplicação são segmentados na camada de transporte e encapsulados em um pacote IP na camada de rede. Um princípio essencial dessa operação é que os endereços IP de origem e de destino permanecem inalterados desde a saída da origem até a chegada ao destino — diferentemente dos endereços físicos MAC, que são reescritos a cada salto.',
    },
    {
      tipo: 'codigo',
      titulo: 'Fluxo de encapsulamento até a camada de rede',
      linguagem: 'text',
      codigo:
        '[ Dados da Aplicação ]\n' +
        '        |\n' +
        '        v  (Camada 4 - Transporte)\n' +
        '[ Cabeçalho TCP/UDP | Dados ]\n' +
        '        |\n' +
        '        v  (Camada 3 - Rede)\n' +
        '[ Cabeçalho IP (IP Origem / IP Destino) | Cabeçalho TCP/UDP | Dados ]\n' +
        '\\________________________ Pacote IP ________________________/',
      observacao:
        'Observação: a única exceção prática que altera o endereço IPv4 em trânsito é o uso de NAT (Network Address Translation) em roteadores de borda, tema estudado em módulos avançados.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Características Principais do Protocolo IP',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O protocolo IP foi projetado especificamente para operar com baixa sobrecarga (overhead), concentrando-se exclusivamente em entregar o pacote rapidamente até o destino. Para isso, ele apresenta três características estruturais fundamentais:',
    },
    {
      tipo: 'tabela',
      legenda: 'Características operacionais do protocolo IP (IPv4 e IPv6)',
      cabecalhos: ['Característica', 'Comportamento Técnico', 'O que NÃO é feito pelo IP'],
      linhas: [
        [
          'Sem conexão (Connectionless)',
          'Envia pacotes imediatamente sem estabelecer sessão prévia com o destino.',
          'Não realiza handshake, sincronização nem confirmação prévia de recebimento.',
        ],
        [
          'Melhor esforço (Best Effort / Não confiável)',
          'Encaminha pacotes sem garantia de entrega ou controle de erro na carga útil.',
          'Não retransmite pacotes perdidos ou corrompidos e não reordena pacotes fora de sequência.',
        ],
        [
          'Independente do meio físico',
          'Transporta pacotes sobre cabo coaxial, par trançado, fibra óptica ou enlaces sem fio.',
          'Não depende da tecnologia física utilizada no enlace subjacente.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'MTU e Fragmentação de Pacotes',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Embora o IP seja independente do meio físico, ele recebe da camada de enlace a informação sobre a MTU (Maximum Transmission Unit — Unidade Máxima de Transmissão), que define o maior tamanho de pacote aceito por aquele enlace (tipicamente 1500 bytes em redes Ethernet).',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Fragmentação no IPv4',
          texto:
            'Quando um roteador recebe um pacote IPv4 maior que a MTU da interface de saída, ele pode dividi-lo em pacotes menores (fragmentos). Como essa operação consome processamento e exige remontagem no destino, ela introduz latência na rede.',
        },
        {
          rotulo: 'Comportamento no IPv6',
          texto:
            'No IPv6, roteadores intermediários não fragmentam pacotes. Se um pacote exceder a MTU do enlace de saída, o roteador descarta-o e notifica a origem via ICMPv6 para que ela reduza o tamanho enviado.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Quando uma aplicação exige entrega confiável, controle de fluxo e ordenação dos dados (como transferências HTTP ou sessões SSH), essas funções são delegadas ao protocolo TCP na camada de transporte. O IP apenas move cada pacote com a menor sobrecarga possível; se um pacote sumir, é a camada superior quem solicita a retransmissão.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Cesgranrio frequentemente tenta atribuir ao IP funções típicas do TCP. Desconfie imediatamente de alternativas que afirmem que o protocolo IP estabelece conexão prévia (handshake), garante a entrega ordenada ou retransmite pacotes descartados. O IP é sempre sem conexão, de melhor esforço (não confiável) e independente do meio físico.',
    },
  ],
  practiceQuestions: questoes8_1,
};
