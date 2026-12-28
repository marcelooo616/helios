import type { LessonSection } from '../../types/course';
import { questoes3_2 } from './questoes/q3_2';

export const secao3_2: LessonSection = {
  id: 'mod3-sec2',
  numero: '3.2',
  titulo: 'Protocolos e Suíte TCP/IP',
  tempoLeituraMin: 5,
  palavrasChave: [
    'suite de protocolos',
    'tcp/ip',
    'ietf',
    'http',
    'tcp',
    'ip',
    'ethernet',
    'ssh',
    'tls',
    'ospf',
    'bgp',
    'dhcp',
    'dns',
  ],
  resumoCurto:
    'Categorias e funções dos protocolos de rede e a operação conjunta da suíte TCP/IP na prática.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Um único protocolo não resolve toda a comunicação; eles trabalham em conjunto formando uma suíte de protocolos.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Categorias e Funções dos Protocolos',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Comunicação de Rede',
          texto: 'Permitem a troca de dados (ex.: IP, TCP, HTTP).',
        },
        {
          rotulo: 'Segurança de Rede',
          texto: 'Garantem criptografia, autenticação e integridade (ex.: SSH, TLS).',
        },
        {
          rotulo: 'Roteamento',
          texto:
            'Trocam rotas dinamicamente e mantêm tabelas de roteamento atualizadas quando links caem (ex.: OSPF, BGP).',
        },
        {
          rotulo: 'Descoberta de Serviços',
          texto:
            'Automatizam configurações e resoluções (ex.: DHCP para atribuição dinâmica de IP e DNS para resolução de nomes).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'A Suíte TCP/IP na Prática',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Entre suítes históricas (como ISO, AppleTalk e Novell), o padrão universal adotado hoje é a suíte TCP/IP, mantida pelo IETF. Ao acessar uma página web, quatro protocolos atuam juntos:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'HTTP (Aplicação)',
          texto: 'Gerencia a requisição da página web.',
        },
        {
          rotulo: 'TCP (Transporte)',
          texto: 'Segmenta os dados e garante entrega confiável e sequenciamento.',
        },
        {
          rotulo: 'IP (Internet)',
          texto: 'Adiciona os endereços lógicos de origem e destino.',
        },
        {
          rotulo: 'Ethernet (Acesso à Rede)',
          texto:
            'Adiciona endereços físicos (MAC), verifica erros e codifica os bits para o meio físico.',
        },
      ],
    },
  ],
  practiceQuestions: questoes3_2,
};
