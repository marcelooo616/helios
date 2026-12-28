import type { LessonSection } from '../../types/course';
import { questoes17_2 } from './questoes/q17_2';

export const secao17_2: LessonSection = {
  id: 'mod17-sec2',
  numero: '17.2',
  titulo: 'Aplicações, Protocolos de Rede e Tráfego em Tempo Real (QoS)',
  tempoLeituraMin: 8,
  palavrasChave: [
    'aplicacoes de rede',
    'servicos de aplicacao',
    'SSH',
    'SFTP',
    'HTTPS',
    'SMTP',
    'IMAP',
    'VoIP',
    'Telefonia IP',
    'QoS',
    'RTP',
    'RTCP',
  ],
  resumoCurto:
    'Diferença entre aplicações de rede e serviços de aplicação, protocolos comuns e versões seguras, VoIP vs. Telefonia IP, RTP/RTCP e filas de prioridade QoS.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Uma rede só é tão útil quanto as aplicações que executam sobre ela. Depois de projetar a topologia física e o endereçamento lógico, é preciso compreender como os programas interagem com a pilha de protocolos e quais mecanismos garantem desempenho adequado ao tráfego sensível a atraso.',
    },
    {
      tipo: 'lista',
      titulo: 'Duas formas pelas quais o software interage com a rede',
      itens: [
        {
          rotulo: 'Aplicações de rede',
          texto:
            'Implementam diretamente os protocolos da camada de aplicação e são capazes de se comunicar com as camadas inferiores da pilha de protocolos (por exemplo, navegadores web e clientes de e-mail).',
        },
        {
          rotulo: 'Serviços da camada de aplicação',
          texto:
            'Atendem programas que não reconhecem a rede diretamente, atuando como interface que prepara os dados para transferência pela rede (como serviços de impressão em rede ou compartilhamento de arquivos).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Protocolos Comuns e Migração para Versões Seguras',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Os protocolos de rede definem os processos fim a fim de uma sessão de comunicação, os tipos e a sintaxe das mensagens, o significado de cada campo informativo, a forma como as mensagens são enviadas e esperadas e a interação com a camada adjacente. Em redes pequenas, um único servidor físico pode hospedar múltiplos serviços simultaneamente (como e-mail, FTP e SSH). Por política de segurança, recomenda-se sempre substituir protocolos em texto claro por suas contrapartes criptografadas.',
    },
    {
      tipo: 'tabela',
      legenda: 'Principais protocolos de aplicação em redes pequenas e suas versões seguras',
      cabecalhos: ['Função', 'Protocolo Tradicional (Porta)', 'Versão Segura Recomendada (Porta)', 'Observação'],
      linhas: [
        ['Acesso remoto CLI', 'Telnet (TCP 23)', 'SSH (TCP 22)', 'SSH criptografa credenciais e sessão'],
        ['Navegação Web', 'HTTP (TCP 80)', 'HTTPS (TCP 443)', 'HTTPS usa TLS para confidencialidade'],
        ['Transferência de arquivos', 'FTP (TCP 20/21)', 'SFTP (TCP 22)', 'SFTP transfere arquivos sobre túnel SSH'],
        ['Correio eletrônico', 'SMTP (TCP 25) / IMAP (TCP 143)', 'SMTPS / IMAPS (TLS)', 'SMTP envia; IMAP recupera e sincroniza'],
        ['Atribuição automática de IP', 'DHCP (UDP 67/68)', 'DHCP Snooping (proteção L2)', 'Automatiza IP, máscara, gateway e DNS'],
        ['Resolução de nomes', 'DNS (UDP/TCP 53)', 'DNSSEC / DoT / DoH', 'Traduz nomes (www.cisco.com) em IPs'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Tráfego em Tempo Real, VoIP, Telefonia IP e QoS',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Roteadores e switches em uma rede pequena precisam ser preparados para suportar tráfego em tempo real, como voz e vídeo, que é extremamente sensível a latência (atraso) e jitter (variação de atraso). Antes de implantar voz sobre dados, o administrador deve avaliar se a infraestrutura possui largura de banda e recursos suficientes.',
    },
    {
      tipo: 'lista',
      titulo: 'Conceitos-chave para aplicações em tempo real',
      itens: [
        {
          rotulo: 'VoIP (Voice over IP)',
          texto:
            'Solução geralmente mais barata do que a telefonia tradicional, porém sujeita à degradação de qualidade quando a rede não possui dimensionamento e priorização adequados.',
        },
        {
          rotulo: 'Telefonia IP',
          texto:
            'Arquitetura corporativa que emprega servidores dedicados para oferecer controle rigoroso de chamadas, sinalização avançada e recursos integrados de telefonia.',
        },
        {
          rotulo: 'Protocolos RTP e RTCP',
          texto:
            'O RTP (Real-Time Transport Protocol) transporta os fluxos de áudio e vídeo em tempo real, enquanto o RTCP (Real-Time Transport Control Protocol) monitora estatísticas de entrega e qualidade da transmissão.',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Exemplo clássico de enfileiramento prioritário QoS em quatro filas',
      cabecalhos: ['Fila de Prioridade', 'Tipo de Tráfego', 'Justificativa Técnica'],
      linhas: [
        ['Alta (High)', 'Voz em tempo real (VoIP / Telefonia IP)', 'Sempre atendida primeiro; intolerante a atrasos e cortes'],
        ['Média (Medium)', 'Correio eletrônico (SMTP)', 'Tráfego corporativo relevante, mas tolerante a pequenos atrasos'],
        ['Normal (Normal)', 'Mensagens instantâneas (IM)', 'Comunicação interativa leve sem exigência estrita de banda'],
        ['Baixa (Low)', 'Transferência de arquivos (FTP)', 'Consome alta banda e tolera perfeitamente enfileiramento'],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Sem QoS configurado no roteador de borda, um único download ou upload volumoso via FTP ou backup em nuvem satura o enlace WAN e faz com que chamadas de voz fiquem picotadas ou caiam. A fila prioritária garante que pacotes de voz sempre "furem a fila" na saída da interface.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção a três pontos recorrentes em provas: (1) o trio de migração segura Telnet→SSH, FTP→SFTP e HTTP→HTTPS; (2) a dupla RTP (transporte de mídia) + RTCP (controle de qualidade) em tempo real; e (3) a ordem das quatro filas de prioridade do material Cisco (Alta: Voz, Média: SMTP, Normal: Mensagens Instantâneas, Baixa: FTP).',
    },
  ],
  practiceQuestions: questoes17_2,
};
