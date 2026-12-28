import type { CesgranrioQuestion } from '../../../types/course';

export const questoes12_4: CesgranrioQuestion[] = [
  {
    id: 'q12_4_1',
    topicTag: 'Atribuição Dinâmica de GUA e LLA: SLAAC, DHCPv6 e EUI-64',
    sectionId: 'mod12-sec4',
    difficulty: 'Média',
    statement:
      'Em um ambiente corporativo configurado para operar com SLAAC associado a um servidor DHCPv6 Stateless, um analista captura o tráfego de inicialização de uma estação de trabalho.\n\nNesse método, o endereço GUA e os endereços de servidores DNS são obtidos, respectivamente, por meio de:',
    options: [
      {
        letter: 'A',
        text: 'servidor DHCPv6 stateful e mensagem ICMPv6 RS.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'No modo stateless, o DHCPv6 não concede o endereço GUA, e RS é enviada pelo host para descobrir roteadores.',
      },
      {
        letter: 'B',
        text: 'mensagem ARP request e prefixo anunciado pelo DNS.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'IPv6 não utiliza ARP, e o servidor DNS não anuncia prefixos de roteamento de sub-rede.',
      },
      {
        letter: 'C',
        text: 'mensagem RA apenas, sem qualquer contato DHCPv6.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Isso descreve o método SLAAC puro (M=0, O=0), ignorando o servidor DHCPv6 stateless do enunciado.',
      },
      {
        letter: 'D',
        text: 'prefixo do RA mais IID local e servidor DHCPv6 stateless.',
      },
      {
        letter: 'E',
        text: 'servidor DHCPv6 stateless e campo gateway do RA.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O servidor stateless entrega opções como DNS e domínio, enquanto o RA entrega o prefixo e o gateway padrão.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No método SLAAC + DHCPv6 Stateless (flags M=0 e O=1 no RA), o host constrói seu próprio GUA combinando o prefixo recebido no RA com um ID de interface gerado localmente (aleatório ou EUI-64), e consulta o servidor DHCPv6 stateless apenas para obter parâmetros complementares como DNS e nome de domínio.',
  },
  {
    id: 'q12_4_2',
    topicTag: 'Atribuição Dinâmica de GUA e LLA: SLAAC, DHCPv6 e EUI-64',
    sectionId: 'mod12-sec4',
    difficulty: 'Média',
    statement:
      'Um roteador Cisco IOS precisa gerar automaticamente o ID de interface (64 bits) pelo método IEEE EUI-64 a partir do endereço físico MAC FC-99-47-75-CE-E0 gravado em sua placa de rede.\n\nO endereço Link-Local (LLA) comprimido resultante desse processo é:',
    options: [
      {
        letter: 'A',
        text: 'fe80::fe99:47ff:fe75:cee0',
      },
      {
        letter: 'B',
        text: 'fe80::fc99:47ff:fe75:cee0',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Insere FFFE no meio do MAC, mas esquece de inverter o 7º bit (bit U/L) do primeiro octeto (fc para fe).',
      },
      {
        letter: 'C',
        text: 'fe80::fd99:47ff:fe75:cee0',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inverte o 8º bit (bit menos significativo, alterando fc para fd) em vez do 7º bit (fc para fe).',
      },
      {
        letter: 'D',
        text: 'fe80::fe99:47fe:ff75:cee0',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte corretamente o bit U/L, porém insere FEFF em vez da sequência fixa padrão FFFE.',
      },
      {
        letter: 'E',
        text: 'fe80::fc99:4700:0075:cee0',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Divide corretamente o MAC em duas metades de 24 bits, mas insere zeros em vez de FFFE e não inverte o 7º bit.',
      },
    ],
    correctLetter: 'A',
    justification:
      'No EUI-64, divide-se FC-99-47-75-CE-E0 ao meio, insere-se FFFE (FC99:47FF:FE75:CEE0) e inverte-se o 7º bit do primeiro octeto (FC = 11111100 passa a FE = 11111110), resultando no LLA fe80::fe99:47ff:fe75:cee0.',
  },
  {
    id: 'q12_4_3',
    topicTag: 'Atribuição Dinâmica de GUA e LLA: SLAAC, DHCPv6 e EUI-64',
    sectionId: 'mod12-sec4',
    difficulty: 'Difícil',
    statement:
      'Em uma rede corporativa utilizando exclusivamente DHCPv6 Stateful (flag M=1 no anúncio RA), o analista analisa de onde o cliente final extrai o gateway padrão e como valida se o endereço recebido não está duplicado.\n\nConsiderando o funcionamento padronizado do NDP e do ICMPv6, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O servidor DHCPv6 stateful fornece o gateway padrão e dispensa o envio de mensagens RA.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Mesmo no modo stateful, o gateway padrão é aprendido pelo LLA de origem da mensagem RA enviada pelo roteador.',
      },
      {
        letter: 'B',
        text: 'A verificação de duplicidade ocorre via ARP gratuito broadcast antes da atribuição final.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'IPv6 não possui ARP nem broadcast; a detecção de duplicidade usa mensagens ICMPv6 NS/NA (processo DAD).',
      },
      {
        letter: 'C',
        text: 'O gateway padrão vem do LLA na mensagem RA e o DAD valida a unicidade via ICMPv6.',
      },
      {
        letter: 'D',
        text: 'O DAD é executado apenas em endereços estáticos, sendo ignorado no DHCPv6 stateful.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O DAD é recomendado e executado para qualquer endereço unicast IPv6 atribuído, dinâmico ou estático.',
      },
      {
        letter: 'E',
        text: 'O roteador envia mensagens RA somente após um host disparar RS, nunca periodicamente.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Além de responder a RS, roteadores IPv6 ativos enviam mensagens RA periodicamente (a cada 200 segundos por padrão).',
      },
    ],
    correctLetter: 'C',
    justification:
      'Mesmo no DHCPv6 Stateful, o cliente continua utilizando o endereço de link local (LLA) anunciado pelo roteador na mensagem RA como gateway padrão. Além disso, o processo DAD (Duplicate Address Detection) utiliza mensagens ICMPv6 NS/NA para garantir que o endereço não esteja em uso no enlace.',
  },
];
