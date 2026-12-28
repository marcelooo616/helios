import type { CesgranrioQuestion } from '../../../types/course';

export const questoes10_1: CesgranrioQuestion[] = [
  {
    id: 'q10_1_1',
    topicTag: 'Configurações Iniciais e Proteção de Acesso do Roteador',
    sectionId: 'mod10-sec1',
    difficulty: 'Fácil',
    statement:
      'Após concluir a configuração inicial de um roteador Cisco R1 no modo de configuração global, o analista precisa garantir que as definições sobrevivam a uma eventual queda de energia.\n\nPara gravar a configuração ativa na memória não volátil, o comando correto a ser executado no modo EXEC privilegiado é:',
    options: [
      {
        letter: 'A',
        text: 'copy startup-config running-config para gravar os dados na RAM.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Inverte a origem e o destino, sobrescrevendo a configuração ativa na RAM com a configuração antiga da NVRAM.',
      },
      {
        letter: 'B',
        text: 'copy running-config startup-config para gravar os dados na NVRAM.',
      },
      {
        letter: 'C',
        text: 'copy flash startup-config para persistir os parâmetros na memória ROM.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A memória flash armazena a imagem do IOS e a ROM contém rotinas de inicialização, não o running-config.',
      },
      {
        letter: 'D',
        text: 'save running-config flash para manter a configuração após o reload.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'O comando save não existe nessa sintaxe no Cisco IOS e o destino padrão da configuração é a NVRAM.',
      },
      {
        letter: 'E',
        text: 'service password-encryption para salvar as senhas na memória NVRAM.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Esse comando apenas ofusca senhas em texto claro na configuração, sem copiar o running-config para a NVRAM.',
      },
    ],
    correctLetter: 'B',
    justification:
      'No Cisco IOS, running-config reside na RAM (volátil) e startup-config na NVRAM (não volátil). O comando copy running-config startup-config torna as alterações persistentes após reinicializações.',
  },
  {
    id: 'q10_1_2',
    topicTag: 'Configurações Iniciais e Proteção de Acesso do Roteador',
    sectionId: 'mod10-sec1',
    difficulty: 'Média',
    statement:
      'Em uma auditoria de hardening de um roteador de borda, constatou-se o uso simultâneo de enable password, enable secret e service password-encryption.\n\nSobre o comportamento desses comandos no Cisco IOS, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'O comando enable password tem precedência sobre enable secret durante o login.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A precedência real é inversa: quando ambos estão configurados, enable secret sempre prevalece sobre enable password.',
      },
      {
        letter: 'B',
        text: 'O service password-encryption substitui o hash de enable secret por código Tipo 7.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'service password-encryption afeta apenas senhas em texto claro (console, VTY e enable password), sem alterar enable secret.',
      },
      {
        letter: 'C',
        text: 'O comando enable password armazena a credencial com hash SHA-256 por padrão.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'enable password salva em texto claro (Tipo 0) ou ofuscado (Tipo 7), enquanto hashes fortes pertencem ao enable secret.',
      },
      {
        letter: 'D',
        text: 'O comando enable secret usa hash forte e prevalece sobre o enable password.',
      },
      {
        letter: 'E',
        text: 'O service password-encryption impede a quebra da senha por ferramentas de decodificação.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A ofuscação Tipo 7 é trivialmente reversível e protege apenas contra leitura visual casual no terminal.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O comando enable secret armazena a senha como hash criptográfico unidirecional e sempre sobrepõe enable password. Já service password-encryption aplica apenas ofuscação reversível Tipo 7 às senhas em texto simples.',
  },
  {
    id: 'q10_1_3',
    topicTag: 'Configurações Iniciais e Proteção de Acesso do Roteador',
    sectionId: 'mod10-sec1',
    difficulty: 'Média',
    statement:
      'Um analista precisa liberar e proteger o acesso remoto ao roteador R1 aplicando boas práticas de segurança nas linhas virtuais e na notificação legal.\n\nAnalise as diretivas abaixo:\n\nI — line vty 0 4 permite até cinco sessões virtuais simultâneas no equipamento.\nII — transport input ssh restringe o acesso remoto ao protocolo criptografado SSH.\nIII — banner motd exige um delimitador que não se repita no interior da mensagem.\n\nEstá correto o que se afirma em:',
    options: [
      {
        letter: 'A',
        text: 'I, II e III, pois todas atendem às regras sintáticas do Cisco IOS.',
      },
      {
        letter: 'B',
        text: 'I e II apenas, pois o delimitador do banner motd pode aparecer no texto.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Se o caractere delimitador aparecer no meio do texto, o Cisco IOS encerra prematuramente a mensagem do banner.',
      },
      {
        letter: 'C',
        text: 'II e III apenas, pois line vty 0 4 oferece somente quatro sessões simultâneas.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A contagem é inclusiva de 0 a 4 (0, 1, 2, 3 e 4), totalizando cinco sessões virtuais e não quatro.',
      },
      {
        letter: 'D',
        text: 'I e III apenas, pois transport input ssh ativa apenas sessões via console.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comando transport input aplica-se às linhas VTY de acesso remoto, não à porta física line console 0.',
      },
      {
        letter: 'E',
        text: 'II apenas, pois line vty 0 4 dispensa o comando login após definir a senha.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Sem o comando login (ou login local), a senha configurada na linha VTY não é exigida para autenticar o acesso.',
      },
    ],
    correctLetter: 'A',
    justification:
      'As três afirmações estão corretas: line vty 0 4 totaliza 5 sessões (0 a 4), transport input ssh restringe as linhas VTY ao SSH e o delimitador inicial/final de banner motd não pode ser reutilizado dentro do texto.',
  },
];
