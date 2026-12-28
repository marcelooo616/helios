import type { CesgranrioQuestion } from '../../../types/course';

export const questoes2_7: CesgranrioQuestion[] = [
  {
    id: 'm2-s7-q1',
    topicTag: 'SVI no Switch (Interface VLAN 1)',
    sectionId: 'mod2-sec7',
    difficulty: 'Fácil',
    statement:
      'Um switch de Camada 2 encaminha quadros dentro de uma LAN mesmo sem possuir endereço IP configurado.\n\nContudo, para que o administrador consiga gerenciá-lo remotamente pela rede (via SSH/Telnet), é necessário configurar um endereço IP em uma:',
    options: [
      {
        letter: 'A',
        text: 'Interface Virtual de Switch (SVI), como a interface vlan 1.',
      },
      {
        letter: 'B',
        text: 'Porta física de console (line console 0).',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A porta console é destinada ao acesso físico local via cabo serial, não recebendo endereço IP para acesso via rede.',
      },
      {
        letter: 'C',
        text: 'Mensagem de aviso (banner motd).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'banner motd exibe texto legal antes do login e não possui configuração de endereçamento IP.',
      },
      {
        letter: 'D',
        text: 'Linha virtual vty 0 15, usando o comando ip address.',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'As linhas VTY controlam as sessões remotas e senhas de acesso, mas o endereço IP do switch é aplicado na SVI (interface vlan 1).',
      },
      {
        letter: 'E',
        text: 'Placa de rede de qualquer computador conectado à porta Fa0/1.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'O endereço IP de um host conectado não confere ao switch endereço próprio para gerenciamento remoto.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Para ser gerenciado remotamente via SSH/Telnet, o switch de Camada 2 precisa de um endereço IP configurado em uma Interface Virtual de Switch (SVI), por padrão a interface vlan 1.',
  },
  {
    id: 'm2-s7-q2',
    topicTag: 'Ativação da SVI (no shutdown)',
    sectionId: 'mod2-sec7',
    difficulty: 'Média',
    statement:
      'Observe o bloco de comandos abaixo para configuração de gerenciamento remoto em um switch Cisco:\n\n- S1(config)# interface vlan 1\n- S1(config-if)# ip address 192.168.1.20 255.255.255.0\n- S1(config-if)# [COMANDO AUSENTE]\n\nQual comando deve preencher [COMANDO AUSENTE] para ativar administrativamente a interface virtual?',
    options: [
      {
        letter: 'A',
        text: 'login',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'login habilita a exigência de senha nas linhas console/VTY (config-line), não ativa interfaces (config-if).',
      },
      {
        letter: 'B',
        text: 'enable',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'enable promove o modo EXEC Usuário (>) para EXEC Privilegiado (#), não atua em submodo de interface.',
      },
      {
        letter: 'C',
        text: 'service password-encryption',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'service password-encryption é comando de Configuração Global para ocultar senhas em texto plano.',
      },
      {
        letter: 'D',
        text: 'no shutdown',
      },
      {
        letter: 'E',
        text: 'hostname S1',
        distractorTechnique: 'Erro de etapa intermediária',
        errorExplanation:
          'hostname define o nome do equipamento na Configuração Global, sem efeito sobre o estado administrativo da SVI.',
      },
    ],
    correctLetter: 'D',
    justification:
      'Após configurar o endereço IP e a máscara na interface vlan 1, o comando no shutdown é obrigatório para ativar administrativamente a interface.',
  },
  {
    id: 'm2-s7-q3',
    topicTag: 'Objetivo do IP de Gerenciamento no Switch',
    sectionId: 'mod2-sec7',
    difficulty: 'Fácil',
    statement:
      'Um técnico configurou corretamente o IP 192.168.1.20 com máscara 255.255.255.0 na interface vlan 1 de um switch, ativou a interface com no shutdown e salvou com do write.\n\nO objetivo principal dessa configuração é:',
    options: [
      {
        letter: 'A',
        text: 'Transformar o switch de Camada 2 em um provedor de Internet (ISP).',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Configurar SVI não altera o switch de Camada 2 em roteador de provedor nem em ISP.',
      },
      {
        letter: 'B',
        text: 'Permitir que o switch seja acessado e gerenciado remotamente pela rede.',
      },
      {
        letter: 'C',
        text: 'Bloquear fisicamente todas as portas Ethernet do equipamento.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'no shutdown ativa a SVI para comunicação; não bloqueia portas Ethernet físicas.',
      },
      {
        letter: 'D',
        text: 'Criptografar automaticamente o tráfego de todos os computadores da LAN.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'A SVI fornece apenas conectividade IP de gerência ao switch; criptografia de sessão depende de SSH.',
      },
      {
        letter: 'E',
        text: 'Dispensar o uso de roteador como gateway padrão para os hosts da rede.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Os hosts continuam precisando do endereço IP do roteador (Gateway Padrão) para alcançar redes remotas.',
      },
    ],
    correctLetter: 'B',
    justification:
      'O endereço IP na SVI (interface vlan 1), ativado com no shutdown, permite que o switch seja acessado e gerenciado remotamente via rede (SSH/Telnet).',
  },
];
