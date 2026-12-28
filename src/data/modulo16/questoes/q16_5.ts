import type { CesgranrioQuestion } from '../../../types/course';

export const questoes16_5: CesgranrioQuestion[] = [
  {
    id: 'q16_5_1',
    topicTag: 'Hardening de Dispositivos Cisco IOS e Configuração de SSH',
    sectionId: 'mod16-sec5',
    difficulty: 'Fácil',
    statement:
      'Um administrador de redes está endurecendo o acesso remoto de um roteador Cisco IOS e precisa garantir que as linhas VTY aceitem exclusivamente sessões criptografadas via SSH, bloqueando completamente conexões Telnet em texto claro.\n\nNo modo de configuração de linha (line vty 0 4), o comando adequado para impor essa restrição é:',
    options: [
      {
        letter: 'A',
        text: 'transport input all',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Habilita todos os protocolos suportados, mantendo o Telnet aberto em texto claro nas linhas VTY.',
      },
      {
        letter: 'B',
        text: 'transport input telnet',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Permite apenas Telnet e bloqueia o SSH, produzindo o efeito oposto ao solicitado.',
      },
      {
        letter: 'C',
        text: 'service password-encryption',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Comando de configuração global que apenas ofusca senhas no running-config, sem restringir protocolos VTY.',
      },
      {
        letter: 'D',
        text: 'transport input ssh',
      },
      {
        letter: 'E',
        text: 'exec-timeout 5 0',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Define apenas o tempo limite de inatividade da sessão, não o protocolo de transporte permitido na linha VTY.',
      },
    ],
    correctLetter: 'D',
    justification:
      'O comando transport input ssh aplicado dentro de line vty restringe o acesso remoto exclusivamente ao protocolo SSH (porta TCP 22), recusando conexões Telnet (porta TCP 23).',
  },
  {
    id: 'q16_5_2',
    topicTag: 'Hardening de Dispositivos Cisco IOS e Configuração de SSH',
    sectionId: 'mod16-sec5',
    difficulty: 'Média',
    statement:
      'Para mitigar ataques de força bruta contra o acesso administrativo de um roteador Cisco IOS de borda, o analista inseriu o seguinte comando em modo de configuração global:\n\nlogin block-for 120 attempts 3 within 60\n\nO comportamento exato imposto por essa regra ao dispositivo é:',
    options: [
      {
        letter: 'A',
        text: 'Bloquear logins por 60 segundos caso ocorram 3 tentativas falhas em 120 segundos.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Inverte os parâmetros de duração do bloqueio (120 s) e da janela de observação das tentativas (60 s).',
      },
      {
        letter: 'B',
        text: 'Encerrar sessões administrativas ociosas após 120 minutos e 60 segundos.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O encerramento por ociosidade é configurado com exec-timeout nas linhas, não com login block-for.',
      },
      {
        letter: 'C',
        text: 'Bloquear logins por 120 segundos caso ocorram 3 tentativas falhas em 60 segundos.',
      },
      {
        letter: 'D',
        text: 'Bloquear logins por 120 minutos caso ocorram 60 tentativas falhas em 3 segundos.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'Troca segundos por minutos e inverte o número de tentativas (3) com o intervalo em segundos (60).',
      },
      {
        letter: 'E',
        text: 'Exigir senhas com no mínimo 120 caracteres e troca obrigatória a cada 60 dias.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'O comprimento mínimo de senha é definido por security passwords min-length, não por login block-for.',
      },
    ],
    correctLetter: 'C',
    justification:
      'Na sintaxe login block-for <segundos> attempts <tentativas> within <segundos>, o roteador bloqueia novas tentativas de login por 120 segundos se houver 3 falhas consecutivas dentro de uma janela de 60 segundos.',
  },
  {
    id: 'q16_5_3',
    topicTag: 'Hardening de Dispositivos Cisco IOS e Configuração de SSH',
    sectionId: 'mod16-sec5',
    difficulty: 'Difícil',
    statement:
      'Durante a implantação inicial de um roteador Cisco IOS recém-saído de fábrica (hostname padrão Router), o analista digitou o comando crypto key generate rsa em modo de configuração global e recebeu uma mensagem de erro impedindo a geração das chaves para o SSH.\n\nConsiderando os pré-requisitos obrigatórios do Cisco IOS para habilitar SSH versão 2 com base local de usuários, assinale a alternativa correta.',
    options: [
      {
        letter: 'A',
        text: 'É necessário primeiro ativar transport input telnet na linha VTY para liberar a geração RSA.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Telnet não é pré-requisito para gerar chaves RSA nem para ativar SSH; ao contrário, deve ser desabilitado.',
      },
      {
        letter: 'B',
        text: 'O comando service password-encryption gera automaticamente as chaves RSA dispensando o domínio.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'service password-encryption apenas ofusca senhas em texto claro na configuração e não cria pares de chaves RSA.',
      },
      {
        letter: 'C',
        text: 'O comando login na linha VTY consulta automaticamente o banco criado por username secret.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'Para consultar a base local criada com username, é obrigatório usar login local na linha VTY, e não apenas login.',
      },
      {
        letter: 'D',
        text: 'Basta configurar enable secret no modo global para que o IOS gere chaves RSA automaticamente.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'enable secret protege o modo privilegiado, mas não satisfaz os pré-requisitos de hostname exclusivo e ip domain-name.',
      },
      {
        letter: 'E',
        text: 'É obrigatório configurar um hostname diferente do padrão e um ip domain-name antes das chaves RSA.',
      },
    ],
    correctLetter: 'E',
    justification:
      'No Cisco IOS, a geração de chaves RSA via crypto key generate rsa exige previamente um hostname exclusivo (diferente do padrão de fábrica) e um nome de domínio configurado com ip domain-name, pois ambos compõem o identificador da chave.',
  },
];
