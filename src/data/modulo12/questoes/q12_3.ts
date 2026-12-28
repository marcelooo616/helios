import type { CesgranrioQuestion } from '../../../types/course';

export const questoes12_3: CesgranrioQuestion[] = [
  {
    id: 'q12_3_1',
    topicTag: 'Configuração Estática de GUA e LLA no Cisco IOS e em Hosts',
    sectionId: 'mod12-sec3',
    difficulty: 'Fácil',
    statement:
      'Um administrador precisa habilitar manualmente um endereço de link local (LLA) em uma interface GigabitEthernet0/0/0 de um roteador Cisco IOS, facilitando a documentação do gateway padrão da LAN.\n\nA sintaxe correta no modo de configuração de interface é:',
    options: [
      {
        letter: 'A',
        text: 'ip address fe80::1/64 link-local',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Emprega a palavra-chave ip (de IPv4) em vez de ipv6 e inclui incorretamente o prefixo /64.',
      },
      {
        letter: 'B',
        text: 'ipv6 address fe80::1/64 local-link',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte o parâmetro para local-link e mantém a máscara /64, ambos inválidos nesse comando IOS.',
      },
      {
        letter: 'C',
        text: 'ipv6 address fe80::1 link-local',
      },
      {
        letter: 'D',
        text: 'ipv6 link-local 2001:db8:1::1/64',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Sintaxe inexistente no IOS e endereço pertencente à faixa GUA (2000::/3), não LLA (FE80::/10).',
      },
      {
        letter: 'E',
        text: 'ipv6 unicast-routing fe80::1',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'ipv6 unicast-routing é um comando de configuração global sem parâmetros de endereço.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No Cisco IOS, a configuração estática de um LLA dentro do modo de interface utiliza o comando ipv6 address <endereco-fe80> link-local, dispensando o comprimento de prefixo (/64).',
  },
  {
    id: 'q12_3_2',
    topicTag: 'Configuração Estática de GUA e LLA no Cisco IOS e em Hosts',
    sectionId: 'mod12-sec3',
    difficulty: 'Média',
    statement:
      'Após configurar manualmente os endereços GUA e LLA e ativar com no shutdown as interfaces G0/0/0 e G0/0/1 de um roteador Cisco IOS recém-instalado, os hosts da LAN A não conseguem alcançar os hosts da LAN B nem recebem anúncios RA.\n\nA causa mais provável para esse problema operacional é a ausência do comando global:',
    options: [
      {
        letter: 'A',
        text: 'ipv6 nd managed-config-flag',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Esse comando de interface apenas ativa a flag M no RA para DHCPv6 stateful; não habilita roteamento.',
      },
      {
        letter: 'B',
        text: 'ipv6 enable em todas as interfaces',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'ipv6 enable cria apenas um LLA automático sem GUA; como os endereços já estão configurados, não resolve o roteamento.',
      },
      {
        letter: 'C',
        text: 'ip routing na interface G0/0/0',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'ip routing é comando global voltado ao encaminhamento IPv4, e não existe dentro do modo de interface.',
      },
      {
        letter: 'D',
        text: 'no ipv6 address autoconfig na LAN',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A opção autoconfig configura uma interface cliente via SLAAC, não tendo relação com encaminhamento entre sub-redes.',
      },
      {
        letter: 'E',
        text: 'ipv6 unicast-routing no modo global',
      },
    ],
    correctLetter: 'E',
    justification:
      'Em roteadores Cisco IOS, o encaminhamento IPv6 e o envio de mensagens RA vêm desativados por padrão. Sem o comando global ipv6 unicast-routing, o roteador não encaminha pacotes entre sub-redes IPv6 nem ingressa no grupo multicast FF02::2.',
  },
  {
    id: 'q12_3_3',
    topicTag: 'Configuração Estática de GUA e LLA no Cisco IOS e em Hosts',
    sectionId: 'mod12-sec3',
    difficulty: 'Difícil',
    statement:
      'Ao auditar a configuração do roteador R1, um engenheiro de redes encontra as seguintes linhas de comando:\n\nI — Interface G0/0/0 com ipv6 address 2001:db8:acad:1::1/64 e ipv6 address fe80::1 link-local.\nII — Interface G0/0/1 com ipv6 address 2001:db8:acad:2::1/64 e ipv6 address fe80::1 link-local.\nIII — Execução de show ipv6 interface brief exibindo G0/0/0 e G0/0/1 como [up/up].\n\nAvaliando a validade dessa configuração no Cisco IOS, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'R1 rejeita o segundo fe80::1 porque todo IPv6 unicast deve ser único no roteador.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'A unicidade global aplica-se ao GUA; o LLA precisa ser único apenas dentro de cada enlace local.',
      },
      {
        letter: 'B',
        text: 'A configuração é válida porque o escopo de fe80::1 restringe-se a cada enlace.',
      },
      {
        letter: 'C',
        text: 'O comando show ipv6 interface brief omite endereços GUA e mostra somente LLAs.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'show ipv6 interface brief exibe tanto o LLA quanto todos os endereços GUA configurados na interface.',
      },
      {
        letter: 'D',
        text: 'Os hosts da LAN B ficarão sem gateway padrão se o GUA e o LLA diferirem em prefixo.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Em IPv6, é prática padrão e recomendada usar o LLA (fe80::1) como gateway padrão mesmo com prefixo GUA distinto.',
      },
      {
        letter: 'E',
        text: 'O IOS converte automaticamente fe80::1 em EUI-64 sempre que o GUA usa prefixo /64.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Um LLA configurado manualmente substitui o LLA automático e não é convertido em EUI-64 pelo sistema.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Como o LLA (FE80::/10) tem significado estritamente local ao link e nunca é roteado, é totalmente válido configurar fe80::1 tanto em G0/0/0 quanto em G0/0/1 do mesmo roteador, mantendo cada interface em sua respectiva sub-rede GUA.',
  },
];
