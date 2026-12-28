import type { CesgranrioQuestion } from '../../../types/course';

export const questoes17_2: CesgranrioQuestion[] = [
  {
    id: 'q17_2_1',
    topicTag: 'Aplicações, Protocolos de Rede e Tráfego em Tempo Real (QoS)',
    sectionId: 'mod17-sec2',
    difficulty: 'Fácil',
    statement:
      'A equipe de segurança de uma pequena empresa revisou os protocolos utilizados por seus servidores internos e definiu uma política exigindo a substituição de protocolos em texto claro por versões seguras.\n\nOs substitutos seguros recomendados para Telnet, FTP e HTTP são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'SNMP, TFTP e SMTP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'SNMP é gerenciamento, TFTP é transferência trivial sem criptografia e SMTP é envio de e-mail.',
      },
      {
        letter: 'B',
        text: 'SSH, SFTP e HTTPS.',
      },
      {
        letter: 'C',
        text: 'IMAP, DHCP e DNS.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'IMAP, DHCP e DNS desempenham funções completamente distintas (e-mail, atribuição de IP e resolução de nomes).',
      },
      {
        letter: 'D',
        text: 'RTP, RTCP e ICMP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'RTP e RTCP atendem tráfego em tempo real e ICMP atua em diagnóstico de Camada 3.',
      },
      {
        letter: 'E',
        text: 'SFTP, HTTPS e SSH.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Contém os protocolos corretos, mas fora da ordem solicitada pelo enunciado (respectivamente Telnet, FTP e HTTP).',
      },
    ],
    correctLetter: 'B',
    justification:
      'Para garantir confidencialidade e integridade em trânsito, as políticas corporativas substituem Telnet por SSH (acesso remoto seguro), FTP por SFTP (transferência segura de arquivos) e HTTP por HTTPS (navegação web criptografada).',
  },
  {
    id: 'q17_2_2',
    topicTag: 'Aplicações, Protocolos de Rede e Tráfego em Tempo Real (QoS)',
    sectionId: 'mod17-sec2',
    difficulty: 'Média',
    statement:
      'Em uma filial com link WAN limitado, os usuários reclamam de cortes no áudio das ligações sempre que ocorrem grandes transferências de arquivos ou envios de e-mails com anexos pesados.\n\nAo configurar uma fila prioritária de QoS com quatro classes de tráfego, a ordem correta da maior para a menor prioridade é:',
    options: [
      {
        letter: 'A',
        text: 'FTP (alta), mensagens instantâneas (média), SMTP (normal) e voz em tempo real (baixa).',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inverte a lógica de priorização, colocando o tráfego menos sensível a atraso (FTP) no topo e a voz no fim.',
      },
      {
        letter: 'B',
        text: 'SMTP (alta), voz em tempo real (média), FTP (normal) e mensagens instantâneas (baixa).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'E-mail (SMTP) tolera atrasos sem prejuízo perceptível, enquanto voz exige atendimento imediato na fila de alta prioridade.',
      },
      {
        letter: 'C',
        text: 'Voz em tempo real (alta), FTP (média), mensagens instantâneas (normal) e SMTP (baixa).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta a voz na prioridade mais alta, mas eleva o FTP indevidamente acima de correio eletrônico e mensagens.',
      },
      {
        letter: 'D',
        text: 'Voz em tempo real (alta), SMTP (média), mensagens instantâneas (normal) e FTP (baixa).',
      },
      {
        letter: 'E',
        text: 'Mensagens instantâneas (alta), voz em tempo real (média), SMTP (normal) e FTP (baixa).',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Mensagens instantâneas de texto não têm a mesma sensibilidade crítica a latência e jitter que o tráfego de voz.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No modelo de fila prioritária com quatro classes, o tráfego de voz em tempo real ocupa a fila de alta prioridade, seguido por SMTP (média), mensagens instantâneas (normal) e transferências FTP (baixa).',
  },
  {
    id: 'q17_2_3',
    topicTag: 'Aplicações, Protocolos de Rede e Tráfego em Tempo Real (QoS)',
    sectionId: 'mod17-sec2',
    difficulty: 'Difícil',
    statement:
      'Um analista de infraestrutura avalia a implantação de comunicação de voz sobre a rede IP de uma empresa e compara soluções básicas de VoIP com uma arquitetura corporativa de Telefonia IP.\n\nConsiderando o suporte a aplicações em tempo real, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Telefonia IP usa servidores com controle rigoroso de chamadas, e RTP/RTCP apoiam o tráfego real.',
      },
      {
        letter: 'B',
        text: 'VoIP garante qualidade superior à telefonia tradicional sem exigir mecanismos de QoS na LAN.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'VoIP costuma ser mais barato, mas pode sofrer degradação de qualidade caso a rede não implemente QoS.',
      },
      {
        letter: 'C',
        text: 'O protocolo SMTP substitui o RTCP no controle de latência e sinalização de chamadas de voz.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'SMTP destina-se ao envio de correio eletrônico; RTP e RTCP são os protocolos voltados ao transporte e controle em tempo real.',
      },
      {
        letter: 'D',
        text: 'Serviços da camada de aplicação comunicam-se diretamente com a camada física sem encapsulamento.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Serviços da camada de aplicação preparam dados para transferência usando a pilha de protocolos, nunca saltando para a camada física.',
      },
      {
        letter: 'E',
        text: 'Cada serviço de rede como DNS, FTP e e-mail exige obrigatoriamente um servidor físico dedicado.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Um mesmo servidor pode hospedar múltiplos serviços simultaneamente (e-mail, FTP, SSH, DNS), especialmente em redes pequenas.',
      },
    ],
    correctLetter: 'A',
    justification:
      'A Telefonia IP emprega servidores dedicados com controle rigoroso de chamadas e sinalização, enquanto aplicações em tempo real contam com QoS e os protocolos RTP (transporte em tempo real) e RTCP (controle de transporte em tempo real).',
  },
];
