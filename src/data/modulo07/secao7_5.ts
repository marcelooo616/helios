import type { LessonSection } from '../../types/course';
import { questoes7_5 } from './questoes/q7_5';

export const secao7_5: LessonSection = {
  id: 'mod7-sec5',
  numero: '7.5',
  titulo: 'Duplex, Velocidade e Auto-MDIX',
  tempoLeituraMin: 6,
  palavrasChave: [
    'half-duplex',
    'full-duplex',
    'autonegociacao',
    'duplex mismatch',
    'auto-mdix',
    'cabo direto',
    'cabo crossover',
    'speed',
    'duplex',
    'no mdix auto',
    'voip',
  ],
  resumoCurto:
    'Modos half-duplex e full-duplex, processo de autonegociação de velocidade/duplex, prevenção de duplex mismatch e funcionamento/comandos do Auto-MDIX.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Duas configurações essenciais em portas de switches Ethernet são a velocidade de transmissão (largura de banda do enlace) e o modo duplex (direção simultânea ou alternada do fluxo de dados). Além disso, switches modernos contam com o recurso Auto-MDIX, que elimina a necessidade de alternar manualmente entre cabos diretos e crossover durante a instalação física.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Half-Duplex vs. Full-Duplex e Autonegociação',
    },
    {
      tipo: 'tabela',
      legenda: 'Diferenças entre os modos de comunicação duplex em Ethernet',
      cabecalhos: ['Característica', 'Half-Duplex', 'Full-Duplex'],
      linhas: [
        [
          'Fluxo de comunicação',
          'Bidirecional alternado (um lado transmite por vez).',
          'Bidirecional simultâneo (envio e recebimento ao mesmo tempo).',
        ],
        [
          'Risco de colisões',
          'Existe — requer detecção de colisões (CSMA/CD).',
          'Inexistente em enlace ponto a ponto dedicado.',
        ],
        [
          'Uso típico',
          'Hubs legados e barramentos compartilhados antigos.',
          'Switches modernos conectados a hosts, roteadores ou outros switches.',
        ],
        [
          'Eficiência efetiva',
          'Menor aproveitamento devido a contenção e backoff.',
          'Aproveitamento pleno e simultâneo nos dois sentidos do enlace.',
        ],
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Por padrão, a maioria dos switches e placas de rede habilita a autonegociação (auto) para velocidade e duplex. Durante a inicialização do enlace, as duas extremidades anunciam suas capacidades e selecionam automaticamente o melhor denominador comum suportado por ambos os lados, em ordem decrescente de preferência: 1000 Mbps full-duplex, 1000 Mbps half-duplex, 100 Mbps full-duplex, 100 Mbps half-duplex, 10 Mbps full-duplex e 10 Mbps half-duplex.',
    },
    {
      tipo: 'lista',
      titulo: 'Boas práticas e falhas de incompatibilidade (duplex mismatch)',
      itens: [
        {
          rotulo: 'Incompatibilidade entre fabricantes ou equipamentos antigos',
          texto:
            'Quando uma ponta está fixada manualmente em full-duplex e a outra permanece em autonegociação, a ponta em auto detecta a velocidade corretamente, mas assume half-duplex por padrão de fallback. Esse duplex mismatch gera colisões tardias (late collisions), retransmissões e lentidão severa.',
        },
        {
          rotulo: 'Regra de ouro de configuração',
          texto:
            'Ou ambos os lados operam em autonegociação (auto/auto), ou ambos devem ter exatamente a mesma velocidade e o mesmo modo duplex configurados manualmente.',
        },
        {
          rotulo: 'Recomendação para redes VoIP e servidores críticos',
          texto:
            'Em enlaces dedicados de voz sobre IP (VoIP) ou equipamentos críticos, é prática comum fixar manualmente velocidade e duplex para evitar atrasos iniciais de negociação ou quedas intermitentes decorrentes de falhas de negociação entre fabricantes distintos.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Auto-MDIX (Automatic Medium-Dependent Interface Crossover)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Em equipamentos legados sem suporte a Auto-MDIX, era obrigatório escolher o tipo correto de cabo par trançado: cabo direto (straight-through) para conectar dispositivos diferentes (ex.: switch para PC ou roteador) e cabo crossover para conectar dispositivos semelhantes (ex.: switch para switch). O recurso Auto-MDIX detecta automaticamente a pinagem do cabo conectado e ajusta eletronicamente os pares de transmissão e recepção internos da porta.',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração de velocidade, duplex e Auto-MDIX no Cisco IOS',
      linguagem: 'cisco',
      codigo:
        '! Configurando velocidade e duplex manualmente em uma porta de acesso\n' +
        'SW-ACESSO(config)# interface FastEthernet 0/10\n' +
        'SW-ACESSO(config-if)# speed 100\n' +
        'SW-ACESSO(config-if)# duplex full\n\n' +
        '! Auto-MDIX é habilitado por padrão em switches Cisco modernos.\n' +
        '! Para desativar (ex.: testes ou compatibilidade específica):\n' +
        'SW-ACESSO(config-if)# no mdix auto\n\n' +
        '! Para reativar (exige speed auto e duplex auto em muitos modelos):\n' +
        'SW-ACESSO(config-if)# speed auto\n' +
        'SW-ACESSO(config-if)# duplex auto\n' +
        'SW-ACESSO(config-if)# mdix auto\n\n' +
        '! Verificação do estado negociado da interface:\n' +
        'SW-ACESSO# show interfaces FastEthernet 0/10\n' +
        'SW-ACESSO# show controllers ethernet-controller FastEthernet 0/10 phy',
      observacao:
        'Se apenas uma das extremidades estiver com speed/duplex fixados manualmente, o recurso Auto-MDIX pode deixar de operar corretamente em diversos modelos Catalyst.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em caso de lentidão inexplicável em um servidor ou uplink recém-ativado, verifique sempre se ambas as pontas concordam em velocidade e duplex. Um lado em 100/full e outro em 100/half mantém o link "up/up", mas derruba drasticamente a vazão real devido a erros de CRC e colisões tardias.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Lembre-se de dois pontos recorrentes em provas de infraestrutura: (1) half-duplex é bidirecional alternado (sujeito a colisões e CSMA/CD), enquanto full-duplex é bidirecional simultâneo (sem colisões); (2) o Auto-MDIX permite usar cabo direto ou crossover entre quaisquer dispositivos Ethernet e é desativado na interface Cisco IOS com o comando no mdix auto.',
    },
  ],
  practiceQuestions: questoes7_5,
};
