import type { LessonSection } from '../../types/course';
import { questoes11_1 } from './questoes/q11_1';

export const secao11_1: LessonSection = {
  id: 'mod11-sec1',
  numero: '11.1',
  titulo: 'Estrutura IPv4, Máscara de Sub-rede, CIDR e AND Lógico',
  tempoLeituraMin: 8,
  palavrasChave: [
    'ipv4',
    '32 bits',
    'porcao de rede',
    'porcao de host',
    'mascara de sub-rede',
    'prefixo cidr',
    'and logico',
    'endereco de rede',
    'broadcast',
    'hosts uteis',
  ],
  resumoCurto:
    'Divisão do endereço IPv4 de 32 bits em porção de rede e host, funcionamento da máscara contígua, notação CIDR, operação AND lógica bit a bit e cálculo dos endereços de rede, hosts úteis e broadcast.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Todo endereço IPv4 possui exatamente 32 bits (4 bytes), representados em notação decimal pontuada como quatro octetos de 0 a 255. No entanto, isoladamente, o endereço IP não informa onde termina a identificação da rede e onde começa a identificação do dispositivo final (host). Para estabelecer essa fronteira lógica, todo endereço IPv4 é obrigatoriamente acompanhado de uma máscara de sub-rede ou de um comprimento de prefixo CIDR.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Porção de Rede, Porção de Host e Máscara de Sub-rede',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Porção de rede (bits 1 na máscara)',
          texto:
            'Identifica de forma única o segmento lógico (sub-rede) ao qual o dispositivo pertence. Todos os hosts da mesma rede local compartilham exatamente os mesmos bits na porção de rede.',
        },
        {
          rotulo: 'Porção de host (bits 0 na máscara)',
          texto:
            'Identifica individualmente cada interface de rede dentro daquele segmento. Não podem existir dois hosts com o mesmo valor na porção de host dentro da mesma sub-rede.',
        },
        {
          rotulo: 'Contiguidade obrigatória',
          texto:
            'Uma máscara de sub-rede IPv4 válida consiste em uma sequência contígua de bits 1 à esquerda seguida apenas de bits 0 à direita. Por isso, apenas os valores 0, 128, 192, 224, 240, 248, 252, 254 e 255 podem aparecer nos octetos de uma máscara válida.',
        },
        {
          rotulo: 'Notação CIDR (Classless Inter-Domain Routing)',
          texto:
            'Definida na RFC 4632, substitui a máscara decimal extensa pelo comprimento de prefixo (barra seguida do total de bits 1 à esquerda). Exemplo: 255.255.255.0 equivale a /24.',
        },
      ],
    },
    {
      tipo: 'tabela',
      legenda: 'Tabela de referência rápida de máscaras de sub-rede e prefixos CIDR',
      cabecalhos: [
        'Prefixo CIDR',
        'Máscara Decimal Pontuada',
        'Bits de Host (h)',
        'Total de Endereços (2^h)',
        'Hosts Úteis (2^h - 2)',
      ],
      linhas: [
        ['/8', '255.0.0.0', '24', '16.777.216', '16.777.214'],
        ['/16', '255.255.0.0', '16', '65.536', '65.534'],
        ['/20', '255.255.240.0', '12', '4.096', '4.094'],
        ['/22', '255.255.252.0', '10', '1.024', '1.022'],
        ['/23', '255.255.254.0', '9', '512', '510'],
        ['/24', '255.255.255.0', '8', '256', '254'],
        ['/25', '255.255.255.128', '7', '128', '126'],
        ['/26', '255.255.255.192', '6', '64', '62'],
        ['/27', '255.255.255.224', '5', '32', '30'],
        ['/28', '255.255.255.240', '4', '16', '14'],
        ['/29', '255.255.255.248', '3', '8', '6'],
        ['/30', '255.255.255.252', '2', '4', '2'],
        ['/31 (RFC 3021)', '255.255.255.254', '1', '2', '2 (ponto a ponto)'],
        ['/32 (host route)', '255.255.255.255', '0', '1', '1 (rota de host)'],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Operação AND Lógica Bit a Bit',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para descobrir o endereço de rede ao qual um IP pertence — e decidir se um pacote de destino está na mesma LAN (envio direto) ou em rede remota (envio ao gateway padrão) —, o host e o roteador executam uma operação AND lógica bit a bit entre o endereço IPv4 e a máscara de sub-rede.',
    },
    {
      tipo: 'tabela',
      legenda: 'Tabela verdade da operação AND lógica',
      cabecalhos: ['Bit do Endereço IP', 'Bit da Máscara', 'Resultado (AND)'],
      linhas: [
        ['0', '0', '0'],
        ['0', '1', '0'],
        ['1', '0', '0'],
        ['1', '1', '1'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplos passo a passo de AND lógico (IPv4 AND Máscara)',
      linguagem: 'text',
      codigo: `Exemplo 1: 192.168.10.10/24 (máscara 255.255.255.0)
IPv4:    11000000.10101000.00001010.00001010  (192.168.10.10)
Máscara: 11111111.11111111.11111111.00000000  (255.255.255.0)
----------------------------------------------------------------
AND:     11000000.10101000.00001010.00000000  (192.168.10.0) -> Endereço de Rede

Exemplo 2: 172.16.45.200/20 (máscara 255.255.240.0)
IPv4:    10101100.00010000.00101101.11001000  (172.16.45.200)
Máscara: 11111111.11111111.11110000.00000000  (255.255.240.0)
----------------------------------------------------------------
AND:     10101100.00010000.00100000.00000000  (172.16.32.0) -> Endereço de Rede

Resumo do bloco 172.16.32.0/20 (4.096 endereços; 4.094 hosts úteis):
- Endereço de Rede:   172.16.32.0     (todos os 12 bits de host = 0)
- Primeiro Host Útil: 172.16.32.1
- Último Host Útil:   172.16.47.254
- End. de Broadcast:  172.16.47.255   (todos os 12 bits de host = 1)`,
      observacao:
        'No 3º octeto do Exemplo 2, 45 em binário é 00101101 e 240 é 11110000. Apenas os 4 bits mais significativos são preservados (00100000 = 32), pois 1 AND 1 = 1 e qualquer bit AND 0 = 0.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Tipos de Endereço em uma Sub-rede IPv4',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Endereço de rede (Network ID)',
          texto:
            'Obtido preenchendo todos os bits de host com 0. Identifica o próprio segmento na tabela de roteamento e não pode ser atribuído a um host final em sub-redes convencionais.',
        },
        {
          rotulo: 'Endereços de host úteis (atribuíveis)',
          texto:
            'Compreendem o intervalo entre o primeiro host (rede + 1) e o último host (broadcast - 1). A quantidade utilizável é 2^h - 2, em que h representa a quantidade de bits de host.',
        },
        {
          rotulo: 'Endereço de broadcast direcionado',
          texto:
            'Obtido preenchendo todos os bits de host com 1. Serve para alcançar simultaneamente todos os hosts daquele segmento específico e também não pode ser atribuído a uma interface.',
        },
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Aplicação real em interface Cisco IOS',
      linguagem: 'ios',
      codigo: `Router(config)# interface GigabitEthernet0/0/0
Router(config-if)# ip address 172.16.32.1 255.255.240.0
Router(config-if)# description Gateway da Sub-rede 172.16.32.0/20
Router(config-if)# no shutdown

Router# show ip route connected
C    172.16.32.0/20 is directly connected, GigabitEthernet0/0/0
L    172.16.32.1/32 is directly connected, GigabitEthernet0/0/0`,
      observacao:
        'A entrada com código C mostra o endereço de rede obtido por AND lógico (/20), enquanto a rota local L identifica o próprio endereço IP configurado na interface do roteador com prefixo /32.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Embora a fórmula tradicional 2^h - 2 proíba atribuir rede e broadcast em LANs, a RFC 3021 padronizou o uso do prefixo /31 (255.255.255.254) em enlaces seriais e Ethernet ponto a ponto exclusivamente entre roteadores, eliminando o desperdício de 50% dos endereços de um /30. Já o /32 é amplamente usado em interfaces loopback de gerenciamento e rotas específicas de host.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'A Fundação Cesgranrio cobra frequentemente a aplicação direta do AND lógico para identificar se dois endereços pertencem à mesma sub-rede. Além disso, fique atento à armadilha das máscaras inválidas: valores como 255.255.230.0 ou 255.255.0.255 são inválidos porque não formam uma sequência contígua de bits 1 à esquerda seguida de bits 0 à direita.',
    },
  ],
  practiceQuestions: questoes11_1,
};
