import type { LessonSection } from '../../types/course';
import { questoes8_5 } from './questoes/q8_5';

export const secao8_5: LessonSection = {
  id: 'mod8-sec5',
  numero: '8.5',
  titulo: 'Processo de Roteamento e Encaminhamento entre Roteadores',
  tempoLeituraMin: 7,
  palavrasChave: [
    'roteador',
    'encaminhamento',
    'desencapsulamento',
    'reencapsulamento',
    'proximo salto',
    'mac origem',
    'mac destino',
    'longest prefix match',
    'mascara mais longa',
  ],
  resumoCurto:
    'Passo a passo do encaminhamento de um pacote de PC1 a PC2 passando por roteadores, mutação de cabeçalhos L2 vs preservação de L3 e longest prefix match.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Quando um pacote precisa atravessar uma ou mais redes remotas, ele é enviado pelo host de origem até o gateway padrão. A partir desse instante, cada roteador no trajeto executa um ciclo repetitivo e determinístico de desencapsulamento de camada 2, inspeção de camada 3, consulta à tabela de roteamento e reencapsulamento em um novo quadro.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Fluxo Passo a Passo: PC1 (192.168.10.10) → R1 → R2 → PC2 (10.1.1.10)',
    },
    {
      tipo: 'lista',
      ordenada: true,
      itens: [
        {
          rotulo: 'Envio na origem (PC1)',
          texto:
            'PC1 compara o destino 10.1.1.10 com sua rede local (192.168.10.0/24), constata que é remoto e monta o pacote IP com origem 192.168.10.10 e destino 10.1.1.10. No quadro Ethernet, o MAC de destino será o MAC da interface LAN de R1 (gateway padrão).',
        },
        {
          rotulo: 'Desencapsulamento em R1',
          texto:
            'R1 recebe o quadro Ethernet, confirma que o MAC de destino corresponde à sua interface de entrada e remove o cabeçalho e o trailer (FCS) da camada 2 para acessar o pacote IPv4.',
        },
        {
          rotulo: 'Consulta à tabela de roteamento em R1',
          texto:
            'R1 lê o endereço IP de destino (10.1.1.10), consulta sua tabela de roteamento e encontra uma rota remota apontando para o próximo salto (R2).',
        },
        {
          rotulo: 'Reencapsulamento e encaminhamento por R1',
          texto:
            'R1 decrementa o TTL em 1 (recalculando o Header Checksum no IPv4), reencapsula o pacote em um novo quadro Ethernet — com MAC de origem da interface de saída de R1 e MAC de destino da interface de entrada de R2 — e transmite o novo quadro.',
        },
        {
          rotulo: 'Recebimento e entrega final por R2',
          texto:
            'R2 repete exatamente o mesmo processo: desencapsula o quadro vindo de R1, lê o IP destino 10.1.1.10, identifica que a rede 10.1.1.0/24 está diretamente conectada à sua interface LAN, cria um novo quadro Ethernet com o MAC de PC2 como destino e realiza a entrega.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'O que Muda e o que Permanece Igual a Cada Salto',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo de alterações nos cabeçalhos durante o roteamento (sem NAT)',
      cabecalhos: ['Campo / Elemento', 'Camada', 'Altera a cada salto?', 'Observação Técnica'],
      linhas: [
        [
          'Endereço MAC de Origem',
          'Camada 2 (Enlace)',
          'SIM',
          'Substituído pelo MAC da interface de saída do roteador atual.',
        ],
        [
          'Endereço MAC de Destino',
          'Camada 2 (Enlace)',
          'SIM',
          'Substituído pelo MAC do próximo salto (próximo roteador ou host final).',
        ],
        [
          'Trailer / FCS do quadro',
          'Camada 2 (Enlace)',
          'SIM',
          'Recalculado integralmente para o novo quadro criado.',
        ],
        [
          'TTL (IPv4) / Hop Limit (IPv6)',
          'Camada 3 (Rede)',
          'SIM',
          'Decrementado em 1 por cada roteador no caminho.',
        ],
        [
          'Header Checksum (apenas IPv4)',
          'Camada 3 (Rede)',
          'SIM',
          'Recalculado pelo roteador pois o valor do TTL mudou.',
        ],
        [
          'Endereço IP de Origem',
          'Camada 3 (Rede)',
          'NÃO (sem NAT)',
          'Permanece sempre o endereço do host que criou o pacote (PC1).',
        ],
        [
          'Endereço IP de Destino',
          'Camada 3 (Rede)',
          'NÃO (sem NAT)',
          'Permanece sempre o endereço do destinatário final (PC2).',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Critério de Correspondência: Máscara Mais Longa (Longest Prefix Match)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Quando um roteador consulta sua tabela de roteamento, é possível que mais de uma entrada abranja o endereço IP de destino (por exemplo, uma rota /16, uma rota /24 e a rota padrão /0). O roteador sempre escolhe a melhor correspondência — aquela que possui a máscara de sub-rede mais longa (ou maior comprimento de prefixo no IPv6), ou seja, a rota mais específica.',
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo de escolha por correspondência mais longa (Longest Prefix Match)',
      linguagem: 'text',
      codigo:
        'IP de destino no pacote: 172.16.0.10\n\n' +
        'Entradas candidatas na tabela de roteamento:\n' +
        '  Rota 1: 172.16.0.0/12  -> 12 bits correspondentes\n' +
        '  Rota 2: 172.16.0.0/18  -> 18 bits correspondentes\n' +
        '  Rota 3: 172.16.0.0/26  -> 26 bits correspondentes  <-- ESCOLHIDA (mais específica!)\n' +
        '  Rota 4: 0.0.0.0/0      ->  0 bits correspondentes  (rota padrão / último recurso)',
      observacao:
        'No IPv4 avalia-se a máscara de sub-rede mais longa (mais bits em 1 à esquerda); no IPv6 aplica-se a mesma regra com o comprimento do prefixo.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Se nenhuma rota específica corresponder ao pacote e existir uma rota padrão (0.0.0.0/0 ou ::/0), o roteador encaminha o tráfego por ela. Se nem a rota padrão existir, o roteador descarta o pacote (e geralmente envia um ICMP Destination Unreachable à origem).',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Essa é uma das questões mais clássicas da Cesgranrio em redes: quando um pacote atravessa três roteadores (sem NAT), quantas vezes mudam os endereços IP e quantas vezes mudam os endereços MAC? Os IPs não mudam nenhuma vez; os endereços MAC (e o quadro Ethernet completo) são trocados em cada enlace atravessado.',
    },
  ],
  practiceQuestions: questoes8_5,
};
