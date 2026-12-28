import type { CesgranrioQuestion } from '../../../types/course';

export const questoes11_6: CesgranrioQuestion[] = [
  {
    id: 'q11_6_1',
    topicTag: 'VLSM e Projeto Estruturado de Endereçamento IPv4',
    sectionId: 'mod11-sec6',
    difficulty: 'Fácil',
    statement:
      'No projeto de endereçamento IPv4 de uma nova filial, o analista deve evitar desperdício em enlaces WAN e definir o método de alocação dos hosts.\n\nAssinale a alternativa correta sobre esse planejamento estruturado.',
    options: [
      {
        letter: 'A',
        text: 'O VLSM evita desperdício alocando /30 em enlaces ponto a ponto.',
      },
      {
        letter: 'B',
        text: 'O FLSM adapta a máscara de cada sub-rede ao número de hosts.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os conceitos: quem adapta o comprimento da máscara é o VLSM; o FLSM mantém tamanho fixo.',
      },
      {
        letter: 'C',
        text: 'A alocação VLSM deve começar sempre pela menor demanda de hosts.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A regra de ouro do VLSM exige começar pela maior demanda e seguir em ordem decrescente.',
      },
      {
        letter: 'D',
        text: 'Gateways padrão devem receber IP dinâmico via DHCP sem reserva.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Roteadores e gateways utilizam endereçamento estático previsível para garantir estabilidade.',
      },
      {
        letter: 'E',
        text: 'Servidores internos devem receber apenas endereços da faixa APIPA.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'APIPA indica falha no DHCP; servidores internos usam IPs privados estáticos ou reservas DHCP.',
      },
    ],
    correctLetter: 'A',
    justification:
      'O VLSM permite utilizar máscaras de comprimentos diferentes no mesmo bloco de rede, alocando prefixos como /30 (2 hosts úteis) para enlaces ponto a ponto em vez de desperdiçar sub-redes grandes destinadas às LANs.',
  },
  {
    id: 'q11_6_2',
    topicTag: 'VLSM e Projeto Estruturado de Endereçamento IPv4',
    sectionId: 'mod11-sec6',
    difficulty: 'Difícil',
    statement:
      'Um analista aplica VLSM ao bloco 192.168.30.0/24 em ordem decrescente para atender cinco segmentos:\n\nI — Rede Alfa: 50 hosts úteis\nII — Rede Beta: 28 hosts úteis\nIII — Rede Gama: 14 hosts úteis\nIV — Rede Delta: 6 hosts úteis\nV — Enlace WAN: 2 hosts úteis\n\nO endereço de sub-rede com prefixo CIDR atribuído corretamente ao Enlace WAN é:',
    options: [
      {
        letter: 'A',
        text: '192.168.30.112/30',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Esquece de alocar o bloco /29 da Rede Delta (112 a 119), sobrepondo o endereço ao enlace WAN.',
      },
      {
        letter: 'B',
        text: '192.168.30.128/30',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Pula o bloco livre alinhado em .120/30 após reservar um /28 para Delta em vez do /29 suficiente.',
      },
      {
        letter: 'C',
        text: '192.168.30.120/30',
      },
      {
        letter: 'D',
        text: '192.168.30.116/30',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Sobrepõe o final do bloco da Rede Delta (112 a 119), que ainda ocupa de .116 a .119.',
      },
      {
        letter: 'E',
        text: '192.168.30.120/29',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o endereço inicial (.120), mas utiliza /29 (6 hosts úteis) em vez de /30 (2 hosts úteis).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Alocação contígua em ordem decrescente: Alfa (50) = 192.168.30.0/26 (.0–.63); Beta (28) = .64/27 (.64–.95); Gama (14) = .96/28 (.96–.111); Delta (6) = .112/29 (.112–.119); portanto, o Enlace WAN (2) recebe 192.168.30.120/30 (.120–.123, úteis .121 e .122).',
  },
  {
    id: 'q11_6_3',
    topicTag: 'VLSM e Projeto Estruturado de Endereçamento IPv4',
    sectionId: 'mod11-sec6',
    difficulty: 'Difícil',
    statement:
      'Uma nova sala de treinamento precisa endereçar 14 estações de trabalho mais 1 interface de roteador atuando como gateway padrão.\n\nPara atender à demanda total com o menor desperdício de endereços IPv4, o prefixo e a máscara necessários são:',
    options: [
      {
        letter: 'A',
        text: '/28 com máscara 255.255.255.240 (14 hosts úteis).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Não contabiliza a interface do gateway padrão; /28 oferece apenas 14 úteis e faltaria 1 endereço.',
      },
      {
        letter: 'B',
        text: '/27 com máscara 255.255.255.224 (30 hosts úteis).',
      },
      {
        letter: 'C',
        text: '/26 com máscara 255.255.255.192 (62 hosts úteis).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Embora caibam 15 hosts, desperdiça 47 endereços úteis quando o prefixo /27 já atende com folga.',
      },
      {
        letter: 'D',
        text: '/29 com máscara 255.255.255.248 (6 hosts úteis).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Fornece apenas 6 hosts úteis (2^3 - 2), sendo insuficiente tanto para as estações quanto para o gateway.',
      },
      {
        letter: 'E',
        text: '/28 com máscara 255.255.255.240 (16 hosts úteis).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Esquece de subtrair rede e broadcast da conta 2^4 = 16; um /28 possui apenas 14 endereços utilizáveis.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Somando as 14 estações com 1 interface do gateway padrão, são necessários 15 endereços IPv4 úteis. Como /28 oferece apenas 2^4 - 2 = 14 úteis, é obrigatório adotar /27 (255.255.255.224), que disponibiliza 2^5 - 2 = 30 hosts úteis.',
  },
];
