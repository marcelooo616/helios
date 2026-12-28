import type { LessonSection } from '../../types/course';
import { questoes1_2 } from './questoes/q1_2';

export const secao1_2: LessonSection = {
  id: 'mod1-sec2',
  numero: '1.2',
  titulo: 'Componentes de Rede',
  tempoLeituraMin: 8,
  palavrasChave: [
    'hosts',
    'cliente-servidor',
    'ponto a ponto',
    'p2p',
    'dispositivos intermediarios',
    'switch',
    'roteador',
    'multilayer',
    'firewall',
    'access point',
    'cobre',
    'fibra optica',
    'wireless',
  ],
  resumoCurto:
    'Dispositivos finais, arquitetura Cliente-Servidor vs. P2P, dispositivos intermediários e meios físicos de transmissão.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Toda rede é composta por dispositivos finais, dispositivos intermediários e meios físicos.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Arquitetura Cliente-Servidor vs. Ponto a Ponto (P2P)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Hosts (Dispositivos Finais)',
          texto:
            'Origem ou destino final dos dados (estações de trabalho, servidores, telefones IP, impressoras de rede).',
        },
        {
          rotulo: 'Servidores',
          texto:
            'Equipamentos com hardware e software dedicados para fornecer serviços como Web (HTTP/HTTPS), E-mail (SMTP/IMAP) e Arquivos (SMB/NFS).',
        },
        {
          rotulo: 'Clientes',
          texto:
            'Dispositivos que enviam requisições aos servidores usando softwares específicos (navegadores, clientes de e-mail).',
        },
        {
          rotulo: 'Rede Ponto a Ponto (P2P)',
          texto:
            'Os dispositivos atuam simultaneamente como cliente e servidor. É barata e simples de configurar, mas não possui administração centralizada, tem baixa segurança, não é escalável e tem desempenho inferior, sendo inviável para médias e grandes empresas.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'No ambiente corporativo, o modelo dominante é o Cliente-Servidor com gerenciamento centralizado (ex: Active Directory / Microsoft Entra ID) para controlar permissões, políticas de segurança e auditoria.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Dispositivos Intermediários',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Interconectam os dispositivos finais e controlam o fluxo de dados pela rede. Suas funções técnicas principais são:',
    },
    {
      tipo: 'lista',
      itens: [
        { texto: 'Regenerar e retransmitir sinais de dados;' },
        { texto: 'Manter informações sobre os caminhos (rotas) disponíveis na rede;' },
        { texto: 'Notificar erros e falhas de comunicação;' },
        { texto: 'Direcionar dados por caminhos alternativos em caso de falha de enlace.' },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Principais dispositivos intermediários e suas funções na rede',
      cabecalhos: ['Dispositivo', 'Função Principal'],
      linhas: [
        ['Switch LAN (Camada 2)', 'Conecta dispositivos dentro da mesma rede local (LAN).'],
        [
          'Roteador (Camada 3)',
          'Interconecta redes diferentes e decide o melhor caminho (roteamento) para os pacotes.',
        ],
        [
          'Switch Multilayer',
          'Combina comutação de alta velocidade (Camada 2) com roteamento (Camada 3).',
        ],
        [
          'Firewall',
          'Filtra o tráfego e bloqueia acessos não autorizados com base em regras de segurança.',
        ],
        ['Access Point (AP)', 'Fornece acesso sem fio (Wi-Fi) à rede cabeada.'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Meios Físicos de Transmissão',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Cabos Metálicos (Cobre / Par Trançado)',
          texto:
            'Transmitem dados por pulsos elétricos. Baixo custo, mas suscetíveis a interferência eletromagnética (EMI) e limitados em distância.',
        },
        {
          rotulo: 'Fibra Óptica',
          texto:
            'Transmite dados por pulsos de luz. Imune a interferência eletromagnética, suporta longas distâncias e altíssimas taxas de transmissão.',
        },
        {
          rotulo: 'Sem Fio (Wireless)',
          texto:
            'Transmite dados por modulação de frequências eletromagnéticas (Wi-Fi, 4G/5G). Alta mobilidade, mas sujeita a interferências, atenuação por obstáculos e maiores riscos de segurança.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Cesgranrio frequentemente tenta confundir o candidato trocando o tipo de sinal (ex: afirmar que fibra óptica usa pulsos elétricos) ou atribuindo função de roteamento a switches comuns de Camada 2.',
    },
  ],
  practiceQuestions: questoes1_2,
};
