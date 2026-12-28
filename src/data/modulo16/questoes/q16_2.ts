import type { CesgranrioQuestion } from '../../../types/course';

export const questoes16_2: CesgranrioQuestion[] = [
  {
    id: 'q16_2_1',
    topicTag: 'Malware e Tipos de Ataques à Rede',
    sectionId: 'mod16-sec2',
    difficulty: 'Fácil',
    statement:
      'Em um incidente de segurança corporativa, um código malicioso se espalhou rapidamente entre dezenas de servidores da rede interna explorando uma falha no sistema operacional, criando cópias funcionais de si mesmo sem depender de nenhum arquivo hospedeiro nem de cliques dos usuários.\n\nO tipo de malware descrito nesse incidente é denominado:',
    options: [
      {
        letter: 'A',
        text: 'Vírus de arquivo, que exige execução de um programa hospedeiro.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Vírus inserem cópias em outros programas e precisam de arquivo hospedeiro e ação do usuário para se disseminar.',
      },
      {
        letter: 'B',
        text: 'Cavalo de Troia, que depende de interação direta do usuário.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Cavalos de Troia disfarçam-se de software legítimo e espalham-se por interação do usuário, como clique em anexos.',
      },
      {
        letter: 'C',
        text: 'Worm, que opera de forma independente e autorreplicável na rede.',
      },
      {
        letter: 'D',
        text: 'Sniffer de pacotes, que captura quadros em trânsito na interface.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Sniffers são analisadores de pacotes usados para interceptação de tráfego, não malware autorreplicável.',
      },
      {
        letter: 'E',
        text: 'Ataque de reconhecimento, que mapeia portas abertas via nslookup.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Reconhecimento é uma categoria de ataque de levantamento de informações, não um código malicioso autorreplicável.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Worms são softwares maliciosos independentes que exploram vulnerabilidades para se autorreplicar com cópias funcionais pela rede, sem necessidade de programa hospedeiro nem ajuda humana.',
  },
  {
    id: 'q16_2_2',
    topicTag: 'Malware e Tipos de Ataques à Rede',
    sectionId: 'mod16-sec2',
    difficulty: 'Média',
    statement:
      'Antes de lançar uma tentativa de invasão contra os servidores de uma instituição financeira, um agente de ameaça executou consultas públicas com whois e nslookup para levantar o bloco de endereços IP da empresa e, em seguida, disparou uma varredura de ping para descobrir quais hosts respondiam.\n\nEssa sequência de ações caracteriza um ataque de:',
    options: [
      {
        letter: 'A',
        text: 'Negação de serviço distribuída, por saturar os enlaces com tráfego ICMP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O objetivo no cenário é mapear endereços ativos, e não derrubar ou indisponibilizar o serviço por sobrecarga.',
      },
      {
        letter: 'B',
        text: 'Exploração de confiança, por abusar de credenciais de um host interno.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Exploração de confiança é um subtipo de ataque de acesso que usa privilégios indevidos de um host confiável.',
      },
      {
        letter: 'C',
        text: 'Homem no meio, por interceptar e alterar pacotes entre dois clientes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Man-in-the-Middle envolve posicionamento entre duas entidades legítimas para ler ou modificar dados em trânsito.',
      },
      {
        letter: 'D',
        text: 'Redirecionamento de porta, por usar um servidor comprometido como pivô.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Redirecionamento de porta ocorre após o comprometimento de um host intermediário para atingir outro alvo interno.',
      },
      {
        letter: 'E',
        text: 'Reconhecimento, por detectar e mapear endereços, serviços e sistemas ativos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Ataques de reconhecimento utilizam consultas públicas como whois e nslookup, além de varreduras de ping e portas, para mapear o escopo IP, os hosts ativos e as vulnerabilidades da rede.',
  },
  {
    id: 'q16_2_3',
    topicTag: 'Malware e Tipos de Ataques à Rede',
    sectionId: 'mod16-sec2',
    difficulty: 'Difícil',
    statement:
      'A investigação forense de um incidente revelou que um invasor obteve acesso via SSH na porta TCP 22 a um Host A exposto na borda e, aproveitando o fato de o Host A ser confiável internamente, encaminhou tráfego a partir dele para alcançar um Host B restrito por meio da porta TCP 23.\n\nConsiderando os subtipos de ataques de acesso e as portas envolvidas, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Trata-se de ataque de senha puro, utilizando exclusivamente a porta 23 do protocolo SSH.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inverte as portas dos protocolos (SSH usa porta 22 e Telnet usa porta 23) e reduz o pivoteamento a ataque de senha.',
      },
      {
        letter: 'B',
        text: 'Trata-se de redirecionamento de porta, usando o Host A comprometido como pivô até o Host B.',
      },
      {
        letter: 'C',
        text: 'Trata-se de ataque DoS, pois a abertura simultânea das portas 22 e 23 interrompe o roteador.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O cenário busca acesso não autorizado a um host interno protegido, não a negação de serviço do roteador.',
      },
      {
        letter: 'D',
        text: 'Trata-se de ataque Man-in-the-Middle, pois o Host A apenas observa o tráfego sem iniciar sessões.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'No Man-in-the-Middle o invasor se interpõe entre duas entidades legítimas que já se comunicam, sem atuar como pivô de porta.',
      },
      {
        letter: 'E',
        text: 'Trata-se de reconhecimento passivo, pois o invasor apenas consultou registros DNS via porta 22.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O invasor comprometeu um host e estabeleceu acesso ativo a um segundo alvo; além disso, DNS não opera na porta 22.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O redirecionamento de porta (port redirection) é um subtipo de ataque de acesso no qual o invasor utiliza um sistema comprometido (Host A, acessado via SSH porta 22) como base para alcançar outros alvos confiáveis internos (Host B via Telnet porta 23).',
  },
];
