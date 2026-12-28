import type { LessonSection } from '../../types/course';
import { questoes16_5 } from './questoes/q16_5';

export const secao16_5: LessonSection = {
  id: 'mod16-sec5',
  numero: '16.5',
  titulo: 'Hardening de Dispositivos Cisco IOS e Configuração de SSH',
  tempoLeituraMin: 9,
  palavrasChave: [
    'hardening',
    'cisco ios',
    'enable secret',
    'service password-encryption',
    'login block-for',
    'exec-timeout',
    'ssh',
    'crypto key generate rsa',
    'transport input ssh',
  ],
  resumoCurto:
    'Endurecimento (hardening) de roteadores e switches Cisco IOS: proteção de senhas, prevenção contra força bruta, desativação de serviços não utilizados e configuração completa de acesso remoto seguro via SSH.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Quando um roteador ou switch sai da caixa ou recebe uma nova instalação de sistema operacional, suas configurações padrão priorizam a facilidade de acesso inicial, e não a segurança. O processo de hardening (endurecimento) consiste em eliminar credenciais padrão, restringir o acesso administrativo, criptografar comunicações de gerência e desativar serviços e interfaces desnecessários.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Controles de Senha, Bloqueio de Força Bruta e Timeout no Cisco IOS',
    },
    {
      tipo: 'codigo',
      titulo: 'Hardening básico de acesso e senhas em roteador Cisco IOS',
      linguagem: 'cisco-ios',
      codigo: `R1(config)# hostname R1-BORDA
R1-BORDA(config)# security passwords min-length 10
R1-BORDA(config)# enable secret C1sc0!Seg#2026
R1-BORDA(config)# service password-encryption

! Bloqueia logins por 120s após 3 falhas dentro de 60s
R1-BORDA(config)# login block-for 120 attempts 3 within 60

! Aviso legal contra acesso não autorizado
R1-BORDA(config)# banner motd # Acesso restrito a administradores autorizados. #

! Encerra sessões ociosas na console após 5 minutos e 0 segundos
R1-BORDA(config)# line console 0
R1-BORDA(config-line)# exec-timeout 5 0
R1-BORDA(config-line)# login local
R1-BORDA(config-line)# exit`,
      observacao:
        'O comando service password-encryption aplica ofuscação tipo 7 (fraca) às senhas em texto claro exibidas no running-config, evitando leitura casual, mas não substitui o hash forte gerado por enable secret.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Configuração de SSH em Substituição ao Telnet',
    },
    {
      tipo: 'paragrafo',
      texto:
        'O protocolo Telnet (TCP porta 23) transmite credenciais e comandos em texto claro pela rede, ficando completamente vulnerável a sniffers como o Wireshark. Em ambientes de produção, o acesso remoto administrativo às linhas VTY deve utilizar exclusivamente SSH (Secure Shell, TCP porta 22), que criptografa toda a sessão.',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração completa de SSH versão 2 no Cisco IOS',
      linguagem: 'cisco-ios',
      codigo: `! 1. Definir hostname diferente do padrão e nome de domínio IP
R1-BORDA(config)# ip domain-name petrobras.local

! 2. Gerar par de chaves criptográficas RSA (mínimo recomendado: 1024 ou 2048 bits)
R1-BORDA(config)# crypto key generate rsa general-keys modulus 2048

! 3. Criar conta local com hash forte (secret em vez de password)
R1-BORDA(config)# username admin-net secret S3nh@F0rt3!99

! 4. Forçar o uso da versão 2 do SSH
R1-BORDA(config)# ip ssh version 2

! 5. Restringir as linhas VTY exclusivamente para SSH e autenticação local
R1-BORDA(config)# line vty 0 4
R1-BORDA(config-line)# transport input ssh
R1-BORDA(config-line)# login local
R1-BORDA(config-line)# exec-timeout 5 0
R1-BORDA(config-line)# exit

! 6. Comandos de verificação em modo privilegiado
R1-BORDA# show ip ssh
R1-BORDA# show ssh`,
      observacao:
        'Sem a configuração prévia de hostname exclusivo e ip domain-name, o Cisco IOS recusa a geração das chaves RSA necessárias para ativar o servidor SSH.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Desativação de Serviços e Interfaces Não Utilizados',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Cada serviço ativo ou porta física aberta sem uso amplia a superfície de ataque do dispositivo. Boas práticas de hardening exigem desligar interfaces ociosas e desabilitar serviços desnecessários — como servidor HTTP não seguro, DHCP local não utilizado ou protocolos de descoberta em interfaces voltadas a redes externas.',
    },
    {
      tipo: 'codigo',
      titulo: 'Redução da superfície de ataque no Cisco IOS',
      linguagem: 'cisco-ios',
      codigo: `! Desativar servidor web HTTP em texto claro e serviço DHCP se não utilizados
R1-BORDA(config)# no ip http server
R1-BORDA(config)# no service dhcp

! Desativar CDP globalmente ou em interfaces externas
R1-BORDA(config)# interface gigabitethernet 0/0/1
R1-BORDA(config-if)# no cdp enable
R1-BORDA(config-if)# exit

! Desligar administrativamente portas não utilizadas
R1-BORDA(config)# interface range gigabitethernet 0/0/2 - 3
R1-BORDA(config-if-range)# shutdown
R1-BORDA(config-if-range)# exit`,
    },
    {
      tipo: 'tabela',
      legenda: 'Resumo dos principais comandos Cisco IOS de hardening',
      cabecalhos: ['Comando IOS', 'Modo', 'Finalidade de Segurança'],
      linhas: [
        [
          'enable secret <senha>',
          'Configuração Global',
          'Protege o modo EXEC privilegiado usando hash criptográfico forte',
        ],
        [
          'service password-encryption',
          'Configuração Global',
          'Ofusca senhas em texto claro na configuração ativa (tipo 7)',
        ],
        [
          'security passwords min-length <n>',
          'Configuração Global',
          'Impõe comprimento mínimo obrigatório para novas senhas',
        ],
        [
          'login block-for <s> attempts <n> within <s>',
          'Configuração Global',
          'Bloqueia temporariamente logins após excesso de falhas (anti-força bruta)',
        ],
        [
          'exec-timeout <min> <seg>',
          'Linha (console/vty)',
          'Desconecta automaticamente sessões administrativas ociosas',
        ],
        [
          'transport input ssh',
          'Linha VTY',
          'Permite acesso remoto apenas via SSH (porta 22), bloqueando Telnet (porta 23)',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em switches e roteadores recém-configurados, nunca execute transport input all nas linhas VTY nem deixe transport input sem restrição em equipamentos cujo padrão habilita Telnet. Ao aplicar transport input ssh acompanhado de login local, qualquer tentativa de conexão via Telnet é imediatamente recusada pelo dispositivo.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A ordem de pré-requisitos do SSH no Cisco IOS é tema clássico de prova: (1) hostname diferente do padrão e ip domain-name; (2) crypto key generate rsa; (3) username ... secret; (4) transport input ssh e login local na line vty. Fique atento também à diferença entre login (usa apenas a senha fixa da linha) e login local (consulta a base local de usuários configurada com username).',
    },
  ],
  practiceQuestions: questoes16_5,
};
