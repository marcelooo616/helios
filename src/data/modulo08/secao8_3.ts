import type { LessonSection } from '../../types/course';
import { questoes8_3 } from './questoes/q8_3';

export const secao8_3: LessonSection = {
  id: 'mod8-sec3',
  numero: '8.3',
  titulo: 'Pacote IPv6 e Comparativo com IPv4',
  tempoLeituraMin: 7,
  palavrasChave: [
    'ipv6',
    '128 bits',
    '40 bytes',
    'classe de trafego',
    'rotulo de fluxo',
    'flow label',
    'proximo cabecalho',
    'limite de saltos',
    'hop limit',
    'nat',
  ],
  resumoCurto:
    'Motivações e melhorias do IPv6, estrutura simplificada de 40 bytes fixos, tabela comparativa completa entre campos IPv4 e IPv6 e campos eliminados.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O IPv6 foi desenvolvido pela IETF para superar de forma definitiva as limitações estruturais do IPv4. Além de expandir drasticamente a capacidade de endereçamento, o protocolo redesenhou o cabeçalho de camada 3 para torná-lo mais simples, fixo e rápido de processar nos roteadores modernos.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Melhorias Trazidas pelo IPv6',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Espaço de endereçamento massivo',
          texto:
            'Passa de 32 bits (cerca de 4 bilhões de endereços no IPv4) para 128 bits, totalizando aproximadamente 340 undecilhões de endereços (3,4 × 10^38).',
        },
        {
          rotulo: 'Manipulação aprimorada de pacotes',
          texto:
            'Adota um cabeçalho base de tamanho fixo (40 bytes) com menos campos (apenas 8 campos), reduzindo o tempo de processamento exigido por cada roteador intermediário.',
        },
        {
          rotulo: 'Eliminação da necessidade de NAT',
          texto:
            'Com endereços públicos abundantes para cada dispositivo, o NAT deixa de ser necessário, restaurando a conectividade direta ponta a ponta e reduzindo a complexidade e latência da rede.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estrutura do Cabeçalho Base IPv6 (40 bytes fixos)',
    },
    {
      tipo: 'tabela',
      legenda: 'Os 8 campos do cabeçalho base IPv6 (RFC 8200)',
      cabecalhos: ['Campo IPv6', 'Tamanho', 'Função Técnica'],
      linhas: [
        ['Versão (Version)', '4 bits', 'Identifica a versão do protocolo; no IPv6 contém 0110 (decimal 6).'],
        [
          'Classe de Tráfego (Traffic Class)',
          '8 bits',
          'Equivalente ao DiffServ (antigo ToS) do IPv4; usado para classificação e priorização de QoS.',
        ],
        [
          'Rótulo de Fluxo (Flow Label)',
          '20 bits',
          'Campo novo do IPv6; sinaliza aos roteadores que pacotes do mesmo fluxo devem receber tratamento idêntico.',
        ],
        [
          'Tamanho da Carga Útil (Payload Length)',
          '16 bits',
          'Indica em bytes apenas o tamanho dos dados após o cabeçalho base de 40 bytes (inclui cabeçalhos de extensão).',
        ],
        [
          'Próximo Cabeçalho (Next Header)',
          '8 bits',
          'Equivalente ao campo Protocolo do IPv4; aponta para a PDU superior (TCP, UDP, ICMPv6) ou para um cabeçalho de extensão.',
        ],
        [
          'Limite de Saltos (Hop Limit)',
          '8 bits',
          'Equivalente ao TTL do IPv4; decrementado em 1 por cada roteador e descartado ao chegar a 0.',
        ],
        [
          'Endereço IPv6 de Origem',
          '128 bits (16 bytes)',
          'Identifica o endereço IPv6 da interface que originou o pacote.',
        ],
        [
          'Endereço IPv6 de Destino',
          '128 bits (16 bytes)',
          'Identifica o endereço IPv6 de destino final do pacote.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Comparativo Direto: Cabeçalho IPv4 vs. Cabeçalho IPv6',
    },
    {
      tipo: 'tabela',
      legenda: 'Equivalência e evolução dos campos entre IPv4 e IPv6',
      cabecalhos: ['Aspecto / Campo', 'IPv4', 'IPv6', 'Situação na Migração'],
      linhas: [
        ['Tamanho do endereço', '32 bits (4 bytes)', '128 bits (16 bytes)', 'Expandido'],
        ['Tamanho do cabeçalho base', '20 bytes (variável até 60)', '40 bytes (fixo)', 'Dobrou em bytes, mas fixou'],
        ['Versão', 'Versão (4 bits)', 'Versão (4 bits)', 'Mantido'],
        ['Qualidade de Serviço', 'DiffServ / antigo ToS', 'Classe de Tráfego (Traffic Class)', 'Renomeado'],
        ['Identificação de fluxo', 'Inexistente', 'Rótulo de Fluxo (20 bits)', 'Campo novo'],
        ['Comprimento', 'Tamanho Total (cab. + dados)', 'Tamanho da Carga Útil (só dados)', 'Alterado'],
        ['Protocolo encapsulado', 'Protocolo', 'Próximo Cabeçalho (Next Header)', 'Renomeado'],
        ['Prevenção de loops', 'TTL (Time to Live)', 'Limite de Saltos (Hop Limit)', 'Renomeado'],
        ['Tamanho do cabeçalho (IHL)', 'Presente (4 bits)', 'Removido', 'Desnecessário (fixo em 40 B)'],
        ['Identificação, Flags, Offset', 'Presentes', 'Removidos do cabeçalho base', 'Sem fragmentação em roteadores'],
        ['Header Checksum', 'Presente (16 bits)', 'Removido', 'Acelera roteamento (delegado a L2/L4)'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'A remoção do Header Checksum no IPv6 não torna a rede menos segura contra erros de transmissão. A integridade dos bits já é conferida na camada de enlace (FCS do quadro Ethernet) e nas camadas superiores (checksum do TCP/UDP). Sem precisar recalcular um checksum a cada salto, roteadores IPv6 encaminham pacotes com menor latência.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Pegadinha clássica: afirmar que o cabeçalho IPv6 é "menor em bytes" que o do IPv4 porque é mais simples. Errado! O cabeçalho base do IPv6 tem 40 bytes — o dobro dos 20 bytes mínimos do IPv4 — por causa dos endereços de 128 bits (32 bytes somando origem e destino). Ele é mais simples por ter menos campos e tamanho fixo, não por ocupar menos bytes.',
    },
  ],
  practiceQuestions: questoes8_3,
};
