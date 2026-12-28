import type { CesgranrioQuestion } from '../../../types/course';

export const questoes16_4: CesgranrioQuestion[] = [
  {
    id: 'q16_4_1',
    topicTag: 'Firewalls, DMZ e Segurança de Terminais',
    sectionId: 'mod16-sec4',
    difficulty: 'Fácil',
    statement:
      'Uma empresa precisa disponibilizar um portal web e um servidor de e-mail acessíveis a clientes na internet sem expor diretamente os bancos de dados internos da rede corporativa em caso de invasão.\n\nA arquitetura recomendada consiste em posicionar esses servidores públicos em uma rede especial denominada:',
    options: [
      {
        letter: 'A',
        text: 'VLAN de gerência, dedicada exclusivamente ao tráfego de switches.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'VLAN de gerência isola o tráfego administrativo interno de switches e roteadores, não servidores voltados à internet.',
      },
      {
        letter: 'B',
        text: 'Sub-rede de loopback, reservada para diagnósticos locais no host.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Endereços de loopback servem apenas para testes internos da pilha TCP/IP local, não para hospedar serviços externos.',
      },
      {
        letter: 'C',
        text: 'Túnel de console, voltado ao acesso físico fora de banda aos roteadores.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Porta console é usada para administração física direta de equipamentos, sem relação com hospedagem de servidores públicos.',
      },
      {
        letter: 'D',
        text: 'Rede de broadcast global, configurada sem regras de filtragem de borda.',
        distractorTechnique: 'Restrição ou generalização indevida',
        errorExplanation:
          'Servidores públicos exigem segmentação e políticas rigorosas de firewall, nunca exposição irrestrita.',
      },
      {
        letter: 'E',
        text: 'Zona Desmilitarizada (DMZ), isolada por políticas específicas de firewall.',
      },
    ],
    correctLetter: 'E',
    justification:
      'Servidores acessíveis a usuários externos devem residir em uma Zona Desmilitarizada (DMZ), permitindo ao firewall aplicar políticas específicas de acesso e isolar a rede interna confiável.',
  },
  {
    id: 'q16_4_2',
    topicTag: 'Firewalls, DMZ e Segurança de Terminais',
    sectionId: 'mod16-sec4',
    difficulty: 'Média',
    statement:
      'Um analista de segurança avalia diferentes técnicas de filtragem disponíveis em um firewall corporativo para bloquear pacotes externos não solicitados que não pertençam a uma sessão iniciada legitimamente por um host interno.\n\nA técnica de firewall que atende exatamente a esse requisito é:',
    options: [
      {
        letter: 'A',
        text: 'Filtragem de URL, que inspeciona apenas palavras-chave de endereços web.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'Filtragem de URL controla acesso a sites e palavras-chave, sem acompanhar a tabela de estados das conexões TCP/IP.',
      },
      {
        letter: 'B',
        text: 'Inspeção de pacotes com estado (SPI), que valida respostas a sessões internas.',
      },
      {
        letter: 'C',
        text: 'Filtragem de pacotes simples, que avalia apenas cabeçalhos IP e MAC isolados.',
        distractorTechnique: 'Inversão de conceitos irmãos',
        errorExplanation:
          'A filtragem simples (stateless) analisa cada pacote isoladamente por IP ou MAC, sem rastrear se houve solicitação interna prévia.',
      },
      {
        letter: 'D',
        text: 'Filtragem de aplicações, que analisa somente o número de porta sem estado.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Filtragem de aplicações verifica portas e protocolos de aplicação, mas o rastreamento de respostas legítimas a requisições internas é próprio do SPI.',
      },
      {
        letter: 'E',
        text: 'Tradução estática de endereços, que mapeia um IP privado para um público.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'NAT estático realiza tradução de endereços IP e não substitui o controle de estado de sessões de um firewall SPI.',
      },
    ],
    correctLetter: 'B',
    justification:
      'Na Inspeção de Pacotes com Estado (Stateful Packet Inspection — SPI), o firewall verifica se cada pacote recebido corresponde a uma resposta legítima a uma solicitação de um host interno, bloqueando pacotes não solicitados salvo permissão explícita.',
  },
  {
    id: 'q16_4_3',
    topicTag: 'Firewalls, DMZ e Segurança de Terminais',
    sectionId: 'mod16-sec4',
    difficulty: 'Média',
    statement:
      'Antes de colocar em produção um lote de notebooks corporativos que permaneceu estocado por seis meses no almoxarifado, o departamento de TI elaborou um checklist de segurança de terminais e política de senhas.\n\nAssinale a prática **INCORRETA** para esse processo de preparação.',
    options: [
      {
        letter: 'A',
        text: 'Implantar os notebooks com a imagem original de depósito e atualizar patches apenas após seis meses.',
      },
      {
        letter: 'B',
        text: 'Instalar software antivírus atualizado e prevenção contra intrusão baseada em host (HIPS).',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Prática correta de proteção de terminais (endpoint security); o enunciado pede a prática incorreta.',
      },
      {
        letter: 'C',
        text: 'Desativar e desinstalar aplicativos ou serviços desnecessários antes da entrega aos usuários.',
        distractorTechnique: 'Meia-verdade',
        errorExplanation:
          'Prática correta para reduzir a superfície de ataque; o enunciado solicita a alternativa incorreta.',
      },
      {
        letter: 'D',
        text: 'Exigir senhas complexas com pelo menos oito caracteres, preferencialmente dez ou mais.',
        distractorTechnique: 'Troca de unidade ou sinal',
        errorExplanation:
          'A diretriz de comprimento mínimo de 8 caracteres (preferencialmente 10+) está correta; busca-se a incorreta.',
      },
      {
        letter: 'E',
        text: 'Proibir senhas baseadas em datas biográficas, palavras de dicionário ou nomes de parentes.',
        distractorTechnique: 'Extrapolação ou redução textual',
        errorExplanation:
          'Evitar dados previsíveis e suscetíveis a engenharia social é boa prática correta; o comando pede a incorreta.',
      },
    ],
    correctLetter: 'A',
    justification:
      'Dispositivos mantidos estocados em depósito ficam defasados em relação às correções recentes; por isso, é obrigatório atualizar todos os sistemas operacionais e softwares com patches de segurança antes da implantação em produção.',
  },
];
