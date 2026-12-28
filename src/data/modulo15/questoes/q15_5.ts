import type { CesgranrioQuestion } from '../../../types/course';

export const questoes15_5: CesgranrioQuestion[] = [
  {
    id: 'q15_5_1',
    topicTag: 'Serviço de Nomes de Domínio (DNS) e Diagnóstico',
    sectionId: 'mod15-sec5',
    difficulty: 'Fácil',
    statement:
      'Um analista documenta registros cadastrados no servidor DNS autoritativo da empresa para hosts IPv4, IPv6, servidores de nomes e correio.\n\nO registro DNS que identifica especificamente o servidor responsável por receber os e-mails de um domínio é o tipo:',
    options: [
      {
        letter: 'A',
        text: 'A, que aponta o domínio diretamente para o endereço IPv4 do servidor de nomes.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O registro A mapeia nomes de domínio para endereços IPv4 de hosts, não identificando especificamente servidores de e-mail.',
      },
      {
        letter: 'B',
        text: 'AAAA, que traduz nomes amigáveis para endereços IPv6 de 128 bits.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O registro AAAA (Quad-A) mapeia nomes para endereços IPv6, sem designar o servidor de correio eletrônico.',
      },
      {
        letter: 'C',
        text: 'NS, que lista exclusivamente as caixas postais dos colaboradores internos.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation: 'NS (Name Server) indica o servidor de nomes autoritativo da zona DNS, não servidores de e-mail.',
      },
      {
        letter: 'D',
        text: 'CNAME, que substitui o protocolo SMTP na transmissão de anexos binários.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'CNAME cria um apelido (alias) para outro nome de domínio e não substitui o SMTP.',
      },
      {
        letter: 'E',
        text: 'MX, que designa o servidor de troca de correio eletrônico daquele domínio.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O registro MX (Mail Exchanger) identifica qual servidor (e sua preferência) é responsável por receber mensagens de e-mail destinadas a um determinado domínio.',
  },
  {
    id: 'q15_5_2',
    topicTag: 'Serviço de Nomes de Domínio (DNS) e Diagnóstico',
    sectionId: 'mod15-sec5',
    difficulty: 'Média',
    statement:
      'Durante a resolução do nome totalmente qualificado www.cisco.com. (com ponto final implícito), o sistema hierárquico do DNS percorre servidores distribuídos em níveis.\n\nA sequência correta de consulta hierárquica percorrida pelo DNS é:',
    options: [
      {
        letter: 'A',
        text: 'Servidor www, depois domínio cisco, depois TLD .com e por fim o domínio raiz.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'Inverte totalmente a hierarquia DNS; a busca lógica ocorre da direita (raiz) para a esquerda (host).',
      },
      {
        letter: 'B',
        text: 'Domínio raiz (.), depois TLD (.com) e em seguida o domínio cisco.com.',
      },
      {
        letter: 'C',
        text: 'TLD (.com), depois servidor local ARP e diretamente para o registro de e-mail MX.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation: 'ARP resolve IP para MAC na LAN e não faz parte da hierarquia DNS, além de omitir o nível raiz.',
      },
      {
        letter: 'D',
        text: 'Apenas o servidor raiz, que armazena todos os endereços IP de todos os sites.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'Servidores raiz não armazenam registros finais de todos os sites; eles apontam para os servidores TLD.',
      },
      {
        letter: 'E',
        text: 'Domínio cisco.com primeiro, ignorando sempre os domínios de nível superior.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'Sem cache prévio, o DNS não pula a hierarquia raiz e TLD para localizar o servidor autoritativo de cisco.com.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Na hierarquia DNS, a consulta lógica parte da direita para a esquerda: inicia nos servidores raiz (.), que apontam para o TLD (.com), o qual aponta para o servidor autoritativo do domínio de segundo nível (cisco.com).',
  },
  {
    id: 'q15_5_3',
    topicTag: 'Serviço de Nomes de Domínio (DNS) e Diagnóstico',
    sectionId: 'mod15-sec5',
    difficulty: 'Difícil',
    statement:
      'Um analista executa o utilitário nslookup em uma estação Windows e obtém a seguinte resposta ao consultar um site externo:\n\nServer: dns.empresa.local\nAddress: 10.10.1.10\nNon-authoritative answer:\nName: www.exemplo.com\nAddress: 203.0.113.25\n\nConsiderando o funcionamento do DNS e do comando nslookup, é correto concluir que:',
    options: [
      {
        letter: 'A',
        text: 'A consulta falhou porque o endereço IP retornado não pertence à rede 10.10.1.0.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation: 'A resolução obteve sucesso; um domínio externo normalmente resolve para um endereço IP público diferente da LAN.',
      },
      {
        letter: 'B',
        text: 'O registro retornado é obrigatoriamente do tipo AAAA por usar notação pontuada.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: '203.0.113.25 é um endereço IPv4 (registro A), e não IPv6 (registro AAAA).',
      },
      {
        letter: 'C',
        text: 'O DNS utilizou a porta UDP 67 para responder e gravou a rota no gateway local.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation: 'A porta UDP 67 pertence ao servidor DHCP; o DNS opera na porta 53 (UDP/TCP).',
      },
      {
        letter: 'D',
        text: 'O servidor 10.10.1.10 devolveu o registro A usando cache ou outra fonte externa.',
      },
      {
        letter: 'E',
        text: 'O comando nslookup alterou a zona autoritativa principal de www.exemplo.com.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation: 'O utilitário nslookup realiza apenas consultas de diagnóstico; ele não modifica zonas em servidores DNS.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O rótulo "Non-authoritative answer" indica que o servidor DNS padrão (10.10.1.10) não é o autoritativo primário da zona exemplo.com, tendo respondido com base em cache temporário ou após consultar outro servidor. O IP retornado é IPv4 (registro A).',
  },
];
