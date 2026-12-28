import type { LessonSection } from '../../types/course';
import { questoes2_4 } from './questoes/q2_4';

export const secao2_4: LessonSection = {
  id: 'mod2-sec4',
  numero: '2.4',
  titulo: 'Configuração Básica e Hardening Inicial',
  tempoLeituraMin: 7,
  palavrasChave: [
    'hostname',
    'line console 0',
    'enable secret',
    'line vty 0 15',
    'service password-encryption',
    'banner motd',
    'hardening',
  ],
  resumoCurto:
    'Nomenclatura (hostname), proteção de Console/Privilegiado/VTY, service password-encryption e Banner MOTD.',
  blocos: [
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: '1. Nome do Dispositivo (Hostname)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Por padrão, equipamentos Cisco vêm nomeados como Router ou Switch. Regras de nomenclatura: começar com letra, não conter espaços, terminar com letra ou dígito, usar apenas letras, números e traços, e ter menos de 64 caracteres.',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração de Hostname',
      linguagem: 'Cisco CLI',
      codigo: `Switch# configure terminal
Switch(config)# hostname S1-Andar1
S1-Andar1(config)#`,
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: '2. Proteção de Acessos (Console, Privilegiado e VTY)',
    },
    {
      tipo: 'codigo',
      titulo: 'Console (acesso físico)',
      linguagem: 'Cisco CLI',
      codigo: `S1-Andar1(config)# line console 0
S1-Andar1(config-line)# password cisco
S1-Andar1(config-line)# login`,
    },
    {
      tipo: 'codigo',
      titulo: 'Modo EXEC Privilegiado (criptografado por padrão)',
      linguagem: 'Cisco CLI',
      codigo: `S1-Andar1(config)# enable secret class`,
    },
    {
      tipo: 'paragrafo',
      texto:
        'Linhas VTY (acesso remoto SSH/Telnet): Switches geralmente suportam 16 sessões simultâneas, numeradas de 0 a 15.',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração das linhas VTY',
      linguagem: 'Cisco CLI',
      codigo: `S1-Andar1(config)# line vty 0 15
S1-Andar1(config-line)# password cisco
S1-Andar1(config-line)# login`,
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: '3. Criptografia de Senhas e Banner MOTD',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Por padrão, senhas configuradas com o comando password aparecem em texto limpo nos arquivos de configuração.',
    },
    {
      tipo: 'codigo',
      titulo: 'Criptografar todas as senhas em texto claro',
      linguagem: 'Cisco CLI',
      codigo: `S1-Andar1(config)# service password-encryption`,
    },
    {
      tipo: 'paragrafo',
      texto:
        'Banner MOTD (Aviso Legal): Exibe uma mensagem de advertência antes do login para desencorajar acessos não autorizados, usando um caractere delimitador (ex: #) no início e no fim.',
    },
    {
      tipo: 'codigo',
      titulo: 'Configuração do Banner MOTD',
      linguagem: 'Cisco CLI',
      codigo: `S1-Andar1(config)# banner motd #Acesso restrito a pessoal autorizado!#`,
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'enable secret já nasce criptografado, enquanto password (em console e VTY) fica em texto limpo até você ativar service password-encryption. Além disso, line vty 0 15 representa 16 linhas (contando o zero), e não 15 — pegadinha clássica!',
    },
  ],
  practiceQuestions: questoes2_4,
};
