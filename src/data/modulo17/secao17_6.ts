import type { LessonSection } from '../../types/course';
import { questoes17_6 } from './questoes/q17_6';

export const secao17_6: LessonSection = {
  id: 'mod17-sec6',
  numero: '17.6',
  titulo: 'Metodologia de Troubleshooting, Debug e Falhas Comuns',
  tempoLeituraMin: 8,
  palavrasChave: [
    'troubleshooting',
    'Bottom-Up',
    'Top-Down',
    'Divide-and-Conquer',
    'debug',
    'terminal monitor',
    'undebug all',
    'duplex mismatch',
    'default gateway',
    'DNS',
  ],
  resumoCurto:
    'Metodologia estruturada de solução de problemas em 6 etapas, abordagens em camadas, uso seguro de debug e terminal monitor no IOS e diagnóstico de falhas clássicas.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Resolver falhas em redes por tentativa e erro desperdiça tempo e frequentemente introduz novos problemas. Profissionais de infraestrutura adotam uma metodologia estruturada de solução de problemas (troubleshooting) em seis etapas, aliada a técnicas de isolamento por camadas do modelo OSI e ferramentas de depuração em tempo real.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Seis Etapas da Metodologia de Troubleshooting',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Identificar o problema',
          texto:
            'Coletar sintomas junto aos usuários, verificar mudanças recentes e delimitar o escopo (um único host, uma VLAN ou toda a rede).',
        },
        {
          rotulo: 'Estabelecer uma teoria de causas prováveis',
          texto:
            'Listar hipóteses técnicas plausíveis considerando as camadas do modelo OSI, do mais simples ao mais complexo.',
        },
        {
          rotulo: 'Testar a teoria para determinar a causa',
          texto:
            'Executar testes objetivos (ping, traceroute, comandos show) para confirmar a causa raiz ou descartar a hipótese e formular outra.',
        },
        {
          rotulo: 'Estabelecer um plano de ação e implementar a solução',
          texto:
            'Aplicar a correção de forma controlada (alterando uma variável por vez) ou escalar o chamado caso exija intervenção externa.',
        },
        {
          rotulo: 'Verificar funcionalidade completa e medidas preventivas',
          texto:
            'Confirmar que todos os serviços voltaram a operar normalmente e implementar ações preventivas para evitar reincidência.',
        },
        {
          rotulo: 'Documentar achados, ações e resultados',
          texto:
            'Registrar a causa raiz, os comandos aplicados e o resultado final na base de conhecimento para acelerar atendimentos futuros.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Abordagens de Isolamento: Bottom-Up, Top-Down e Divide-and-Conquer',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Bottom-Up (de baixo para cima)',
          texto:
            'Começa na Camada 1 (cabos, LEDs, energia) e sobe até a Camada 7; ideal quando há forte suspeita de problema físico.',
        },
        {
          rotulo: 'Top-Down (de cima para baixo)',
          texto:
            'Começa na Camada 7 (aplicação/software) e desce; indicada quando a falha parece restrita a um aplicativo ou serviço específico.',
        },
        {
          rotulo: 'Divide-and-Conquer (dividir para conquistar)',
          texto:
            'Inicia em uma camada intermediária — tipicamente a Camada 3 usando ping —; se funcionar, investiga as camadas superiores; se falhar, desce para as camadas inferiores.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Uso Seguro de debug e terminal monitor no Cisco IOS',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O comando debug permite observar eventos e pacotes processados pelo roteador em tempo real. Contudo, ele consome recursos elevados de CPU e tem alta prioridade de processamento — executar debug all em produção pode travar o equipamento. Além disso, por padrão, as mensagens de debug são enviadas somente para a porta console: em sessões remotas SSH ou Telnet (linhas VTY), é obrigatório habilitar terminal monitor antes de iniciar a depuração.',
    },
    {
      tipo: 'codigo',
      titulo: 'Fluxo seguro de depuração em sessão remota SSH no Cisco IOS',
      linguagem: 'bash',
      codigo: `R1# terminal monitor
R1# debug ip icmp
ICMP packet debugging is on
*Apr 10 14:12:03.112: ICMP: echo reply sent, src 192.168.10.1, dst 192.168.10.55

! Ao concluir a análise, desative imediatamente toda depuração:
R1# undebug all
All possible debugging has been turned off
R1# terminal no monitor`,
      observacao:
        'O atalho "u all" equivale a "undebug all". Sempre confirme que não há depurações ativas antes de encerrar a sessão usando "show debugging".',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Diagnóstico de Falhas Comuns em Redes Pequenas',
    },
    {
      tipo: 'tabela',
      legenda: 'Sintomas clássicos, causa raiz e comandos de verificação em redes pequenas',
      cabecalhos: ['Falha Comum', 'Sintoma Característico', 'Comando de Verificação e Correção'],
      linhas: [
        [
          'Incompatibilidade de duplex (Duplex Mismatch)',
          'Link permanece ativo (up/up), mas com lentidão extrema, colisões tardias e erros de CRC',
          'show interfaces (confirmar half vs. full-duplex e alinhar ambos os lados para auto ou full)',
        ],
        [
          'Endereçamento IP incorreto',
          'Host não se comunica nem na LAN local (IP duplicado, máscara errada ou sub-rede errada)',
          'ipconfig /all no host e show ip interface brief no roteador; corrigir IP/máscara',
        ],
        [
          'Gateway padrão ausente ou incorreto',
          'Host consegue pingar equipamentos da mesma LAN, mas falha ao alcançar redes remotas',
          'ipconfig / route print no host; configurar o IP da interface LAN do roteador como gateway',
        ],
        [
          'Falha de DNS',
          'Ping por endereço IP externo (ex.: 8.8.8.8) funciona, mas ping ou acesso por nome (www.cisco.com) falha',
          'ipconfig /all e nslookup; corrigir endereço do servidor DNS ou restabelecer o serviço DNS',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Uma regra de ouro em suporte de redes: se o usuário acessa a impressora da sala (mesma LAN), mas não abre a internet nem o sistema da matriz, cheque o gateway padrão; se consegue pingar 8.8.8.8, mas não abre nenhum site pelo nome, o culpado é o DNS.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Dois clássicos absolutos da Cesgranrio nesta seção: (1) em sessão SSH/Telnet (VTY), sem terminal monitor o administrador não vê as saídas de debug, e o comando de emergência para desligar tudo é undebug all; (2) duplex mismatch mantém a interface up/up, mas dispara erros de CRC e colisões tardias visíveis em show interfaces.',
    },
  ],
  practiceQuestions: questoes17_6,
};
