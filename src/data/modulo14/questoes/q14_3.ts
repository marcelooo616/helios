import type { CesgranrioQuestion } from '../../../types/course';

export const questoes14_3: CesgranrioQuestion[] = [
  {
    id: 'q14_3_1',
    topicTag: 'Números de Porta, Sockets e Comando netstat',
    sectionId: 'mod14-sec3',
    difficulty: 'Fácil',
    statement:
      'Ao configurar regras de firewall em uma DMZ corporativa, o analista precisa classificar corretamente os números de porta segundo a padronização oficial da IANA.\n\nO intervalo numérico correspondente às portas Bem Conhecidas (Well-Known) e o intervalo das portas Dinâmicas ou Efêmeras são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '0 a 1023 e 49152 a 65535.',
      },
      {
        letter: 'B',
        text: '1 a 1024 e 49151 a 65535.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Desloca os limites exatos: 1024 já é Registrada e 49151 ainda é a última porta Registrada.',
      },
      {
        letter: 'C',
        text: '0 a 1023 e 1024 a 49151.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A faixa 1024 a 49151 corresponde às portas Registradas, não às portas Dinâmicas/Efêmeras.',
      },
      {
        letter: 'D',
        text: '1024 a 49151 e 49152 a 65535.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca o intervalo de portas Bem Conhecidas (0 a 1023) pelo intervalo das portas Registradas.',
      },
      {
        letter: 'E',
        text: '0 a 2047 e 32768 a 65535.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Esses limites não correspondem à divisão oficial estabelecida pela IANA.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A IANA divide o espaço de 16 bits (0 a 65535) em três grupos: Bem Conhecidas (0 a 1023), Registradas (1024 a 49151) e Dinâmicas/Privadas/Efêmeras (49152 a 65535).',
  },
  {
    id: 'q14_3_2',
    topicTag: 'Números de Porta, Sockets e Comando netstat',
    sectionId: 'mod14-sec3',
    difficulty: 'Média',
    statement:
      'Durante uma resposta a incidentes em um servidor Windows, o administrador executa um utilitário de diagnóstico para inspecionar conexões TCP ativas e visualizar diretamente os endereços IP e os números de porta em formato numérico, sem aguardar resolução de nomes DNS ou nomes de serviço.\n\nO comando mais indicado para obter essa saída numérica é:',
    options: [
      {
        letter: 'A',
        text: 'arp -a, que lista todas as portas TCP em estado ESTABLISHED.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando arp -a exibe apenas a tabela de mapeamento IP para MAC na rede local.',
      },
      {
        letter: 'B',
        text: 'ipconfig /all, que detalha os sockets abertos por processo.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ipconfig /all mostra configurações de interfaces IP, DNS e DHCP, não conexões TCP ativas.',
      },
      {
        letter: 'C',
        text: 'tracert -d, que exibe portas efêmeras em escuta no host local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O tracert -d rastreia saltos de roteamento até um destino remoto sem listar portas locais.',
      },
      {
        letter: 'D',
        text: 'netstat -n, que exibe endereços IP e números de porta sem resolução de nomes.',
      },
      {
        letter: 'E',
        text: 'ping -t, que monitora continuamente as portas registradas ativas.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O ping testa conectividade ICMP na Camada 3 e não utiliza nem inspeciona portas TCP/UDP.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O utilitário netstat lista conexões de rede ativas, e a opção -n força a exibição numérica dos endereços IP e números de porta, evitando atrasos de resolução DNS e nomes de serviços.',
  },
  {
    id: 'q14_3_3',
    topicTag: 'Números de Porta, Sockets e Comando netstat',
    sectionId: 'mod14-sec3',
    difficulty: 'Difícil',
    statement:
      'Um analista monitora o tráfego de uma estação 192.168.10.25 que acessa uma página HTTPS em um servidor 203.0.113.50 utilizando a porta efêmera 51200.\n\nNo pacote de resposta enviado pelo servidor 203.0.113.50 de volta para a estação cliente, o socket de origem e o socket de destino registrados nos cabeçalhos são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: '192.168.10.25:51200 e 203.0.113.50:443.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Esses são os sockets da requisição inicial do cliente, não da resposta do servidor.',
      },
      {
        letter: 'B',
        text: '203.0.113.50:80 e 192.168.10.25:51200.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A porta 80 corresponde ao HTTP em texto claro; o enunciado especifica HTTPS (porta 443).',
      },
      {
        letter: 'C',
        text: '203.0.113.50:443 e 192.168.10.25:51200.',
      },
      {
        letter: 'D',
        text: '203.0.113.50:51200 e 192.168.10.25:443.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Inverteu apenas os IPs sem inverter os números de porta correspondentes a cada host.',
      },
      {
        letter: 'E',
        text: '203.0.113.50:443 e 192.168.10.25:443.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A resposta do servidor deve retornar para a porta efêmera 51200 do cliente, e não para a porta 443.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Um socket é formado por IP:Porta. Na requisição HTTPS, a origem é 192.168.10.25:51200 e o destino é 203.0.113.50:443. Na resposta do servidor, origem e destino se invertem: 203.0.113.50:443 -> 192.168.10.25:51200.',
  },
];
