import type { CesgranrioQuestion } from '../../types/course';

export const simulado15: CesgranrioQuestion[] = [
  {
    id: 'sim15_1',
    topicTag: 'Camadas de Aplicação, Apresentação e Sessão',
    sectionId: 'mod15-sec1',
    difficulty: 'Fácil',
    statement:
      'Em um projeto de arquitetura de redes corporativas, um engenheiro mapeia quais funções do modelo de referência OSI tratam da interface direta com os programas do usuário.\n\nA camada do modelo OSI mais próxima do usuário final, que fornece base para os programas acessarem a rede, é a camada de:',
    options: [
      {
        letter: 'A',
        text: 'Sessão, responsável apenas por reiniciar diálogos que ficaram ociosos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A camada de Sessão (5) gerencia diálogos, mas não é a camada mais próxima do usuário nem fornece interface direta aos programas.',
      },
      {
        letter: 'B',
        text: 'Apresentação, limitada à tradução binária de cabos de fibra óptica.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A conversão física em sinais ópticos ocorre na camada Física (1); a camada 6 trata formatação, compressão e criptografia.',
      },
      {
        letter: 'C',
        text: 'Transporte, responsável por definir o formato das URLs em navegadores.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Transporte (camada 4) segmenta dados e controla entrega fim a fim, sem definir formatos de mensagens ou URLs.',
      },
      {
        letter: 'D',
        text: 'Aplicação, que intermedeia softwares do usuário e protocolos de rede.',
      },
      {
        letter: 'E',
        text: 'Rede, responsável por renderizar páginas HTML e controlar caixas postais.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'A camada de Rede (3) cuida de endereçamento lógico IP e roteamento de pacotes, não de aplicações do usuário.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No modelo OSI, a camada 7 (Aplicação) é a mais próxima do usuário final e fornece os serviços e protocolos para que os softwares acessem e troquem mensagens pela rede.',
  },
  {
    id: 'sim15_2',
    topicTag: 'Serviço de Nomes de Domínio (DNS) e Diagnóstico',
    sectionId: 'mod15-sec5',
    difficulty: 'Média',
    statement:
      'Um analista revisa a tabela de registros DNS de uma empresa que está migrando parte de seus serviços web e de correio eletrônico para infraestrutura IPv6.\n\nOs tipos de registro DNS corretos para endereço IPv4, endereço IPv6 e servidor de nomes autoritativo são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'AAAA, A e MX, associados exclusivamente ao encaminhamento de e-mails.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte A (IPv4) com AAAA (IPv6) e confunde NS (servidor de nomes) com MX (servidor de e-mail).',
      },
      {
        letter: 'B',
        text: 'A, AAAA e NS, mapeando cada tipo de recurso ao seu respectivo registro.',
      },
      {
        letter: 'C',
        text: 'MX, NS e CNAME, usados para atribuir endereços IP dinâmicos na LAN.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Esses registros pertencem ao DNS e não atribuem endereços dinâmicos (função do DHCP), além de não corresponderem a IPv4/IPv6.',
      },
      {
        letter: 'D',
        text: 'A, AAAA e MX, pois o servidor autoritativo é sempre o servidor postal.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'A e AAAA estão corretos, mas o registro de servidor de nomes autoritativo é NS, e não MX.',
      },
      {
        letter: 'E',
        text: 'NS, A e AAAA, operando na porta TCP 67 para consultas hierárquicas.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Além de inverter a ordem dos registros, troca a porta do DNS (53) pela porta do servidor DHCP (67).',
      },
    ],
    correctLetter: 'B',
    justification:
      'No DNS, o registro A mapeia nomes para endereços IPv4, o registro AAAA (Quad-A) mapeia nomes para endereços IPv6 e o registro NS identifica o servidor de nomes autoritativo da zona.',
  },
  {
    id: 'sim15_3',
    topicTag: 'Protocolos Web: HTTP, HTTPS e Navegação',
    sectionId: 'mod15-sec3',
    difficulty: 'Fácil',
    statement:
      'Um analista de segurança web realiza uma captura de pacotes em uma intranet e observa credenciais de acesso trafegando em texto claro entre o navegador e o servidor.\n\nA solução padrão para cifrar o tráfego web entre cliente e servidor, protegendo-o em trânsito, é:',
    options: [
      {
        letter: 'A',
        text: 'Manter o HTTP na porta TCP 80 e substituir o HTML por texto simples.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'HTTP na porta TCP 80 permanece sem criptografia; remover marcação HTML não cifra os pacotes na rede.',
      },
      {
        letter: 'B',
        text: 'Trocar o método HTTP GET pelo método PUT para ocultar senhas na URL.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Alterar o método HTTP não criptografa o canal; em HTTP puro, qualquer método trafega em texto claro.',
      },
      {
        letter: 'C',
        text: 'Migrar o portal para o protocolo Telnet na porta TCP 23 com autenticação.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Telnet é um protocolo de acesso remoto em texto claro (inseguro) e não substitui a navegação web.',
      },
      {
        letter: 'D',
        text: 'Configurar o navegador para enviar requisições HTTP via porta UDP 53.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'UDP 53 é a porta de consultas DNS; navegadores não transportam sessões HTTP criptografadas nessa porta.',
      },
      {
        letter: 'E',
        text: 'Adotar HTTPS na porta TCP 443, encapsulando o HTTP com criptografia TLS.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O HTTPS (HTTP Secure) opera na porta TCP 443 e adiciona criptografia TLS/SSL sobre o HTTP, garantindo confidencialidade, integridade e autenticação do servidor contra interceptação em trânsito.',
  },
  {
    id: 'sim15_4',
    topicTag: 'DHCP, Transferência de Arquivos e Portas Padrão',
    sectionId: 'mod15-sec6',
    difficulty: 'Difícil',
    statement:
      'Durante uma auditoria em uma rede corporativa segmentada, um analista avalia as afirmações sobre DHCPv4 e DHCPv6 listadas abaixo:\n\nI — No DHCPv4, o servidor escuta na porta UDP 67 e o cliente utiliza a porta UDP 68 para receber respostas.\nII — Quando uma oferta DHCPv4 expira ou deixa de ser válida antes da confirmação, o servidor envia um DHCPNAK para que o cliente reinicie o processo.\nIII — No DHCPv6, o endereço do gateway padrão é obtido pelos hosts por meio de mensagens RA (Router Advertisement) enviadas pelo roteador.\nIV — No DHCPv4, o processo DORA dispensa a mensagem DHCPREQUEST quando há apenas um servidor DHCP na sub-rede.\n\nEstá correto o que se afirma **APENAS** em:',
    options: [
      {
        letter: 'A',
        text: 'I, II e III, refletindo a operação real do DHCPv4 e do DHCPv6.',
      },
      {
        letter: 'B',
        text: 'I e IV, pois o cliente único pula diretamente de Offer para Ack.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'O item I está correto, porém o IV é falso: o cliente sempre envia DHCPREQUEST mesmo existindo apenas um servidor.',
      },
      {
        letter: 'C',
        text: 'II e III, restringindo as portas UDP 67 e 68 exclusivamente ao DHCPv6.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Omite o item I verdadeiro e restringe incorretamente as portas 67/68 ao DHCPv6 (DHCPv6 usa UDP 546/547).',
      },
      {
        letter: 'D',
        text: 'I, III e IV, excluindo o uso do DHCPNAK na negativa de concessão.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O item II é verdadeiro (DHCPNAK invalida a solicitação e força reinício) e o item IV é falso.',
      },
      {
        letter: 'E',
        text: 'II e IV, pois o gateway padrão IPv6 é configurado somente via DHCPDISCOVER.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'DHCPDISCOVER é exclusivo do DHCPv4; no IPv6, o gateway padrão é anunciado via mensagens RA do roteador.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Estão corretos I (UDP 67 servidor e UDP 68 cliente no DHCPv4), II (DHCPNAK reinicia o processo se a oferta não for mais válida) e III (gateway padrão IPv6 via Router Advertisement). O item IV é falso porque DHCPREQUEST é sempre obrigatório no ciclo DORA.',
  },
  {
    id: 'sim15_5',
    topicTag: 'Protocolos de E-mail: SMTP, POP3 e IMAP',
    sectionId: 'mod15-sec4',
    difficulty: 'Média',
    statement:
      'Um usuário configurou seu cliente de e-mail com POP3 no desktop e notou que as mensagens lidas ali sumiram ao abrir o aplicativo no celular.\n\nA explicação técnica para esse comportamento padrão do POP3 é que esse protocolo:',
    options: [
      {
        letter: 'A',
        text: 'Mantém os originais no servidor na porta TCP 143 e sincroniza apenas metadados.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Descreve o funcionamento e a porta do IMAP (TCP 143), não do POP3 (TCP 110).',
      },
      {
        letter: 'B',
        text: 'Opera exclusivamente na porta TCP 25 e descarta e-mails após encaminhar cópias.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'A porta TCP 25 pertence ao SMTP; o POP3 opera na porta TCP 110.',
      },
      {
        letter: 'C',
        text: 'Exclui as mensagens do servidor após baixá-las para o primeiro cliente.',
      },
      {
        letter: 'D',
        text: 'Bloqueia o acesso de dispositivos móveis por não suportar conexões TCP.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O POP3 funciona sobre TCP e não bloqueia celulares; as mensagens somem do servidor devido à exclusão pós-download.',
      },
      {
        letter: 'E',
        text: 'Transfere os e-mails para uma fila SMTP local que impede leitura simultânea.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A fila SMTP ocorre no envio/encaminhamento de saída, não no recebimento POP3 pelo destinatário.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Por padrão, quando um cliente baixa e-mails via POP3 (TCP 110), as mensagens são excluídas do servidor após o download, impedindo que outros dispositivos recuperem essas mesmas mensagens depois.',
  },
  {
    id: 'sim15_6',
    topicTag: 'Modelos Cliente-Servidor e Ponto a Ponto (P2P)',
    sectionId: 'mod15-sec2',
    difficulty: 'Fácil',
    statement:
      'Em um laboratório sem servidor central, um administrador prepara uma aplicação ponto a ponto (P2P) para troca direta de arquivos entre estações.\n\nPara que cada estação participe dessa aplicação P2P, é requisito obrigatório executar:',
    options: [
      {
        letter: 'A',
        text: 'Um servidor DHCP local e uma instância dedicada de banco relacional.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Aplicações P2P não exigem banco de dados relacional nem servidor DHCP local exclusivo em cada estação.',
      },
      {
        letter: 'B',
        text: 'Apenas o protocolo SMTP para encaminhar os arquivos em buffer interno.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'SMTP destina-se ao transporte de e-mails, não à execução de aplicações P2P de compartilhamento direto.',
      },
      {
        letter: 'C',
        text: 'Um túnel criptografado obrigatório para um servidor central de arquivos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O objetivo da aplicação P2P é justamente dispensar um servidor central dedicado para hospedar os arquivos.',
      },
      {
        letter: 'D',
        text: 'Somente uma interface de cliente web, sem nenhum processo residente ativo.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'A interface de cliente é necessária, mas sozinha não basta: falta o serviço em segundo plano para atender pares.',
      },
      {
        letter: 'E',
        text: 'Uma interface de cliente e um serviço em segundo plano em cada nó.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Para que cada dispositivo atue tanto como cliente quanto como servidor em uma aplicação P2P, é necessário executar uma interface de cliente e manter um serviço (daemon) em segundo plano atendendo requisições dos outros pares.',
  },
  {
    id: 'sim15_7',
    topicTag: 'Serviço de Nomes de Domínio (DNS) e Diagnóstico',
    sectionId: 'mod15-sec5',
    difficulty: 'Difícil',
    statement:
      'Um analista de operações captura uma resposta DNS na rede corporativa e examina a estrutura única da mensagem utilizada tanto em consultas quanto em respostas.\n\nAs quatro seções que compõem o formato padrão de mensagem DNS são:',
    options: [
      {
        letter: 'A',
        text: 'Discover, Offer, Request e Ack, garantindo a concessão temporária do nome.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Discover, Offer, Request e Ack são as mensagens do processo DORA do DHCPv4, não as seções de uma mensagem DNS.',
      },
      {
        letter: 'B',
        text: 'Solicit, Advertise, Information-Request e Reply, exclusivas para IPv6.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Esses nomes referem-se às mensagens do DHCPv6, e não à estrutura interna dos pacotes DNS.',
      },
      {
        letter: 'C',
        text: 'Pergunta, Resposta, Autoridade e Informações Adicionais no mesmo formato.',
      },
      {
        letter: 'D',
        text: 'Origem, Destino, Máscara e Gateway, encapsulados exclusivamente em TCP 53.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Mistura parâmetros de IP/DHCP com o DNS e restringe incorretamente o transporte apenas a TCP 53.',
      },
      {
        letter: 'E',
        text: 'GET, POST, PUT e DELETE, reaproveitadas pelo DNS sobre a camada HTTP.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Esses são verbos/métodos HTTP da web, não as seções de cabeçalho/corpo do protocolo DNS.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O DNS emprega um formato único de mensagem para consultas e respostas contendo quatro seções: Pergunta (Question), Resposta (Answer), Autoridade (Authority) e Informações Adicionais (Additional).',
  },
  {
    id: 'sim15_8',
    topicTag: 'DHCP, Transferência de Arquivos e Portas Padrão',
    sectionId: 'mod15-sec6',
    difficulty: 'Média',
    statement:
      'Ao revisar acessos remotos a roteadores de uma planta industrial, a equipe decidiu desabilitar protocolos que enviam credenciais em texto claro.\n\nA substituição recomendada e o respectivo par protocolo/porta correta são:',
    options: [
      {
        letter: 'A',
        text: 'Substituir Telnet (TCP 23) por SSH (TCP 22), que cifra a sessão remota.',
      },
      {
        letter: 'B',
        text: 'Substituir SSH (TCP 22) por Telnet (TCP 23), pois Telnet usa criptografia.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte totalmente os protocolos: Telnet trafega em texto claro (inseguro) e SSH é criptografado.',
      },
      {
        letter: 'C',
        text: 'Substituir Telnet (UDP 23) por TFTP (UDP 69) para sessões interativas CLI.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Telnet usa TCP 23 (não UDP) e TFTP é protocolo de transferência de arquivos, não de acesso remoto CLI.',
      },
      {
        letter: 'D',
        text: 'Manter Telnet (TCP 23) e bloquear TCP 22 para evitar interceptação interna.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Essa ação piora a segurança, mantendo o acesso inseguro em texto claro e bloqueando o protocolo criptografado.',
      },
      {
        letter: 'E',
        text: 'Substituir SSH (TCP 22) por FTP (TCP 21) para administração criptografada.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'As portas estão corretas, mas FTP transfere arquivos em texto claro e não realiza administração CLI segura.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Telnet (TCP 23) envia comandos e credenciais em texto claro. A boa prática de infraestrutura é desabilitá-lo e adotar SSH (TCP 22), que fornece sessão remota segura e criptografada.',
  },
  {
    id: 'sim15_9',
    topicTag: 'Protocolos Web: HTTP, HTTPS e Navegação',
    sectionId: 'mod15-sec3',
    difficulty: 'Média',
    statement:
      'Considere a sequência de eventos que ocorre quando um usuário digita a URL http://www.empresa.com/portal.html no navegador sem ter o endereço IP em cache local:\n\n1. O navegador analisa protocolo, domínio e arquivo da URL.\n2. O navegador renderiza o código HTML exibindo a página ao usuário.\n3. O cliente resolve o nome via DNS e envia uma solicitação HTTP GET.\n4. O servidor web devolve a resposta HTTP contendo o código HTML.\n\nA ordem cronológica correta dessas quatro etapas é:',
    options: [
      {
        letter: 'A',
        text: '3, 1, 4 e 2, enviando o GET antes de interpretar a URL digitada.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'O navegador não pode resolver o domínio nem enviar GET antes de decompor e interpretar a URL.',
      },
      {
        letter: 'B',
        text: '1, 4, 3 e 2, recebendo a resposta HTML antes de consultar o DNS.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Sem obter o IP via DNS e enviar a solicitação GET (etapa 3), o servidor não tem como enviar a resposta (etapa 4).',
      },
      {
        letter: 'C',
        text: '1, 3, 2 e 4, renderizando a página antes da chegada do código HTML.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'A renderização (2) só ocorre após o servidor responder com o código HTML da página (4).',
      },
      {
        letter: 'D',
        text: '1, 3, 4 e 2, concluindo a renderização após o recebimento da resposta.',
      },
      {
        letter: 'E',
        text: '4, 1, 3 e 2, iniciando sempre pelo envio espontâneo do servidor web.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'No modelo requisição-resposta do HTTP, o servidor aguarda a solicitação do cliente antes de responder.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O fluxo HTTP segue exatamente a ordem: interpretação da URL (1), resolução DNS e requisição GET (3), resposta do servidor com código HTML (4) e renderização final pelo navegador (2).',
  },
  {
    id: 'sim15_10',
    topicTag: 'Camadas de Aplicação, Apresentação e Sessão',
    sectionId: 'mod15-sec1',
    difficulty: 'Média',
    statement:
      'Em uma comparação entre as camadas superiores do modelo OSI em um serviço de streaming corporativo, um analista avalia funções de compactação, codecs e gerenciamento de diálogos.\n\nAssinale a alternativa que apresenta **INCORRETA** associação entre função e camada OSI:',
    options: [
      {
        letter: 'A',
        text: 'A camada de Apresentação compacta dados na origem para reduzir tráfego.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Afirmação correta sobre a camada 6 (Apresentação); o enunciado pede a única associação incorreta.',
      },
      {
        letter: 'B',
        text: 'A camada de Sessão define codecs de vídeo MPEG e cifra payloads sensíveis.',
      },
      {
        letter: 'C',
        text: 'A camada de Sessão mantém e reinicia diálogos interrompidos ou ociosos.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Afirmação correta sobre o controle de diálogos da camada 5 (Sessão); não é a alternativa incorreta.',
      },
      {
        letter: 'D',
        text: 'A camada de Aplicação fornece base para requisições web, e-mail e DNS.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Afirmação correta sobre os protocolos servidos pela camada 7 (Aplicação).',
      },
      {
        letter: 'E',
        text: 'A camada de Apresentação descriptografa e descompacta dados no destino.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Afirmação correta: a camada 6 executa tanto a proteção/compactação na origem quanto o processo inverso no destino.',
      },
    ],
    correctLetter: 'B',
    justification:
      'A definição de codecs (formatação de dados) e a criptografia de payloads pertencem à camada de Apresentação (camada 6 do OSI), e não à camada de Sessão (camada 5).',
  },
  {
    id: 'sim15_11',
    topicTag: 'Protocolos de E-mail: SMTP, POP3 e IMAP',
    sectionId: 'mod15-sec4',
    difficulty: 'Fácil',
    statement:
      'Durante a criação de uma política de firewall para a DMZ de correio eletrônico, o analista precisa conferir as portas TCP clássicas dos três principais protocolos de e-mail.\n\nA relação exata entre SMTP, POP3 e IMAP e suas respectivas portas TCP padrão é:',
    options: [
      {
        letter: 'A',
        text: 'SMTP na TCP 25, POP3 na TCP 110 e IMAP na TCP 143.',
      },
      {
        letter: 'B',
        text: 'SMTP na TCP 110, POP3 na TCP 25 e IMAP na TCP 143.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte as portas padrão de SMTP (25) e POP3 (110).',
      },
      {
        letter: 'C',
        text: 'SMTP na TCP 25, POP3 na TCP 143 e IMAP na TCP 110.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Mantém SMTP correto, mas troca as portas de POP3 (110) e IMAP (143).',
      },
      {
        letter: 'D',
        text: 'SMTP na TCP 23, POP3 na TCP 110 e IMAP na TCP 443.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'TCP 23 pertence ao Telnet e TCP 443 pertence ao HTTPS, não a SMTP e IMAP.',
      },
      {
        letter: 'E',
        text: 'SMTP na UDP 25, POP3 na UDP 110 e IMAP na UDP 143.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Todos os três protocolos clássicos de e-mail operam sobre TCP, e não sobre UDP.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Os três protocolos clássicos de e-mail utilizam TCP com as seguintes portas padrão bem conhecidas: SMTP = TCP 25, POP3 = TCP 110 e IMAP = TCP 143.',
  },
  {
    id: 'sim15_12',
    topicTag: 'DHCP, Transferência de Arquivos e Portas Padrão',
    sectionId: 'mod15-sec6',
    difficulty: 'Média',
    statement:
      'Uma empresa opera servidores de arquivos Windows que precisam ser acessados de maneira persistente tanto por estações Windows quanto por servidores Linux na mesma intranet.\n\nSobre o protocolo utilizado e sua interoperabilidade com sistemas Linux/Unix, assinale a opção correta.',
    options: [
      {
        letter: 'A',
        text: 'TFTP na porta UDP 69, mantendo compartilhamentos ativos de longa duração.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'TFTP realiza transferências pontuais sem sessão persistente e sem suporte nativo a diretórios remotos montados.',
      },
      {
        letter: 'B',
        text: 'FTP na porta TCP 20, exigindo encerramento automático a cada arquivo lido.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'No FTP, TCP 20 é apenas o canal de dados (controle é 21) e ele não monta recursos como se fossem locais.',
      },
      {
        letter: 'C',
        text: 'HTTP na porta TCP 80, conhecido como Samba quando executado em servidores Mac.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Samba não é um nome do HTTP, mas sim a implementação livre do protocolo SMB para sistemas Linux/Unix.',
      },
      {
        letter: 'D',
        text: 'SMB na porta TCP 445, interoperável com Linux/Unix por meio do Samba.',
      },
      {
        letter: 'E',
        text: 'SMB na porta UDP 67, exigindo exclusão manual dos arquivos após leitura.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'UDP 67 pertence ao servidor DHCPv4; o SMB utiliza TCP 445 e não apaga arquivos automaticamente após leitura.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O SMB (Server Message Block, TCP 445) estabelece sessões de longa duração permitindo que recursos remotos sejam acessados como locais; em Linux/Unix, a compatibilidade com SMB é fornecida pelo Samba.',
  },
  {
    id: 'sim15_13',
    topicTag: 'Modelos Cliente-Servidor e Ponto a Ponto (P2P)',
    sectionId: 'mod15-sec2',
    difficulty: 'Média',
    statement:
      'Ao comparar um ambiente corporativo baseado em servidores dedicados com um escritório pequeno usando rede ponto a ponto (P2P), um consultor lista critérios de governança.\n\nUma vantagem característica do modelo Cliente-Servidor frente a uma rede P2P simples é:',
    options: [
      {
        letter: 'A',
        text: 'Ausência completa de custos de hardware dedicado ou licença de sistema.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Menor custo inicial sem servidor dedicado é característica da rede P2P simples, não do modelo cliente-servidor.',
      },
      {
        letter: 'B',
        text: 'Centralização de backups, autenticação e controle de acesso nos servidores.',
      },
      {
        letter: 'C',
        text: 'Eliminação da necessidade de definir papéis claros entre origem e destino.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Pelo contrário: o modelo cliente-servidor separa claramente quem solicita (cliente) de quem fornece (servidor).',
      },
      {
        letter: 'D',
        text: 'Dependência exclusiva do protocolo Gnutella para transferir arquivos internos.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Gnutella é exemplo de protocolo para aplicações P2P, não para redes corporativas cliente-servidor.',
      },
      {
        letter: 'E',
        text: 'Dispensa de qualquer política de firewall por não haver tráfego de download.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'Existe intenso tráfego de download e upload no modelo cliente-servidor, e políticas de firewall seguem indispensáveis.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Por concentrar dados e serviços em servidores dedicados, o modelo cliente-servidor facilita a administração centralizada de segurança, autenticação, permissões e rotinas de backup corporativo.',
  },
  {
    id: 'sim15_14',
    topicTag: 'Protocolos Web: HTTP, HTTPS e Navegação',
    sectionId: 'mod15-sec3',
    difficulty: 'Difícil',
    statement:
      'Durante a inspeção de pacotes de uma aplicação web corporativa sem criptografia, um analista identifica três transações HTTP sequenciais registradas no log do servidor:\n\nI — Abertura da página inicial com solicitação do recurso /dashboard.html.\nII — Submissão de dados preenchidos em um formulário de abertura de chamado.\nIII — Envio de um arquivo de imagem para atualização direta de um recurso no URI /logos/unidade.png.\n\nOs métodos HTTP tipicamente associados às transações I, II e III são, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'POST, PUT e GET, enviando sempre dados no cabeçalho de resposta TCP 80.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Desloca os três métodos e confunde requisição do cliente com cabeçalho de resposta do servidor.',
      },
      {
        letter: 'B',
        text: 'PUT, GET e POST, utilizando respectivamente as portas TCP 80, 443 e 21.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'Inverte a finalidade dos métodos e inclui TCP 21 (FTP), que não transporta mensagens HTTP.',
      },
      {
        letter: 'C',
        text: 'GET, GET e GET, pois o protocolo HTTP não suporta envio de dados do cliente.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'O HTTP suporta envio de dados do cliente ao servidor exatamente por meio de métodos como POST e PUT.',
      },
      {
        letter: 'D',
        text: 'POST, GET e PUT, pois formulários sempre iniciam com leitura via método GET.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'Inverte I (solicitar página HTML = GET) e II (submeter dados de formulário = POST).',
      },
      {
        letter: 'E',
        text: 'GET, POST e PUT, compatíveis com leitura, submissão e carga de recursos.',
      },
    ],
    correctLetter: 'E',
    justification:
      'No HTTP, a obtenção de página/recurso utiliza GET (I), o envio de dados de formulário para processamento utiliza POST (II) e a carga/atualização de imagem ou recurso em um URI definido utiliza PUT (III).',
  },
  {
    id: 'sim15_15',
    topicTag: 'Serviço de Nomes de Domínio (DNS) e Diagnóstico',
    sectionId: 'mod15-sec5',
    difficulty: 'Fácil',
    statement:
      'Um técnico precisa confirmar qual servidor DNS está configurado em uma estação de trabalho e verificar rapidamente se o domínio www.empresa.com.br resolve para o IP esperado.\n\nO utilitário nativo de linha de comando e o transporte/porta padrão do DNS para consultas rápidas são:',
    options: [
      {
        letter: 'A',
        text: 'show ip dhcp binding e porta UDP 67 no servidor local.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Esse comando exibe concessões DHCP no Cisco IOS e UDP 67 é a porta do servidor DHCPv4.',
      },
      {
        letter: 'B',
        text: 'copy running-config tftp e porta UDP 69 na estação Windows.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Trata-se de comando Cisco IOS de backup via TFTP, sem relação com diagnóstico de resolução DNS.',
      },
      {
        letter: 'C',
        text: 'nslookup e porta UDP 53 (com uso de TCP 53 em transferências de zona).',
      },
      {
        letter: 'D',
        text: 'nslookup e porta TCP 25, compartilhada com o servidor SMTP corporativo.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'O utilitário nslookup está correto, mas TCP 25 pertence ao SMTP; a porta padrão do DNS é 53.',
      },
      {
        letter: 'E',
        text: 'telnet e porta TCP 53 exclusivamente, proibindo pacotes UDP na LAN.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Telnet não resolve consultas DNS de forma diagnóstica como nslookup, e o DNS usa prioritariamente UDP 53 para consultas.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O comando nslookup permite exibir o servidor DNS padrão configurado no host e testar consultas de domínio. O DNS utiliza a porta 53 em UDP para consultas rápidas e em TCP para transferências de zona ou respostas superiores a 512 bytes.',
  },
];
