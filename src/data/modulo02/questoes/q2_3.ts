import type { CesgranrioQuestion } from '../../../types/course';

export const questoes2_3: CesgranrioQuestion[] = [
  {
    id: 'm2-s3-q1',
    topicTag: 'Estrutura de Comandos e Argumentos',
    sectionId: 'mod2-sec3',
    difficulty: 'Fácil',
    statement:
      'No Cisco IOS, os comandos seguem uma sintaxe padronizada composta por prompt, comando, palavras-chave e argumentos. No comando S1# traceroute 192.168.254.254, o elemento 192.168.254.254 é classificado como:',
    options: [
      {
        letter: 'A',
        text: 'Prompt de privilégio.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O prompt de privilégio neste exemplo é S1#, não o endereço IP final.',
      },
      {
        letter: 'B',
        text: 'Palavra-chave fixa do sistema operacional.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Palavras-chave são parâmetros fixos do IOS (como ip e protocols), enquanto o IP de destino varia conforme a necessidade.',
      },
      {
        letter: 'C',
        text: 'Submodo de configuração global.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'traceroute 192.168.254.254 é um comando de diagnóstico executado em modo EXEC, não um submodo de configuração.',
      },
      {
        letter: 'D',
        text: 'Delimitador de banner.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Delimitador de banner é um caractere único (como #) usado no comando banner motd, sem relação com traceroute.',
      },
      {
        letter: 'E',
        text: 'Argumento variável definido pelo usuário.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Na sintaxe do Cisco IOS, valores variáveis informados pelo administrador (como o endereço IP em traceroute 192.168.254.254) são argumentos.',
  },
  {
    id: 'm2-s3-q2',
    topicTag: 'Abreviação de Comandos no IOS',
    sectionId: 'mod2-sec3',
    difficulty: 'Média',
    statement:
      'Um analista digitou S1# conf t em vez de S1# configure terminal e o switch aceitou o comando normalmente, mudando o prompt para S1(config)#.\n\nIsso é possível no Cisco IOS porque:',
    options: [
      {
        letter: 'A',
        text: 'O sistema ignora qualquer erro de digitação no modo EXEC Privilegiado.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O IOS rejeita comandos inválidos ou ambíguos; ele não ignora erros de digitação.',
      },
      {
        letter: 'B',
        text: 'Apenas comandos de dois caracteres são aceitos na CLI da Cisco.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Os comandos completos e abreviações de diferentes tamanhos são aceitos, desde que sejam únicos.',
      },
      {
        letter: 'C',
        text: 'O IOS permite abreviar comandos e palavras-chave desde que os caracteres digitados identifiquem o comando de forma única.',
      },
      {
        letter: 'D',
        text: 'O comando conf t é o único atalho pré-programado existente no sistema operacional.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O mecanismo de abreviação única vale para os comandos e palavras-chave do IOS em geral, não apenas para conf t.',
      },
      {
        letter: 'E',
        text: 'O switch converte automaticamente comandos de Linux para sintaxe Cisco.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'conf t é abreviação nativa de configure terminal no Cisco IOS, sem conversão de comandos Linux.',
      },
    ],
    correctLetter: 'C',
    justification:
      'O Cisco IOS aceita abreviações de comandos e palavras-chave sempre que os caracteres digitados forem suficientes para identificá-los de forma inequívoca.',
  },
  {
    id: 'm2-s3-q3',
    topicTag: 'Estrutura de Comandos e Palavras-chave',
    sectionId: 'mod2-sec3',
    difficulty: 'Fácil',
    statement:
      'Observe o comando S1# show ip protocols.\n\nConsiderando a estrutura de comandos do Cisco IOS, os termos ip e protocols representam:',
    options: [
      {
        letter: 'A',
        text: 'Palavras-chave definidas pelo sistema operacional.',
      },
      {
        letter: 'B',
        text: 'Argumentos livres inventados pelo administrador.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Argumentos são valores variáveis definidos pelo administrador; ip e protocols são parâmetros fixos do IOS.',
      },
      {
        letter: 'C',
        text: 'Nomes de interfaces físicas do switch.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Interfaces físicas usam identificadores como Fa0/1 ou Gi0/0, não os termos ip e protocols.',
      },
      {
        letter: 'D',
        text: 'Senhas criptografadas de acesso remoto.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'show ip protocols é comando de consulta de roteamento/protocolos e não contém credenciais.',
      },
      {
        letter: 'E',
        text: 'Endereços lógicos de destino para teste de conectividade.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Endereços IP de destino em ping ou traceroute são argumentos, ao passo que ip e protocols são palavras-chave.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Em show ip protocols, ip e protocols são parâmetros fixos definidos pelo Cisco IOS, classificados como palavras-chave.',
  },
];
