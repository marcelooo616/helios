import type { CesgranrioQuestion } from '../../../types/course';

export const questoes8_6: CesgranrioQuestion[] = [
  {
    id: 'q8_6_1',
    topicTag: 'Tabelas de Roteamento do Roteador, Rotas Estáticas e Dinâmicas',
    sectionId: 'mod8-sec6',
    difficulty: 'Fácil',
    statement:
      'Um administrador de rede acessou a CLI privilegiada de um roteador Cisco IOS e precisou visualizar todas as rotas IPv4 ativas na tabela de roteamento.\n\nO comando adequado para exibir essa tabela e o código que identifica rotas aprendidas via OSPF são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'show ip route e código O.',
      },
      {
        letter: 'B',
        text: 'route print e código R.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'route print é comando do Windows e o código R identifica o protocolo RIP, não o OSPF.',
      },
      {
        letter: 'C',
        text: 'show ip route e código S.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o comando Cisco IOS, mas o código S identifica rota estática configurada manualmente.',
      },
      {
        letter: 'D',
        text: 'show mac address-table e código C.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'show mac address-table lista endereços MAC em switches e o código C identifica rede conectada.',
      },
      {
        letter: 'E',
        text: 'netstat -r e código O.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Acerta o código O do OSPF, mas netstat -r é comando de host e não do Cisco IOS.',
      },
    ],
    correctLetter: 'A',
    justification:
      'No Cisco IOS, o comando show ip route exibe a tabela de roteamento IPv4. Na coluna esquerda de códigos, O identifica rotas dinâmicas aprendidas pelo protocolo OSPF.',
  },
  {
    id: 'q8_6_2',
    topicTag: 'Tabelas de Roteamento do Roteador, Rotas Estáticas e Dinâmicas',
    sectionId: 'mod8-sec6',
    difficulty: 'Média',
    statement:
      'No show ip route de um roteador Cisco com interface GigabitEthernet0/0/0 configurada como 192.168.10.1/24 e ativa, surgem entradas iniciadas por C e L.\n\nOs significados corretos dos códigos C e L para essa interface são:',
    options: [
      {
        letter: 'A',
        text: 'C indica rota aprendida via DHCP e L indica rota de loopback local.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'C não representa DHCP e L não é exclusivo de interfaces loopback; refere-se à interface IP local.',
      },
      {
        letter: 'B',
        text: 'C indica o IP local /32 da interface e L indica a sub-rede inteira /24.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte exatamente os dois códigos: C é a rede conectada (/24) e L é o IP exato da interface (/32).',
      },
      {
        letter: 'C',
        text: 'C indica rota candidata a padrão e L indica rota estática manual.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Candidata a padrão é marcada com asterisco (*) e rota estática manual é identificada por S.',
      },
      {
        letter: 'D',
        text: 'C indica a rede conectada /24 e L indica o IP local /32 da interface.',
      },
      {
        letter: 'E',
        text: 'C indica link criptografado e L indica enlace limitado em banda.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Nenhum desses códigos do Cisco IOS representa criptografia ou limitação de largura de banda.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Assim que uma interface IPv4 entra em estado up/up, o Cisco IOS instala automaticamente a rota C (Connected) para a rede/sub-rede inteira (192.168.10.0/24) e a rota L (Local) para o endereço exato da interface (192.168.10.1/32).',
  },
  {
    id: 'q8_6_3',
    topicTag: 'Tabelas de Roteamento do Roteador, Rotas Estáticas e Dinâmicas',
    sectionId: 'mod8-sec6',
    difficulty: 'Difícil',
    statement:
      'Uma empresa possui 18 roteadores interligados com enlaces redundantes e sofreu interrupção temporária após a queda de um link configurado apenas com rota estática.\n\nComparando o roteamento estático com o dinâmico nesse cenário, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O roteamento estático detecta a queda e recalcula o novo caminho sozinho.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Atribui ao roteamento estático a convergência automática que é exclusiva do roteamento dinâmico.',
      },
      {
        letter: 'B',
        text: 'O roteamento dinâmico descobre a falha e recalcula automaticamente a rota.',
      },
      {
        letter: 'C',
        text: 'O roteamento dinâmico exige ajuste manual sempre que muda a topologia.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'A necessidade de reconfiguração manual em alterações de topologia é característica do estático.',
      },
      {
        letter: 'D',
        text: 'O roteamento estático elimina o risco de erro humano em grandes redes.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Em redes grandes, rotas estáticas aumentam drasticamente a chance de erros de digitação e manutenção.',
      },
      {
        letter: 'E',
        text: 'O roteamento dinâmico impede o uso combinado de rota padrão estática.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Na prática, protocolos dinâmicos convivem com rotas padrão estáticas e até podem propagá-las.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Protocolos de roteamento dinâmico trocam atualizações entre roteadores, mantêm as tabelas sincronizadas e recalculam automaticamente um novo melhor caminho quando um enlace ou roteador falha.',
  },
];
