import type { LessonSection } from '../../types/course';
import { questoes6_2 } from './questoes/q6_2';

export const secao6_2: LessonSection = {
  id: 'mod6-sec2',
  numero: '6.2',
  titulo: 'Topologias de Rede Física e Lógica em WANs e LANs',
  tempoLeituraMin: 7,
  palavrasChave: [
    'topologia fisica',
    'topologia logica',
    'ponto a ponto',
    'hub-and-spoke',
    'malha',
    'mesh',
    'estrela',
    'estrela estendida',
    'barramento',
    'anel',
    'token ring',
    'wan',
    'lan',
  ],
  resumoCurto:
    'Diferença entre topologias física e lógica, documentação de rede e características das topologias WAN (ponto a ponto, hub-and-spoke e malha) e LAN (estrela, estrela estendida, barramento e anel).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Uma topologia de rede representa o arranjo e a forma de relacionamento entre os dispositivos de rede e suas interconexões. Para um administrador de infraestrutura, manter diagramas atualizados tanto da topologia física quanto da topologia lógica é indispensável: essa documentação facilita o entendimento geral da rede, acelera o diagnóstico de incidentes (troubleshooting) e permite que novos profissionais compreendam rapidamente a arquitetura do ambiente.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Topologia Física versus Topologia Lógica',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo direto entre Topologia Física e Topologia Lógica',
      cabecalhos: ['Aspecto', 'Topologia Física', 'Topologia Lógica'],
      linhas: [
        [
          'Foco principal',
          'Localização real dos dispositivos e interconexões físicas (cabos e enlaces).',
          'Conexões virtuais e forma como os dados circulam logicamente pela rede.',
        ],
        [
          'Informações típicas no diagrama',
          'Sala, rack, bastidor, prateleira, patch panels e trajeto dos cabos.',
          'Interfaces (portas), endereços IP, máscaras de sub-rede e rotas/VLANs.',
        ],
        [
          'Exemplo prático',
          'Servidor web na sala 2158, rack 2, bastidor 1, ligado ao switch 1 no rack 1.',
          'Host na rede 192.168.11.0 trafegando via gateway até o servidor em 192.168.10.0.',
        ],
        [
          'Uso na operação',
          'Substituição de hardware, cabeamento estruturado e auditoria patrimonial.',
          'Planejamento IP, análise de rotas, segurança e diagnóstico de conectividade.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Topologias Clássicas de Redes WAN',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em redes de longa distância (WANs), três topologias físicas são clássicas e equilibram de modos distintos simplicidade de protocolo, custo de enlaces e disponibilidade:',
    },
    {
      tipo: 'tabela',
      legenda: 'Topologias WAN: características, vantagens e limitações',
      cabecalhos: ['Topologia WAN', 'Descrição', 'Vantagem Principal', 'Limitação / Custo'],
      linhas: [
        [
          'Ponto a ponto (Point-to-Point)',
          'Mais comum em WANs. Interliga diretamente dois nós por um enlace dedicado.',
          'Simplifica drasticamente os protocolos WAN e o endereçamento (só há um par de nós).',
          'Não oferece caminho alternativo próprio caso o enlace único seja interrompido.',
        ],
        [
          'Hub-and-Spoke',
          'Um nó central (hub) interliga múltiplos nós periféricos (spokes) em formato radial.',
          'Reduz custos em relação à malha e centraliza o controle e a comunicação das filiais.',
          'O nó central constitui um ponto único de falha; tráfego entre filiais passa pelo hub.',
        ],
        [
          'Malha (Mesh)',
          'Os nós são interconectados com múltiplos caminhos (malha completa ou parcial).',
          'Alta disponibilidade e redundância: se um enlace falha, há rotas alternativas.',
          'Maior custo de contratação de enlaces, portas de roteador e complexidade operacional.',
        ],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Visualização esquemática das topologias WAN e cálculo de malha completa',
      linguagem: 'text',
      codigo: `Ponto a Ponto:         Hub-and-Spoke:          Malha Completa (4 nós):
  [A] ---- [B]              [B]                      [A] ---- [B]
                             |                       |  \\  /  |
                        [C]-[Hub]-[D]                |   \\/   |
                             |                       |   /\\   |
                            [E]                      [C] ---- [D]

Fórmula de enlaces bidirecionais em malha completa (Full Mesh):
  Enlaces = n * (n - 1) / 2
  - Para 4 nós: 4 * 3 / 2 = 6 enlaces
  - Para 6 nós: 6 * 5 / 2 = 15 enlaces`,
      observacao:
        'Em malha completa, o número de enlaces cresce quadraticamente com a quantidade de sites, explicando o custo elevado desse modelo.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Topologias Clássicas de Redes LAN',
    },
    {
      tipo: 'lista',
      titulo: 'As quatro topologias clássicas em redes locais (LANs)',
      itens: [
        {
          rotulo: 'Estrela (Star)',
          texto:
            'É a topologia mais utilizada em LANs modernas. Todos os dispositivos finais são conectados diretamente a um nó central (normalmente um switch), facilitando manutenção, diagnóstico e isolamento de falhas por porta.',
        },
        {
          rotulo: 'Estrela Estendida (Extended Star)',
          texto:
            'Formada quando duas ou mais topologias em estrela são interconectadas entre si por meio de seus nós centrais (ex.: switches de acesso conectados a switches de distribuição).',
        },
        {
          rotulo: 'Barramento (Bus)',
          texto:
            'Topologia legada em que todos os dispositivos compartilhavam um único cabo coaxial, interligados por conectores T. Embora obsoleta em LANs corporativas, o conceito de meio compartilhado coaxial ainda aparece em redes de TV a cabo.',
        },
        {
          rotulo: 'Anel (Ring)',
          texto:
            'Topologia em que cada nó se conecta ao próximo formando um circuito fechado. Foi muito utilizada em redes legadas Token Ring; atualmente é aplicada principalmente em backbones de fibra óptica visando alta disponibilidade e resiliência.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em grandes prédios corporativos, a topologia física quase sempre combina Estrela nos andares (estações ligadas aos switches de cada rack) com Estrela Estendida no backbone vertical (switches dos andares ligados ao switch central do datacenter). Já a topologia lógica pode segmentar essas mesmas portas em várias VLANs e sub-redes IP distintas.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Duas cobranças clássicas da Cesgranrio nesta seção: (1) distinguir exemplos de documentação física (rack, sala, bastidor, trajeto do cabo) versus lógica (interface, IP, sub-rede, fluxo de dados); e (2) aplicar a fórmula n × (n - 1) / 2 para calcular enlaces em uma WAN em malha completa (sem esquecer de dividir por 2!).',
    },
  ],
  practiceQuestions: questoes6_2,
};
