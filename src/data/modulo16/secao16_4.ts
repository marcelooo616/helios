import type { LessonSection } from '../../types/course';
import { questoes16_4 } from './questoes/q16_4';

export const secao16_4: LessonSection = {
  id: 'mod16-sec4',
  numero: '16.4',
  titulo: 'Firewalls, DMZ e Segurança de Terminais',
  tempoLeituraMin: 7,
  palavrasChave: [
    'firewall',
    'dmz',
    'filtragem de pacotes',
    'filtragem de aplicacoes',
    'filtragem de url',
    'stateful packet inspection',
    'endpoint security',
    'senhas fortes',
  ],
  resumoCurto:
    'Posicionamento de firewalls e Zona Desmilitarizada (DMZ), técnicas de filtragem (pacotes, aplicações, URL e Stateful Packet Inspection), proteção de terminais e política de senhas fortes.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Um firewall reside estrategicamente entre duas ou mais redes — como a internet pública e a LAN corporativa — para inspecionar e controlar o fluxo de tráfego com base em regras de segurança, prevenindo acessos não autorizados. Em arquiteturas empresariais, o firewall também delimita zonas com diferentes níveis de confiança.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Zona Desmilitarizada (DMZ)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Servidores que precisam responder a solicitações de usuários externos — como portais web, servidores de e-mail ou DNS público — não devem ficar diretamente na mesma sub-rede dos dados internos críticos. Eles são alocados em uma rede especial denominada Zona Desmilitarizada (DMZ), isolada pelo firewall tanto da internet quanto da rede interna confiável. Assim, administradores aplicam políticas específicas de entrada para a DMZ sem expor diretamente a LAN corporativa caso um servidor público seja comprometido.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Técnicas de Filtragem em Firewalls',
    },
    {
      tipo: 'tabela',
      legenda: 'Comparativo das principais técnicas de inspeção e filtragem de firewalls',
      cabecalhos: ['Técnica de Filtragem', 'Critério de Decisão', 'Comportamento Principal'],
      linhas: [
        [
          'Filtragem de Pacotes (Packet Filtering)',
          'Endereço IP (origem/destino) e endereço físico MAC',
          'Permite ou bloqueia pacotes individualmente com base em cabeçalhos de camadas 2 e 3, sem manter estado da sessão',
        ],
        [
          'Filtragem de Aplicações (Application Filtering)',
          'Números de porta TCP/UDP e tipo de aplicação',
          'Controla o acesso a serviços específicos (como HTTP, FTP, SSH) analisando as portas associadas',
        ],
        [
          'Filtragem de URL (URL Filtering)',
          'Endereços web (URLs) ou palavras-chave específicas',
          'Impede ou libera a navegação de usuários para determinados domínios, categorias ou termos proibidos pela política',
        ],
        [
          'Inspeção de Pacotes com Estado (Stateful Packet Inspection — SPI)',
          'Tabela de estado de conexões ativas iniciadas por hosts internos',
          'Verifica se o pacote recebido de fora corresponde a uma resposta legítima de uma solicitação interna; pacotes não solicitados são descartados, salvo permissão explícita',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Segurança de Terminais (Endpoint Security)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Os pontos de extremidade (endpoints) — estações de trabalho, notebooks, servidores e dispositivos móveis — são frequentemente o vetor inicial de comprometimento em ataques corporativos. Proteger esses terminais exige uma política documentada combinada a controles técnicos locais:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Proteção antimalware e HIPS',
          texto:
            'Instalação e atualização contínua de software antivírus e sistemas de prevenção contra intrusão baseados em host (HIPS — Host-based Intrusion Prevention System), além de firewall local.',
        },
        {
          rotulo: 'Restrição de acesso e privilégio mínimo',
          texto:
            'Restringir o acesso aos recursos e servidores apenas a indivíduos autorizados; somente administradores devem acessar servidores críticos e ativos de rede.',
        },
        {
          rotulo: 'Remoção de serviços desnecessários',
          texto:
            'Desativar e desinstalar aplicativos, portas e serviços que não sejam estritamente necessários à função do equipamento, reduzindo a superfície de ataque.',
        },
        {
          rotulo: 'Atualização prévia de dispositivos estocados',
          texto:
            'Equipamentos mantidos em depósito por longos períodos ficam defasados; todos os patches de segurança devem ser aplicados antes de colocá-los em produção.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Boas Práticas para Senhas Fortes',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Comprimento adequado',
          texto:
            'Utilizar no mínimo 8 caracteres — preferencialmente 10 ou mais — para elevar exponencialmente o esforço de ataques de força bruta.',
        },
        {
          rotulo: 'Complexidade e substituição deliberada',
          texto:
            'Combinar letras maiúsculas, minúsculas, números, símbolos e espaços (quando permitidos), podendo substituir letras por algarismos de forma intencional (ex.: grafia alterada como 5ecur1ty).',
        },
        {
          rotulo: 'Evitar previsibilidade e engenharia social',
          texto:
            'Não utilizar palavras comuns de dicionário, repetições, sequências numéricas ou alfabéticas, nomes de usuários, parentes, animais de estimação ou datas biográficas (nascimento, casamento).',
        },
        {
          rotulo: 'Troca periódica e sigilo físico',
          texto:
            'Alterar senhas em janelas periódicas para limitar o tempo de exposição caso uma credencial vaze e jamais anotar senhas em locais óbvios como monitores ou mesas de trabalho.',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em firewalls modernos com Stateful Packet Inspection (SPI), o tráfego de retorno de uma navegação HTTPS iniciada por um usuário interno é liberado dinamicamente graças à entrada na tabela de estados. Quando a sessão encerra ou expira por timeout, a entrada é removida e pacotes externos subsequentes naquela porta voltam a ser bloqueados automaticamente.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Duas cobranças recorrentes em provas de Infraestrutura: (1) diferenciar filtragem de pacotes simples (stateless, apenas IP/MAC) de Stateful Packet Inspection (mantém estado de sessões e só aceita retorno de requisições internas legítimas); (2) saber que a DMZ não elimina a necessidade de firewall — ela é uma zona intermediária criada justamente pelo firewall para segregar servidores acessíveis externamente da rede interna.',
    },
  ],
  practiceQuestions: questoes16_4,
};
