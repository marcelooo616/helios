import type { CesgranrioQuestion } from '../../../types/course';

export const questoes2_6: CesgranrioQuestion[] = [
  {
    id: 'm2-s6-q1',
    topicTag: 'Critérios de Escolha do Meio Físico',
    sectionId: 'mod2-sec6',
    difficulty: 'Fácil',
    statement:
      'Ao projetar o cabeamento e as conexões de rede de um novo prédio, a escolha do meio físico adequado (par trançado, fibra óptica, coaxial ou wireless) deve considerar quatro critérios técnicos principais, **EXCETO**:',
    options: [
      {
        letter: 'A',
        text: 'Distância máxima pela qual o meio consegue transportar o sinal com êxito.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A distância máxima do sinal é um dos quatro critérios técnicos principais; o enunciado pede a exceção.',
      },
      {
        letter: 'B',
        text: 'Versão do emulador de terminal instalado nos computadores dos administradores.',
      },
      {
        letter: 'C',
        text: 'Ambiente físico no qual o meio será instalado.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O ambiente de instalação integra os quatro critérios técnicos de escolha do meio físico.',
      },
      {
        letter: 'D',
        text: 'Quantidade e velocidade de dados a serem transmitidos.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Velocidade e volume de dados compõem os critérios técnicos avaliados na escolha do meio.',
      },
      {
        letter: 'E',
        text: 'Custo do meio físico e de sua instalação.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O custo faz parte dos quatro critérios técnicos citados para seleção do meio físico.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Os quatro critérios técnicos para escolher o meio físico são distância máxima do sinal, ambiente de instalação, velocidade/volume de dados e custo; a versão do emulador de terminal não influencia essa escolha.',
  },
  {
    id: 'm2-s6-q2',
    topicTag: 'Endereçamento IPv4 vs IPv6',
    sectionId: 'mod2-sec6',
    difficulty: 'Média',
    statement:
      'Sobre o endereçamento IPv6, adotado para substituir gradualmente o IPv4 nas redes modernas, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'Possui 32 bits escritos em notação decimal pontuada.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: '32 bits em notação decimal pontuada descrevem o IPv4, não o IPv6.',
      },
      {
        letter: 'B',
        text: 'Possui 128 bits escritos em notação binária separados por pontos.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Acerta o tamanho (128 bits), mas erra a notação: o IPv6 usa grupos hexadecimais separados por dois pontos (:).',
      },
      {
        letter: 'C',
        text: 'Diferencia obrigatoriamente letras maiúsculas de minúsculas em seus grupos hexadecimais.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O endereçamento IPv6 não é case-sensitive, isto é, não diferencia maiúsculas de minúsculas.',
      },
      {
        letter: 'D',
        text: 'Utiliza apenas dígitos de 0 a 9, sem letras em sua composição.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Por usar notação hexadecimal, os grupos do IPv6 empregam dígitos de 0 a 9 e letras de A a F.',
      },
      {
        letter: 'E',
        text: 'Possui 128 bits escritos em grupos de 4 dígitos hexadecimais separados por dois pontos (:), sem diferenciação entre maiúsculas e minúsculas.',
      },
    ],
    correctLetter: 'E',
    justification:
      'O IPv6 possui 128 bits representados em notação hexadecimal (grupos de 4 dígitos separados por :) e não diferencia maiúsculas de minúsculas.',
  },
  {
    id: 'm2-s6-q3',
    topicTag: 'Máscara de Sub-rede e Gateway Padrão',
    sectionId: 'mod2-sec6',
    difficulty: 'Fácil',
    statement:
      'Na configuração TCP/IPv4 de uma estação de trabalho, a máscara de sub-rede tem como função principal:',
    options: [
      {
        letter: 'A',
        text: 'Definir o endereço físico (MAC) da placa de rede do computador.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation: 'O endereço MAC é gravado no hardware da NIC, não definido pela máscara.',
      },
      {
        letter: 'B',
        text: 'Substituir o endereço do roteador no encaminhamento para a Internet.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O endereço do roteador para sair da rede local é o Gateway Padrão (Default Gateway), não a máscara.',
      },
      {
        letter: 'C',
        text: 'Diferenciar qual parte do endereço IPv4 de 32 bits identifica a rede e qual parte identifica o host.',
      },
      {
        letter: 'D',
        text: 'Criptografar os pacotes enviados pelo usuário para servidores web.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A máscara de sub-rede realiza delimitação de rede/host, não criptografia de pacotes.',
      },
      {
        letter: 'E',
        text: 'Estabelecer automaticamente o número máximo de sessões SSH no switch.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O limite de sessões remotas é configurado nas linhas VTY do switch, sem vínculo com a máscara do host.',
      },
    ],
    correctLetter: 'C',
    justification:
      'A máscara de sub-rede define qual porção do endereço IPv4 identifica a rede e qual porção identifica o host.',
  },
];
