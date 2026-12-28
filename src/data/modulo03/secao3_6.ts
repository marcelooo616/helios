import type { LessonSection } from '../../types/course';
import { questoes3_6 } from './questoes/q3_6';

export const secao3_6: LessonSection = {
  id: 'mod3-sec6',
  numero: '3.6',
  titulo: 'Acesso aos Dados: Endereçamento Camada 2 vs. Camada 3',
  tempoLeituraMin: 7,
  palavrasChave: [
    'camada 2',
    'camada 3',
    'endereco ip',
    'endereco mac',
    'porcao de rede',
    'porcao de host',
    'prefixo',
    'gateway padrao',
    'salto',
    'roteador',
  ],
  resumoCurto:
    'Diferença entre endereço lógico IP (Camada 3) e físico MAC (Camada 2), e comportamento em mesma rede vs. rede remota.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Duas camadas cuidam do endereçamento na rede: Camada 3 (IP — lógico) e Camada 2 (MAC — físico).',
    },
    {
      tipo: 'lista',
      titulo: 'Endereço IP (Camada 3) — Composto por duas partes',
      itens: [
        {
          rotulo: 'Porção de Rede (IPv4) ou Prefixo (IPv6)',
          texto: 'Mais à esquerda; é igual para todos os dispositivos na mesma rede.',
        },
        {
          rotulo: 'Porção de Host (IPv4) ou ID da Interface (IPv6)',
          texto: 'Identifica de forma única o equipamento dentro daquela rede.',
        },
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Endereço MAC (Camada 2 — Ethernet): Endereço físico em hexadecimal gravado pelo fabricante na placa de rede (NIC), usado para entrega de escopo local (dentro do mesmo segmento).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Mesma Rede vs. Rede Remota (Regra de Ouro)',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Na mesma rede (ex.: 192.168.1.10 → 192.168.1.9)',
          texto:
            'O MAC de origem é o da NIC do host remetente e o MAC de destino é o da NIC do host destinatário.',
        },
        {
          rotulo: 'Em rede remota (ex.: 192.168.1.110 → 172.16.1.99)',
          texto:
            'O host percebe que a porção de rede é diferente e envia o quadro ao seu Gateway Padrão (Default Gateway) (roteador).',
        },
        {
          rotulo: 'MAC do primeiro quadro em rede remota',
          texto:
            'O MAC de destino do primeiro quadro será o da interface do Gateway Padrão (e não o do servidor remoto).',
        },
        {
          rotulo: 'Reencapsulamento por salto',
          texto:
            'Ao passar por cada roteador, o roteador desencapsula o quadro, consulta a tabela de roteamento e cria um novo quadro com novos endereços MAC (saída do roteador → entrada do próximo salto).',
        },
      ],
    },
    {
      tipo: 'diagrama',
      diagramaId: 'fluxo-ip-mac',
      titulo: 'Fluxo de Endereçamento por Salto: IP (Camada 3) vs. MAC (Camada 2)',
      legenda:
        'Os endereços IP de origem e destino permanecem inalterados de ponta a ponta, enquanto os endereços MAC são reescritos a cada roteador atravessado.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso (Cai muito!)',
      texto: 'Em uma comunicação atravessando vários roteadores:',
      itens: [
        'Os endereços IP de origem e destino (Camada 3) NÃO MUDAM de ponta a ponta.',
        'Os endereços MAC de origem e destino (Camada 2) MUDAM A CADA SALTO (segmento de rede).',
      ],
    },
  ],
  practiceQuestions: questoes3_6,
};
