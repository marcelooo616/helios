import type { LessonSection } from '../../types/course';
import { questoes2_7 } from './questoes/q2_7';

export const secao2_7: LessonSection = {
  id: 'mod2-sec7',
  numero: '2.7',
  titulo: 'Configuração de IP de Gerenciamento no Switch (SVI)',
  tempoLeituraMin: 5,
  palavrasChave: [
    'svi',
    'interface vlan 1',
    'ip address',
    'no shutdown',
    'gerenciamento remoto',
    'checklist modulo 2',
  ],
  resumoCurto:
    'Configuração de SVI (interface vlan 1) para gerenciamento remoto do switch e checklist de revisão rápida do Módulo 2.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Um switch de Camada 2 funciona sem IP para encaminhar quadros na LAN, mas precisa de um endereço IP configurado em uma Interface Virtual de Switch (SVI) — por padrão a VLAN 1 — para ser gerenciado remotamente via SSH/Telnet.',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração de IP de gerenciamento na SVI (VLAN 1)',
      linguagem: 'Cisco CLI',
      codigo: `S1-Andar1(config)# interface vlan 1
S1-Andar1(config-if)# ip address 192.168.1.20 255.255.255.0
S1-Andar1(config-if)# no shutdown
S1-Andar1(config-if)# do write`,
    },
    {
      tipo: 'callout',
      variante: 'atencao',
      titulo: 'Ativação Obrigatória da Interface',
      texto: 'O comando no shutdown é obrigatório para ativar administrativamente a interface.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Checklist de Revisão Rápida (Módulo 2)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Prompts',
          texto: '> (Usuário) → enable → # (Privilegiado) → conf t → (config)# (Global).',
        },
        {
          rotulo: 'Segurança',
          texto:
            'SSH (criptografado) vs. Telnet (texto claro); service password-encryption oculta senhas em texto plano; banner motd exibe aviso legal.',
        },
        {
          rotulo: 'VTY',
          texto: '0 15 = 16 acessos remotos simultâneos.',
        },
        {
          rotulo: 'Endereçamento',
          texto:
            'IPv4 = 32 bits (decimal) | IPv6 = 128 bits (hexadecimal, ignora maiúscula/minúscula) | Gateway Padrão = IP do roteador para sair da rede local.',
        },
        {
          rotulo: 'SVI no Switch',
          texto: 'interface vlan 1 + ip address <ip> <mascara> + no shutdown.',
        },
      ],
    },
  ],
  practiceQuestions: questoes2_7,
};
