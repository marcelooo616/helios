import type { CesgranrioQuestion } from '../../../types/course';

export const questoes13_1: CesgranrioQuestion[] = [
  {
    id: 'q13_1_1',
    topicTag: 'Fundamentos do ICMP e Mensagens de Alcance (Echo)',
    sectionId: 'mod13-sec1',
    difficulty: 'Fácil',
    statement:
      'Durante a análise de uma captura de pacotes em uma rede corporativa de melhor esforço, o analista observa mensagens ICMP utilizadas para reportar erros de entrega e verificar a alcançabilidade de hosts.\n\nSobre o papel do protocolo ICMP na arquitetura TCP/IP, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Garante entrega ordenada e retransmissão automática de pacotes IP perdidos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A confiabilidade, ordenação e retransmissão são funções de protocolos como o TCP na camada de transporte, não do ICMP.',
      },
      {
        letter: 'B',
        text: 'Fornece feedback sobre erros de entrega e conectividade na camada de rede.',
      },
      {
        letter: 'C',
        text: 'Atua na camada de transporte utilizando portas TCP dedicadas ao controle.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ICMP opera na camada de rede encapsulado diretamente no IP, sem utilizar portas TCP ou UDP.',
      },
      {
        letter: 'D',
        text: 'Substitui o cabeçalho IPv4 e IPv6 sempre que ocorre falha de roteamento.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'As mensagens ICMP são encapsuladas dentro do pacote IP; elas não substituem o cabeçalho IP.',
      },
      {
        letter: 'E',
        text: 'Opera exclusivamente em redes IPv4, pois o IPv6 dispensa mensagens de erro.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Existe o ICMPv6 (RFC 4443), que mantém as mensagens de erro e ainda adiciona recursos como o NDP.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Como o protocolo IP é de melhor esforço (best-effort), o ICMP atua na camada de rede enviando feedback sobre problemas de entrega e permitindo testes de alcançabilidade entre hosts.',
  },
  {
    id: 'q13_1_2',
    topicTag: 'Fundamentos do ICMP e Mensagens de Alcance (Echo)',
    sectionId: 'mod13-sec1',
    difficulty: 'Média',
    statement:
      'Um engenheiro de segurança analisa regras de filtragem de borda em roteadores dual-stack que inspecionam cabeçalhos IPv4 e IPv6 para identificar tráfego de diagnóstico Echo Request e Echo Reply.\n\nOs valores corretos dos identificadores de protocolo no cabeçalho IP e dos tipos Echo Request / Echo Reply são:',
    options: [
      {
        letter: 'A',
        text: 'IPv4 Protocol 6 (tipos 8 e 0); IPv6 Next Header 58 (tipos 128 e 129).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'No cabeçalho IPv4, o número de protocolo 6 identifica o TCP; o ICMPv4 utiliza o valor 1.',
      },
      {
        letter: 'B',
        text: 'IPv4 Protocol 1 (tipos 0 e 8); IPv6 Next Header 58 (tipos 129 e 128).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte a ordem entre solicitação e resposta: Echo Request é 8 (IPv4) e 128 (IPv6); Echo Reply é 0 (IPv4) e 129 (IPv6).',
      },
      {
        letter: 'C',
        text: 'IPv4 Protocol 1 (tipos 128 e 129); IPv6 Next Header 58 (tipos 8 e 0).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca os códigos numéricos de tipo entre ICMPv4 e ICMPv6; 8/0 pertencem ao ICMPv4 e 128/129 ao ICMPv6.',
      },
      {
        letter: 'D',
        text: 'IPv4 Protocol 1 (tipos 8 e 0); IPv6 Next Header 58 (tipos 128 e 129).',
      },
      {
        letter: 'E',
        text: 'IPv4 Protocol 1 (tipos 8 e 0); IPv6 Next Header 17 (tipos 128 e 129).',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'No cabeçalho IPv6, Next Header 17 identifica o UDP; o ICMPv6 utiliza Next Header 58.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Segundo as RFCs 792 e 4443, ICMPv4 usa Protocol = 1 com Echo Request (Type 8) e Echo Reply (Type 0), enquanto ICMPv6 usa Next Header = 58 com Echo Request (Type 128) e Echo Reply (Type 129).',
  },
  {
    id: 'q13_1_3',
    topicTag: 'Fundamentos do ICMP e Mensagens de Alcance (Echo)',
    sectionId: 'mod13-sec1',
    difficulty: 'Média',
    statement:
      'Em uma política de endurecimento (hardening) de firewalls corporativos, a equipe debate bloquear integralmente todas as mensagens ICMP tanto no segmento IPv4 quanto no segmento IPv6.\n\nA respeito dessa decisão operacional, avalie as afirmações abaixo:\n\nI — Em redes IPv4, mensagens ICMP não são essenciais ao encaminhamento básico de dados e costumam ser filtradas por segurança.\nII — O bloqueio irrestrito de ICMPv6 prejudica funções críticas de operação da rede local, como o protocolo Neighbor Discovery.\nIII — As mensagens Echo Request e Echo Reply exigem o estabelecimento prévio de handshake de três vias antes de trafegar.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I e II, apenas.',
      },
      {
        letter: 'B',
        text: 'I e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A afirmativa I é verdadeira, mas a III é falsa porque o ICMP não realiza handshake de três vias (recurso do TCP).',
      },
      {
        letter: 'C',
        text: 'II e III, apenas.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'A afirmativa II é verdadeira, mas a III é falsa pois Echo Request/Reply são enviados diretamente sem abertura de sessão TCP.',
      },
      {
        letter: 'D',
        text: 'I, apenas.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Desconsidera a afirmativa II, que corretamente alerta sobre o impacto do bloqueio total de ICMPv6 sobre o NDP.',
      },
      {
        letter: 'E',
        text: 'I, II e III.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Inclui erroneamente a afirmativa III; mensagens Echo não utilizam conexão orientada nem handshake de três vias.',
      },
    ],
    correctLetter: 'A',
    justification:
      'As afirmativas I e II estão corretas: no IPv4 o ICMP é frequentemente restrito sem paralisar o encaminhamento, enquanto no IPv6 ele sustenta funções vitais como o NDP. A afirmativa III é falsa porque ICMP não usa handshake de três vias.',
  },
];
