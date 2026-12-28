import type { LessonSection } from '../../types/course';
import { questoes6_4 } from './questoes/q6_4';

export const secao6_4: LessonSection = {
  id: 'mod6-sec4',
  numero: '6.4',
  titulo: 'Formato e Campos do Quadro de Enlace de Dados',
  tempoLeituraMin: 6,
  palavrasChave: [
    'quadro',
    'frame',
    'cabecalho',
    'header',
    'dados',
    'payload',
    'trailer',
    'fcs',
    'crc',
    'deteccao de erros',
    'campo tipo',
    'controle de fluxo',
    'delimitador',
  ],
  resumoCurto:
    'Estrutura geral de um quadro de Camada 2 (cabeçalho, dados e trailer), descrição dos campos genéricos comuns e comportamento na detecção de erros.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Ao preparar um pacote da camada de rede para viajar pelo meio físico, a camada de enlace o encapsula em uma PDU denominada quadro (frame). Embora existam diferentes protocolos de Camada 2 (como Ethernet, IEEE 802.11, PPP, HDLC e Frame Relay) — cada qual com seu formato específico e tamanho próprio de campos —, todos seguem uma organização lógica comum composta por três partes: Cabeçalho, Dados e Trailer.',
    },
    {
      tipo: 'codigo',
      titulo: 'Estrutura genérica de um quadro de Camada 2',
      linguagem: 'text',
      codigo: `+------------------------------------+------------------+------------------------------+
|             CABEÇALHO              |      DADOS       |           TRAILER            |
+-----------+-------------+----------+------------------+----------------+-------------+
| Início do | Endereça-   | Tipo |   | Pacote L3        | Detecção de    | Fim do      |
| Quadro    | mento       |      | C | (ex.: IPv4/IPv6) | Erros (FCS)    | Quadro      |
|           | (orig/dest) |      | t |                  |                |             |
+-----------+-------------+------+---+------------------+----------------+-------------+
  <--- Informações de controle e entrega local --->  <-- Carga útil -->  <-- Integridade -->`,
      observacao:
        'O cabeçalho precede o pacote L3 com informações de controle e endereçamento; o trailer fecha o quadro com o mecanismo de detecção de erros.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Função dos Campos Genéricos do Quadro',
    },
    {
      tipo: 'tabela',
      legenda: 'Campos genéricos presentes nos protocolos de Camada de Enlace',
      cabecalhos: ['Campo', 'Parte do Quadro', 'Finalidade Técnica'],
      linhas: [
        [
          'Início do Quadro (Frame Start)',
          'Cabeçalho',
          'Delimita o começo exato do quadro para que a interface receptora reconheça e sincronize a recepção dos bits.',
        ],
        [
          'Endereçamento (Addressing)',
          'Cabeçalho',
          'Identifica os nós de origem e destino responsáveis pela entrega local dentro daquele enlace.',
        ],
        [
          'Tipo (Type)',
          'Cabeçalho',
          'Indica qual protocolo de Camada 3 está encapsulado na área de dados (ex.: IPv4 ou IPv6), orientando o desencapsulamento.',
        ],
        [
          'Controle (Control)',
          'Cabeçalho',
          'Fornece serviços de controle do enlace, destacando-se o controle de fluxo para evitar que o transmissor sobrecarregue o receptor.',
        ],
        [
          'Dados (Data / Payload)',
          'Área de Dados',
          'Transporta os dados úteis provenientes das camadas superiores (o pacote L3 completo encapsulado).',
        ],
        [
          'Detecção de Erros (Error Detection / FCS)',
          'Trailer',
          'Contém um valor calculado sobre o conteúdo do quadro (como CRC/FCS) para detectar bits corrompidos durante a transmissão.',
        ],
        [
          'Fim do Quadro (Frame Stop)',
          'Trailer',
          'Delimita o encerramento do quadro no meio físico, indicando ao receptor o término da transmissão daquela unidade.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comportamento diante de Quadros Corrompidos',
    },
    {
      tipo: 'lista',
      titulo: 'O que acontece quando há erro de transmissão na Camada 2',
      itens: [
        {
          rotulo: 'Cálculo na origem',
          texto:
            'Antes de enviar o quadro ao meio físico, a NIC de origem calcula um resumo matemático (FCS — Frame Check Sequence) e o grava no trailer.',
        },
        {
          rotulo: 'Conferência no destino',
          texto:
            'Ao receber o quadro, a NIC de destino refaz o cálculo sobre os bits recebidos e compara o resultado com o valor contido no trailer.',
        },
        {
          rotulo: 'Descarte imediato em caso de divergência',
          texto:
            'Se os valores não coincidirem, conclui-se que houve corrupção em trânsito: o quadro é rejeitado e descartado sem ser entregue à Camada 3. O contador de erros CRC da interface é incrementado.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em switches e roteadores Cisco IOS, o comando show interfaces exibe o contador "CRC" (Cyclic Redundancy Check). Se esse contador crescer continuamente em uma porta específica, o problema raramente é de roteamento IP: costuma indicar cabo de par trançado danificado, conector mal crimpado, interferência eletromagnética ou incompatibilidade de duplex (duplex mismatch).',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Fique atento a duas pegadinhas recorrentes: (1) o mecanismo de detecção de erros (FCS/CRC) fica no TRAILER, não no cabeçalho, e verifica apenas integridade (não fornece criptografia nem confidencialidade); (2) não confunda o campo Tipo (identifica o protocolo L3 encapsulado) com o campo Controle (inclui controle de fluxo).',
    },
  ],
  practiceQuestions: questoes6_4,
};
