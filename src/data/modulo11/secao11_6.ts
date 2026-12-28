import type { LessonSection } from '../../types/course';
import { questoes11_6 } from './questoes/q11_6';

export const secao11_6: LessonSection = {
  id: 'mod11-sec6',
  numero: '11.6',
  titulo: 'VLSM e Projeto Estruturado de Endereçamento IPv4',
  tempoLeituraMin: 9,
  palavrasChave: [
    'vlsm',
    'mascara variavel',
    'desperdicio',
    'ordem decrescente',
    'enlaces ponto a ponto',
    'projeto estruturado',
    'escalabilidade',
    'dhcp',
    'sumarizacao',
  ],
  resumoCurto:
    'Como o VLSM elimina o desperdício do FLSM usando máscaras de comprimento variável, regra de alocação em ordem decrescente, exemplos completos passo a passo e boas práticas de projeto estruturado de endereçamento IPv4.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Em redes corporativas reais, raramente todos os segmentos possuem a mesma quantidade de hosts: um prédio administrativo pode precisar de centenas de endereços, uma filial pequena de apenas 15, e um enlace ponto a ponto entre roteadores de somente 2. Se aplicarmos FLSM sobre 192.168.20.0/24 com /27 (30 hosts úteis por sub-rede), desperdiçaremos 28 endereços úteis em cada enlace WAN. A solução clássica para otimizar o espaço IPv4 é o VLSM (Variable Length Subnet Mask).',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Princípio do VLSM e Regra de Ouro de Alocação',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'O que é VLSM',
          texto:
            'Consiste em aplicar diferentes máscaras de sub-rede dentro de um mesmo bloco de rede principal — na prática, subdividir uma sub-rede já existente em sub-redes menores para atender exatamente à demanda de cada segmento.',
        },
        {
          rotulo: 'Regra de ouro (ordem decrescente)',
          texto:
            'Sempre ordene os requisitos da MAIOR sub-rede (maior número de hosts) para a MENOR sub-rede antes de iniciar a alocação. Começar por blocos menores fragmenta o espaço e pode causar sobreposição de endereços ou falta de alinhamento binário.',
        },
        {
          rotulo: 'Margem e gateway padrão',
          texto:
            'No levantamento real, inclua no total de hosts de cada LAN a interface do gateway padrão (roteador) e uma margem razoável de crescimento futuro.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Exemplo Completo 1: Topologia Corporativa em 192.168.20.0/24',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Considere o bloco 192.168.20.0/24 para endereçar quatro prédios (Prédio D com 28 hosts, Prédio A com 25 hosts, Prédio B com 20 hosts e Prédio C com 15 hosts) mais três enlaces WAN ponto a ponto (2 hosts cada). Ordenando em ordem decrescente e escolhendo o menor bloco suficiente para cada requisito, nota-se um ponto crítico: o Prédio C (15 hosts) exige /27 (30 úteis), pois /28 fornece apenas 2^4 - 2 = 14 hosts úteis!',
    },
    {
      tipo: 'tabela',
      legenda: 'Plano de endereçamento VLSM completo sobre 192.168.20.0/24',
      cabecalhos: [
        'Segmento',
        'Hosts Necessários',
        'Prefixo / Máscara',
        'Sub-rede',
        'Faixa de Hosts Úteis',
        'Broadcast',
        'Hosts Úteis',
      ],
      linhas: [
        ['Prédio D', '28', '/27 (255.255.255.224)', '192.168.20.0/27', '192.168.20.1 – .30', '192.168.20.31', '30'],
        ['Prédio A', '25', '/27 (255.255.255.224)', '192.168.20.32/27', '192.168.20.33 – .62', '192.168.20.63', '30'],
        ['Prédio B', '20', '/27 (255.255.255.224)', '192.168.20.64/27', '192.168.20.65 – .94', '192.168.20.95', '30'],
        ['Prédio C', '15', '/27 (255.255.255.224)', '192.168.20.96/27', '192.168.20.97 – .126', '192.168.20.127', '30'],
        ['WAN 1 (P2P)', '2', '/30 (255.255.255.252)', '192.168.20.128/30', '192.168.20.129 – .130', '192.168.20.131', '2'],
        ['WAN 2 (P2P)', '2', '/30 (255.255.255.252)', '192.168.20.132/30', '192.168.20.133 – .134', '192.168.20.135', '2'],
        ['WAN 3 (P2P)', '2', '/30 (255.255.255.252)', '192.168.20.136/30', '192.168.20.137 – .138', '192.168.20.139', '2'],
      ],
    },
    {
      tipo: 'paragrafo',
      texto:
        'Com VLSM, os 7 segmentos consumiram apenas 140 dos 256 endereços (de .0 até .139), preservando contiguamente 116 endereços livres (.140 até .255) para futuras expansões — por exemplo, mais cinco enlaces /30 (de .140 a .159), uma sub-rede /27 em .160/27 e um bloco /26 em .192/26. No FLSM com /27 fixo, teriam sido consumidos 224 endereços (7 × 32), restando apenas 32 endereços disponíveis.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Exemplo Completo 2: Prefixos Heterogêneos em 192.168.100.0/24',
    },
    {
      tipo: 'codigo',
      titulo: 'Alocação decrescente para Engenharia (60), Operações (25), TI (12) e WAN (2)',
      linguagem: 'text',
      codigo: `Ordem decrescente de demanda sobre 192.168.100.0/24:
1. Engenharia (60 hosts) -> 2^6 - 2 = 62 >= 60 -> /26 (255.255.255.192, salto 64)
   Rede: 192.168.100.0/26   | Úteis: .1 a .62     | Broadcast: .63

2. Operações (25 hosts)  -> 2^5 - 2 = 30 >= 25 -> /27 (255.255.255.224, salto 32)
   Rede: 192.168.100.64/27  | Úteis: .65 a .94    | Broadcast: .95

3. TI (12 hosts)         -> 2^4 - 2 = 14 >= 12 -> /28 (255.255.255.240, salto 16)
   Rede: 192.168.100.96/28  | Úteis: .97 a .110   | Broadcast: .111

4. Link WAN (2 hosts)    -> 2^2 - 2 = 2  >= 2  -> /30 (255.255.255.252, salto 4)
   Rede: 192.168.100.112/30 | Úteis: .113 a .114  | Broadcast: .115

Espaço livre contínuo preservado: 192.168.100.116 até 192.168.100.255 (140 endereços).`,
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Projeto Estruturado de Endereçamento IPv4',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Um bom plano de endereçamento IPv4 deve ser escalável, documentado e capaz de suportar o crescimento da organização sem exigir reendereçamento completo. Antes de atribuir o primeiro IP, o analista deve mapear a quantidade de sub-redes e VLANs, estimar hosts atuais e futuros por segmento, definir pools DHCP e padronizar a alocação por categoria de dispositivo.',
    },
    {
      tipo: 'tabela',
      legenda: 'Política recomendada de atribuição de endereços IPv4 por tipo de dispositivo',
      cabecalhos: ['Categoria de Dispositivo', 'Método Típico', 'Observação Operacional'],
      linhas: [
        ['Estações de usuários finais', 'Dinâmico (DHCP)', 'Reduz esforço administrativo e evita conflitos de IP'],
        ['Servidores internos e impressoras', 'Estático (ou reserva DHCP)', 'Garante endereço previsível para serviços de rede'],
        ['Servidores expostos à internet', 'IPv4 público (ou NAT estático)', 'Acesso externo controlado via firewall/DMZ'],
        ['Switches, APs e câmeras (gerência)', 'Estático em VLAN de gerência', 'Facilita monitoramento SNMP, SSH e auditoria'],
        ['Gateways, roteadores e firewalls', 'Estático (primeiro ou último IP útil)', 'Padronização facilita troubleshooting (ex.: .1 ou .254)'],
      ],
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo Cisco IOS: Interfaces VLSM e pool DHCP para sub-rede de usuários',
      linguagem: 'ios',
      codigo: `Router(config)# ip dhcp excluded-address 192.168.20.1 192.168.20.5
Router(config)# ip dhcp pool PREDIO-D
Router(dhcp-config)# network 192.168.20.0 255.255.255.224
Router(dhcp-config)# default-router 192.168.20.1
Router(dhcp-config)# dns-server 192.168.20.2
Router(dhcp-config)# exit

Router(config)# interface GigabitEthernet0/0/0
Router(config-if)# ip address 192.168.20.1 255.255.255.224
Router(config-if)# no shutdown

Router(config)# interface Serial0/1/0
Router(config-if)# ip address 192.168.20.129 255.255.255.252
Router(config-if)# no shutdown`,
      observacao:
        'A faixa excluída (excluded-address) protege o gateway padrão e servidores/impressoras estáticos contra atribuição indevida pelo pool DHCP.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Alocar blocos hierárquicos e contíguos por região ou filial permite aplicar sumarização de rotas (agregação CIDR / supernetting) nos roteadores de núcleo, reduzindo o tamanho das tabelas de roteamento e acelerando a convergência de protocolos como OSPF e BGP.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Atenção dupla em questões VLSM da Cesgranrio: primeiro, 15 hosts NÃO cabem em /28 (apenas 14 úteis) — exige /27! Segundo, leia cuidadosamente se o enunciado diz "14 estações de trabalho mais a interface do roteador (gateway)", pois nesse caso são necessários 15 endereços úteis, elevando o prefixo de /28 para /27.',
    },
  ],
  practiceQuestions: questoes11_6,
};
