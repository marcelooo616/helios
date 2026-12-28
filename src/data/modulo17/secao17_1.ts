import type { LessonSection } from '../../types/course';
import { questoes17_1 } from './questoes/q17_1';

export const secao17_1: LessonSection = {
  id: 'mod17-sec1',
  numero: '17.1',
  titulo: 'Dispositivos, Topologia, Endereçamento e Redundância em Redes Pequenas',
  tempoLeituraMin: 7,
  palavrasChave: [
    'rede pequena',
    'topologia',
    'selecao de dispositivos',
    'enderecamento IP',
    'redundancia',
    'ponto unico de falha',
    'downtime',
    'WAN',
  ],
  resumoCurto:
    'Características das topologias de redes pequenas, critérios de seleção de dispositivos, planejamento do esquema de endereçamento IP e design com redundância.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'A maioria das empresas opera com redes de pequeno porte cujo projeto costuma ser simples — o que não significa trivial ou isento de rigor técnico. Tipicamente, uma rede pequena possui uma única conexão com a WAN (fornecida por DSL, cabo ou enlace Ethernet dedicado) e é gerenciada por um único técnico interno ou profissional contratado, diferentemente das grandes redes corporativas que demandam equipes completas de TI para operação, segurança e suporte.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Critérios para Seleção de Dispositivos de Rede',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Antes de adquirir roteadores, switches ou pontos de acesso sem fio para uma rede pequena, o administrador deve avaliar fatores técnicos e financeiros que garantam aderência à demanda atual e capacidade de crescimento.',
    },
    {
      tipo: 'tabela',
      legenda: 'Fatores fundamentais na seleção de dispositivos para uma rede pequena',
      cabecalhos: ['Fator de Seleção', 'O que Avaliar no Projeto', 'Impacto Operacional'],
      linhas: [
        [
          'Custo',
          'Orçamento disponível versus recursos entregues (custo-benefício)',
          'Evita subdimensionamento ou gastos excessivos com funções ociosas',
        ],
        [
          'Velocidade e Tipos de Portas',
          'Portas Fast Ethernet, Gigabit, SFP/fibra, PoE para telefones IP e APs',
          'Garante compatibilidade com cabeamento, servidores e dispositivos alimentados via rede',
        ],
        [
          'Expansibilidade',
          'Quantidade de portas livres, slots modulares e suporte a empilhamento',
          'Permite escalonar a rede conforme a empresa cresce sem trocar todo o hardware',
        ],
        [
          'Recursos e Serviços do SO',
          'Segurança, VLANs, QoS, roteamento, VoIP e suporte a gerenciamento remoto (SSH)',
          'Define a capacidade do equipamento de atender requisitos de tráfego e proteção',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Planejamento do Esquema de Endereçamento IP',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Ao implementar uma rede, o esquema de endereçamento IP deve ser planejado e documentado criteriosamente. Cada dispositivo na rede precisa possuir um endereço IP único e exclusivo. Organizar faixas de endereços por categoria de equipamento simplifica drasticamente a identificação de ativos e acelera a solução de problemas (troubleshooting).',
    },
    {
      tipo: 'tabela',
      legenda: 'Exemplo de plano de endereçamento IP documentado na sub-rede 192.168.10.0/24',
      cabecalhos: ['Categoria de Dispositivo', 'Exemplos', 'Faixa Reservada', 'Atribuição'],
      linhas: [
        ['Dispositivos intermediários', 'Roteador (gateway), switches, access points', '192.168.10.1 a .10', 'Estática'],
        ['Servidores internos', 'Servidor de arquivos, DNS, e-mail, banco de dados', '192.168.10.11 a .30', 'Estática'],
        ['Periféricos de rede', 'Impressoras, câmeras de segurança IP', '192.168.10.31 a .50', 'Estática'],
        ['Dispositivos finais (usuários)', 'Estações cabeadas e dispositivos sem fio', '192.168.10.51 a .254', 'Dinâmica (DHCP)'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Redundância e Eliminação de Pontos Únicos de Falha',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Um objetivo central no design de qualquer rede é preservar a produtividade dos funcionários e minimizar o tempo de inatividade (downtime). Para isso, o projeto deve incorporar redundância, eliminando pontos únicos de falha (SPOF — Single Point of Failure) nas áreas críticas do negócio.',
    },
    {
      tipo: 'lista',
      titulo: 'Pilares práticos da redundância em redes pequenas',
      itens: [
        {
          rotulo: 'Equipamentos duplicados',
          texto:
            'Instalar dois roteadores ou switches em segmentos críticos para que, em caso de falha de hardware de um equipamento, o outro assuma o encaminhamento automaticamente.',
        },
        {
          rotulo: 'Links WAN redundantes',
          texto:
            'Contratar circuitos de dados de duas operadoras distintas (por exemplo, fibra dedicada principal e link cabo/DSL secundário), protegendo a operação contra rompimentos externos.',
        },
        {
          rotulo: 'Enlaces internos redundantes',
          texto:
            'Fornecer caminhos físicos alternativos entre switches e servidores críticos, garantindo continuidade mesmo diante de falha em um cabo ou porta.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Mesmo em uma rede com apenas 20 máquinas, reservar os primeiros endereços da sub-rede para roteador, switches, APs, servidores e impressoras evita que um reboot ou troca de lease DHCP tire serviços do ar e permite saber imediatamente, apenas olhando um log de erro, se o IP pertence a um servidor ou a um celular no Wi-Fi.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Em questões de projeto de redes pequenas, a Cesgranrio costuma cobrar a inclusão obrigatória de dispositivos intermediários (switches e access points) e periféricos (impressoras e câmeras) no esquema de endereçamento IP, além da combinação de equipamentos duplicados + links de duas operadoras como mecanismo clássico de redundância.',
    },
  ],
  practiceQuestions: questoes17_1,
};
