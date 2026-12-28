import type { CesgranrioQuestion } from '../../../types/course';

export const questoes17_4: CesgranrioQuestion[] = [
  {
    id: 'q17_4_1',
    topicTag: 'Verificação de Conectividade com Ping e Traceroute',
    sectionId: 'mod17-sec4',
    difficulty: 'Fácil',
    statement:
      'Ao testar a conectividade de Camada 3 entre um roteador Cisco e um servidor remoto usando o comando ping na CLI do Cisco IOS, o administrador observou a sequência de indicadores abaixo na tela:\n\n! . U\n\nO significado correto dos indicadores !, . e U retornados pelo Cisco IOS é, respectivamente:',
    options: [
      {
        letter: 'A',
        text: 'tempo esgotado, sucesso na resposta e erro de autenticação no roteador de borda.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte os significados de exclamação e ponto, além de atribuir significado incorreto ao indicador U.',
      },
      {
        letter: 'B',
        text: 'destino inacessível, resposta recebida com sucesso e pacote fragmentado no caminho.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'O ponto indica timeout, não sucesso, e a exclamação indica resposta bem-sucedida, não destino inacessível.',
      },
      {
        letter: 'C',
        text: 'sucesso na resposta, destino inacessível e tempo de espera esgotado no salto final.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Troca os significados de ponto (timeout) e U (ICMP tipo 3 — destino inacessível).',
      },
      {
        letter: 'D',
        text: 'resposta de eco recebida, tempo de espera esgotado e destino inacessível (ICMP tipo 3).',
      },
      {
        letter: 'E',
        text: 'interface administrativamente desligada, colisão detectada e tabela ARP preenchida.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Os caracteres do ping no Cisco IOS reportam resultados de mensagens ICMP Echo, não estados de camada física ou ARP.',
      },
    ],
    correctLetter: 'D',
    justification:
      'No Cisco IOS, a exclamação (!) indica recebimento bem-sucedido de ICMP Echo Reply, o ponto (.) indica timeout (tempo expirado sem resposta) e o U indica recebimento de ICMP tipo 3 (Destination Unreachable).',
  },
  {
    id: 'q17_4_2',
    topicTag: 'Verificação de Conectividade com Ping e Traceroute',
    sectionId: 'mod17-sec4',
    difficulty: 'Média',
    statement:
      'Um analista de suporte executou um teste básico de conectividade a partir de uma estação com Windows 10 e, em seguida, repetiu o teste padrão a partir da CLI de um roteador Cisco IOS.\n\nSobre o comportamento padrão do comando ping nesses dois ambientes, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O Windows envia 4 requisições ICMP Echo por padrão, enquanto o Cisco IOS envia 5.',
      },
      {
        letter: 'B',
        text: 'O Windows envia 5 requisições ICMP Echo por padrão, enquanto o Cisco IOS envia 4.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inverte as quantidades padrão: no Windows são 4 requisições e no Cisco IOS são 5 requisições.',
      },
      {
        letter: 'C',
        text: 'Ambos os sistemas enviam pacotes continuamente até o usuário pressionar Ctrl+C.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O envio contínuo é o padrão em sistemas Linux; no Windows exige o parâmetro -t e no IOS não é o padrão.',
      },
      {
        letter: 'D',
        text: 'O ping valida apenas a Camada 2 (enlace), sem utilizar cabeçalhos IP ou ICMP.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O ping utiliza mensagens ICMP encapsuladas em pacotes IP para testar a conectividade de Camada 3.',
      },
      {
        letter: 'E',
        text: 'O Cisco IOS só permite o uso do ping se o protocolo DNS estiver ativo na rede.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ping pode ser executado diretamente contra endereços IPv4 ou IPv6 sem qualquer dependência do DNS.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Por padrão, o comando ping no Windows envia 4 mensagens ICMP Echo Request consecutivas, enquanto no Cisco IOS envia 5 mensagens ICMP Echo Request para verificar a conectividade de Camada 3.',
  },
  {
    id: 'q17_4_3',
    topicTag: 'Verificação de Conectividade com Ping e Traceroute',
    sectionId: 'mod17-sec4',
    difficulty: 'Difícil',
    statement:
      'Ao diagnosticar uma falha intermitente de acesso a um servidor da matriz, o técnico executou o rastreamento de rota a partir de um host Windows e posteriormente a partir do roteador Cisco de borda.\n\nConsiderando a sintaxe e o funcionamento do rastreamento de rota nos dois ambientes, é correto afirmar que:',
    options: [
      {
        letter: 'A',
        text: 'o comando tracert funciona apenas no Cisco IOS e utiliza portas TCP baixas para mapear saltos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O comando tracert é do Windows (e usa ICMP Echo), enquanto no Cisco IOS o comando é traceroute (usando UDP).',
      },
      {
        letter: 'B',
        text: 'tanto no Windows quanto no Cisco IOS, o comando traça apenas switches de Camada 2 do caminho.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O rastreamento de rota identifica saltos de Camada 3 (roteadores) que decrementam o campo TTL, não switches transparentes.',
      },
      {
        letter: 'C',
        text: 'o Windows usa tracert com ICMP Echo e TTL crescente, enquanto o Cisco IOS usa traceroute com UDP.',
      },
      {
        letter: 'D',
        text: 'um asterisco na saída do rastreamento confirma que o enlace físico local está desconectado.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'O asterisco indica que o salto não respondeu dentro do timeout (pode haver firewall bloqueando ICMP), não necessariamente cabo desconectado.',
      },
      {
        letter: 'E',
        text: 'o ping estendido no Cisco IOS impede a escolha manual da interface de origem dos pacotes.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Justamente uma das principais utilidades do ping estendido no Cisco IOS é definir a interface ou o IP de origem do teste.',
      },
    ],
    correctLetter: 'C',
    justification:
      'No Windows, o utilitário tracert incrementa o TTL enviando ICMP Echo Request; no Cisco IOS, o comando traceroute envia datagramas UDP para portas altas com TTL crescente, aguardando respostas ICMP Time Exceeded de cada roteador intermediário.',
  },
];
