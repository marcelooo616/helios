import type { CesgranrioQuestion } from '../../../types/course';

export const questoes15_6: CesgranrioQuestion[] = [
  {
    id: 'q15_6_1',
    topicTag: 'DHCP, Transferência de Arquivos e Portas Padrão',
    sectionId: 'mod15-sec6',
    difficulty: 'Média',
    statement:
      'Ao ser conectada à VLAN de usuários, uma estação recém-ligada precisa obter automaticamente endereço IPv4, máscara, gateway padrão e DNS por meio do processo DORA do DHCPv4.\n\nA ordem correta das quatro mensagens trocadas entre cliente e servidor é:',
    options: [
      {
        letter: 'A',
        text: 'DHCPDISCOVER, DHCPOFFER, DHCPREQUEST e DHCPACK.',
      },
      {
        letter: 'B',
        text: 'DHCPREQUEST, DHCPOFFER, DHCPDISCOVER e DHCPACK.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'O cliente primeiro descobre servidores (DISCOVER) antes de solicitar um endereço específico (REQUEST).',
      },
      {
        letter: 'C',
        text: 'DHCPOFFER, DHCPDISCOVER, DHCPACK e DHCPREQUEST.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte quem inicia a troca e coloca a confirmação (ACK) antes da solicitação (REQUEST).',
      },
      {
        letter: 'D',
        text: 'DHCPDISCOVER, DHCPACK, DHCPOFFER e DHCPNAK.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Inicia corretamente com DISCOVER, mas omite REQUEST e encerra com NAK (negação) como se fosse etapa padrão.',
      },
      {
        letter: 'E',
        text: 'Solicit, Advertise, Request e Reply nas portas TCP 67 e 68.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Mistura os nomes das mensagens do DHCPv6 com o DHCPv4 e ainda troca UDP por TCP nas portas 67/68.',
      },
    ],
    correctLetter: 'A',
    justification:
      'No DHCPv4 (portas UDP 67 servidor e 68 cliente), o processo DORA segue a sequência: Discover (cliente busca servidor), Offer (servidor oferta IP), Request (cliente escolhe/solicita) e Ack (servidor confirma a concessão).',
  },
  {
    id: 'q15_6_2',
    topicTag: 'DHCP, Transferência de Arquivos e Portas Padrão',
    sectionId: 'mod15-sec6',
    difficulty: 'Média',
    statement:
      'Um analista compara protocolos de transferência e compartilhamento de arquivos antes de publicar regras em um firewall interno que separa estações Linux/Windows dos servidores.\n\nAssinale a alternativa que associa corretamente protocolo, transporte e característica.',
    options: [
      {
        letter: 'A',
        text: 'FTP usa UDP 20 para controle e UDP 21 para dados em sessões sem estado.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'O FTP opera sobre TCP (não UDP) e inverte as portas: 21 é controle e 20 é dados no modo ativo.',
      },
      {
        letter: 'B',
        text: 'TFTP usa TCP 69 e exige autenticação forte com canal duplo de sessão.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'TFTP opera sobre UDP 69, é simplificado, não utiliza canal duplo nem autenticação complexa.',
      },
      {
        letter: 'C',
        text: 'SMB usa TCP 445 e mantém sessões persistentes, compatíveis via Samba.',
      },
      {
        letter: 'D',
        text: 'SMB usa UDP 445 e apaga arquivos remotos assim que são lidos pelo cliente.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'SMB utiliza TCP 445 e não exclui arquivos lidos (comportamento confundido com POP3 padrão).',
      },
      {
        letter: 'E',
        text: 'FTP usa TCP 21 para dados e TCP 22 para envio criptografado de comandos.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'A porta TCP 22 pertence ao SSH; no FTP, TCP 21 é controle e TCP 20 é dados (modo ativo).',
      },
    ],
    correctLetter: 'C',
    justification:
      'O SMB (Server Message Block) opera sobre TCP 445 com sessões de longa duração, permitindo acessar arquivos remotos como locais; em Linux/Unix, a interoperabilidade com Windows é implementada pelo Samba.',
  },
  {
    id: 'q15_6_3',
    topicTag: 'DHCP, Transferência de Arquivos e Portas Padrão',
    sectionId: 'mod15-sec6',
    difficulty: 'Difícil',
    statement:
      'Um roteador Cisco de uma filial executa o comando abaixo para salvar rapidamente sua configuração ativa em um servidor de backup da LAN, enquanto usuários reclamam de falha no FTP:\n\ncopy running-config tftp://10.10.1.50/R1.cfg\n\nSabendo que uma ACL bloqueia UDP 69 e TCP 20, mas permite TCP 21, qual será o efeito prático?',
    options: [
      {
        letter: 'A',
        text: 'O backup TFTP falha por bloqueio TCP 20, mas o FTP transfere arquivos normalmente.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte as portas: o TFTP depende de UDP 69 (não TCP 20) e o FTP em modo ativo precisa de TCP 20 para dados.',
      },
      {
        letter: 'B',
        text: 'O backup TFTP falha por UDP 69 e o FTP ativo abre controle sem transferir dados.',
      },
      {
        letter: 'C',
        text: 'Ambos funcionam com sucesso, pois a porta TCP 21 substitui UDP 69 e TCP 20.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'A porta TCP 21 serve apenas ao canal de controle do FTP e não transporta TFTP nem dados do FTP ativo.',
      },
      {
        letter: 'D',
        text: 'O DHCPv4 também deixa de funcionar, pois depende diretamente da porta UDP 69.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'DHCPv4 opera nas portas UDP 67 e 68; UDP 69 é exclusiva do serviço TFTP.',
      },
      {
        letter: 'E',
        text: 'O TFTP conclui o backup usando SSH na porta 22 como túnel alternativo nativo.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'SSH realmente usa TCP 22, mas o TFTP não faz fallback nativo para túnel SSH.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Como o TFTP opera em UDP 69, o backup do roteador será bloqueado pela ACL. Já no FTP em modo ativo, a liberação apenas de TCP 21 permite estabelecer o canal de controle (autenticação e comandos), mas o bloqueio de TCP 20 impede a conexão de dados.',
  },
];
