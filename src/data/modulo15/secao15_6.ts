import type { LessonSection } from '../../types/course';
import { questoes15_6 } from './questoes/q15_6';

export const secao15_6: LessonSection = {
  id: 'mod15-sec6',
  numero: '15.6',
  titulo: 'DHCP, Transferência de Arquivos e Portas Padrão',
  tempoLeituraMin: 9,
  palavrasChave: [
    'dhcp',
    'dora',
    'dhcpv6',
    'ftp',
    'tftp',
    'smb',
    'samba',
    'porta 67',
    'porta 68',
    'porta 20',
    'porta 21',
    'porta 69',
    'porta 445',
    'ssh',
    'telnet',
  ],
  resumoCurto:
    'Atribuição dinâmica de endereços com DHCPv4 (processo DORA) e DHCPv6, transferência/compartilhamento de arquivos via FTP, TFTP e SMB e tabela consolidada de portas TCP/UDP.',
  blocos: [
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'DHCPv4 e Processo DORA (UDP 67 e UDP 68)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O DHCP (Dynamic Host Configuration Protocol) automatiza a atribuição de endereços IPv4, máscara de sub-rede, gateway padrão e servidores DNS aos hosts a partir de um pool de endereços disponíveis. Ele opera sobre UDP usando a porta 67 no servidor e a porta 68 no cliente. Em redes corporativas, é comum combinar DHCP para estações de trabalho com endereçamento estático para equipamentos críticos como roteadores (gateway), servidores e impressoras.',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'DHCPDISCOVER (Descoberta)',
          texto:
            'Quando o cliente é ligado ou conectado à rede, envia um pacote em broadcast perguntando quais servidores DHCP estão disponíveis.',
        },
        {
          rotulo: 'DHCPOFFER (Oferta)',
          texto:
            'Um ou mais servidores DHCP respondem oferecendo um endereço IP disponível do pool junto com máscara e demais parâmetros. Se houver múltiplas ofertas, o cliente escolhe apenas uma.',
        },
        {
          rotulo: 'DHCPREQUEST (Solicitação)',
          texto:
            'O cliente responde indicando formalmente qual servidor e qual endereço ofertado deseja utilizar (também informando implicitamente aos demais servidores que suas ofertas não foram escolhidas).',
        },
        {
          rotulo: 'DHCPACK (Confirmação)',
          texto:
            'O servidor escolhido confirma a concessão (lease) do endereço ao cliente. Se a oferta não for mais válida (por exemplo, IP atribuído a outro host), o servidor envia um DHCPNAK e o cliente reinicia todo o processo DORA.',
        },
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'No DHCPv6, o serviço cumpre papel semelhante para IPv6, porém o endereço de gateway padrão é anunciado pelo próprio roteador por meio de mensagens RA (Router Advertisement). As mensagens DHCPv6 recebem nomenclatura equivalente: Solicit, Advertise, Request (em alocação stateful; ou Information-Request em modo stateless para obter apenas opções como DNS) e Reply.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Compartilhamento e Transferência de Arquivos: FTP, TFTP e SMB',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'FTP (File Transfer Protocol — TCP 21 e TCP 20)',
          texto:
            'Permite upload e download de arquivos entre cliente e servidor utilizando duas conexões TCP distintas: a porta TCP 21 estabelece a conexão de controle (comandos e autenticação), enquanto a porta TCP 20 é utilizada para a conexão de dados no modo ativo.',
        },
        {
          rotulo: 'TFTP (Trivial File Transfer Protocol — UDP 69)',
          texto:
            'Alternativa simplificada ao FTP sem autenticação complexa e sem canal de controle separado, operando sobre UDP na porta 69. É amplamente utilizado em ambientes Cisco para backup e restauração rápida de imagens IOS e arquivos de configuração dentro de uma LAN.',
        },
        {
          rotulo: 'SMB (Server Message Block — TCP 445)',
          texto:
            'Protocolo cliente-servidor de compartilhamento de arquivos e impressoras baseado em sessões persistentes de longa duração: uma vez conectado, o cliente enxerga e manipula o recurso remoto como se fosse local até encerrar manualmente a sessão. Popularizado pelo Windows, conta com interoperabilidade em Linux/Unix via Samba e também possui suporte no macOS (Apple).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Tabela Consolidada de Portas Padrão e Protocolos de Transporte',
    },
    {
      tipo: 'tabela',
      legenda: 'Referência essencial de portas bem conhecidas (0–1023) da Camada de Aplicação',
      cabecalhos: ['Protocolo', 'Transporte', 'Porta Padrão', 'Finalidade Principal'],
      linhas: [
        ['FTP (Dados)', 'TCP', '20', 'Transferência de dados do FTP (modo ativo)'],
        ['FTP (Controle)', 'TCP', '21', 'Comandos e controle de sessão FTP'],
        ['SSH', 'TCP', '22', 'Acesso remoto seguro e criptografado via linha de comando'],
        ['Telnet', 'TCP', '23', 'Acesso remoto em texto claro (inseguro)'],
        ['SMTP', 'TCP', '25', 'Envio e encaminhamento (relay) de e-mails'],
        ['DNS', 'UDP / TCP', '53', 'Resolução de nomes (UDP consultas; TCP transferência de zona / >512 B)'],
        ['DHCP (Servidor)', 'UDP', '67', 'Porta de escuta do servidor DHCPv4'],
        ['DHCP (Cliente)', 'UDP', '68', 'Porta de escuta do cliente DHCPv4'],
        ['TFTP', 'UDP', '69', 'Transferência trivial/leve de arquivos sem autenticação'],
        ['HTTP', 'TCP', '80', 'Transferência de páginas web em texto claro'],
        ['POP3', 'TCP', '110', 'Recebimento de e-mails (exclui do servidor por padrão)'],
        ['IMAP', 'TCP', '143', 'Recebimento e sincronização de e-mails no servidor'],
        ['HTTPS', 'TCP', '443', 'Navegação web segura com criptografia TLS/SSL'],
        ['SMB', 'TCP', '445', 'Compartilhamento persistente de arquivos/impressoras (Windows/Samba)'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração básica de servidor DHCPv4 e backup TFTP no Cisco IOS',
      linguagem: 'text',
      codigo: `R1(config)# ip dhcp excluded-address 192.168.10.1 192.168.10.10
R1(config)# ip dhcp pool LAN_FILIAL
R1(dhcp-config)# network 192.168.10.0 255.255.255.0
R1(dhcp-config)# default-router 192.168.10.1
R1(dhcp-config)# dns-server 10.10.1.10
R1(dhcp-config)# domain-name empresa.local
R1(dhcp-config)# exit

! Verificando concessões ativas e salvando configuração via TFTP (UDP 69)
R1# show ip dhcp binding
R1# copy running-config tftp://10.10.1.50/R1-backup.cfg`,
      observacao:
        'A faixa excluída (192.168.10.1–192.168.10.10) preserva endereços estáticos para o gateway padrão, servidores e impressoras, evitando conflitos de IP com o pool dinâmico.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em projetos de firewall de borda e ACLs internas, errar o protocolo de transporte (liberar TCP onde o serviço usa UDP, ou vice-versa) é uma das causas mais comuns de indisponibilidade. Por exemplo, liberar apenas TCP 67/68 bloqueia o DHCP, e liberar apenas TCP 21 impede a transferência de dados FTP em modo ativo se a porta TCP 20 for bloqueada.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Guarde três armadilhas recorrentes da Cesgranrio: (1) FTP usa TCP 21 para controle e TCP 20 para dados — os candidatos frequentemente invertem esses números; (2) no DHCP, o servidor escuta na UDP 67 e o cliente na UDP 68, e o ciclo completo é Discover, Offer, Request e Ack; (3) TFTP usa UDP 69 enquanto SMB usa TCP 445 (com implementação Samba no Linux/Unix).',
    },
  ],
  practiceQuestions: questoes15_6,
};
