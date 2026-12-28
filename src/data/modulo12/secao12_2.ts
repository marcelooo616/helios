import type { LessonSection } from '../../types/course';
import { questoes12_2 } from './questoes/q12_2';

export const secao12_2: LessonSection = {
  id: 'mod12-sec2',
  numero: '12.2',
  titulo: 'Tipos de Endereços IPv6: Unicast, Multicast e Anycast',
  tempoLeituraMin: 8,
  palavrasChave: [
    'unicast',
    'multicast',
    'anycast',
    'gua',
    'lla',
    'ula',
    'loopback',
    'fe80',
    '2000::/3',
    'fc00::/7',
  ],
  resumoCurto:
    'Classificação IPv6 sem broadcast, arquitetura de endereços GUA (2000::/3), LLA (FE80::/10), ULA (FC00::/7), loopback (::1), não especificado (::) e estrutura em prefixo de roteamento, ID de sub-rede e ID de interface.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Diferentemente do IPv4, o protocolo IPv6 **não possui endereço de broadcast**. Para distribuir tráfego a múltiplos destinos de maneira eficiente — sem interromper interfaces que não têm interesse na mensagem — o IPv6 utiliza exclusivamente três categorias de endereçamento: Unicast, Multicast e Anycast.',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Unicast',
          texto:
            'Identifica de forma exclusiva uma única interface em um dispositivo habilitado para IPv6. Um pacote enviado para um destino unicast é entregue apenas a essa interface (comunicação um-para-um).',
        },
        {
          rotulo: 'Multicast',
          texto:
            'Identifica um grupo de interfaces pertencentes a diferentes dispositivos (prefixo FF00::/8). Um pacote multicast é entregue a todos os membros inscritos no grupo (comunicação um-para-muitos).',
        },
        {
          rotulo: 'Anycast',
          texto:
            'É um endereço unicast atribuído deliberadamente a múltiplos dispositivos (por exemplo, servidores DNS raiz ou nós de CDN). O roteamento entrega o pacote ao dispositivo mais próximo segundo a métrica do protocolo de roteamento (um-para-o-mais-próximo).',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Principais Tipos de Endereços Unicast IPv6',
    },
    {
      tipo: 'tabela',
      legenda: 'Categorias de endereços Unicast IPv6, prefixos e escopos (RFC 4291 / RFC 4193)',
      cabecalhos: ['Tipo Unicast', 'Prefixo / Faixa', 'Roteável na Internet?', 'Finalidade e Equivalente IPv4'],
      linhas: [
        [
          'GUA (Global Unicast Address)',
          '2000::/3 (2000:: a 3fff:ffff:...)',
          'Sim',
          'Globalmente exclusivo e roteável na internet (1/8 do espaço total). Equivalente ao IPv4 público.',
        ],
        [
          'LLA (Link-Local Address)',
          'FE80::/10 (uso prático FE80::/64)',
          'Não (somente link local)',
          'Obrigatório em toda interface IPv6; comunicação no mesmo enlace, gateway padrão e protocolos de roteamento.',
        ],
        [
          'ULA (Unique Local Address)',
          'FC00::/7 (FC00:: a FDFF::)',
          'Não (uso interno)',
          'Comunicação privada dentro de um site ou conjunto limitado de sites sem acesso externo; similar à RFC 1918, mas sem objetivo de NAT.',
        ],
        [
          'Loopback',
          '::1/128',
          'Não (interno ao host)',
          'Teste local da pilha TCP/IP do próprio equipamento. Equivalente ao 127.0.0.1 no IPv4.',
        ],
        [
          'Não especificado',
          '::/128',
          'Não',
          'Indica ausência de endereço configurado (origem em mensagens DAD/RS iniciais). Equivalente a 0.0.0.0.',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Anatomia de um Endereço Global Unicast (GUA)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Atualmente, a IANA aloca GUAs apenas a partir dos três primeiros bits 001 (prefixo 2000::/3), o que representa exatamente 1/8 do espaço total de 2^128 endereços. Em notação prática, um GUA divide-se em três partes hierárquicas:',
    },
    {
      tipo: 'codigo',
      titulo: 'Estrutura típica de um GUA (/48 atribuído pelo provedor + /64 na LAN)',
      linguagem: 'text',
      codigo:
        'Exemplo: 2001:0db8:acad:0001:0000:0000:0000:0010/64\n' +
        '|---- Prefixo Roteamento Global (48 bits) ----|-- Sub-rede (16 bits) --|---- ID de Interface (64 bits) ----|\n' +
        '              2001:0db8:acad                            0001                     0000:0000:0000:0010\n' +
        '\n' +
        'Total de bits da porção de rede (prefixo): 48 + 16 = 64 bits (/64)\n' +
        'Total de bits da porção de interface (host): 64 bits',
      observacao:
        'A recomendação padrão (RFC 4291 / prática CCNA) é que sub-redes LAN utilizem comprimento de prefixo /64, reservando exatamente 64 bits para o ID de interface (necessário para SLAAC/EUI-64).',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Toda interface habilitada para IPv6 precisa obrigatoriamente de um LLA (FE80::/10). Mesmo que você não configure um GUA, o sistema cria automaticamente um LLA para permitir comunicação no link local. Em roteadores corporativos, o LLA da interface do roteador é amplamente usado como gateway padrão pelos hosts e como endereço de próximo salto em protocolos de roteamento como OSPFv3.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Não confunda ULA (FC00::/7) com endereço privado IPv4 submetido a NAT. Embora ambos atendam redes internas sem roteamento na internet, os ULAs são destinados a dispositivos que não precisam ser acessados externamente e não são projetados para tradução NAT para endereços GUA. Atenção também ao prefixo GUA atual: 2000::/3 corresponde a exatamente 1/8 do espaço total (2^125 endereços).',
    },
  ],
  practiceQuestions: questoes12_2,
};
