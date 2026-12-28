import type { LessonSection } from '../../types/course';
import { questoes16_1 } from './questoes/q16_1';

export const secao16_1: LessonSection = {
  id: 'mod16-sec1',
  numero: '16.1',
  titulo: 'Ameaças, Vulnerabilidades e Segurança Física',
  tempoLeituraMin: 7,
  palavrasChave: [
    'ameacas de seguranca',
    'agentes de ameaca',
    'vulnerabilidades',
    'seguranca fisica',
    'drp',
    'esd',
    'politica de seguranca',
    'interrupcao de servico',
  ],
  resumoCurto:
    'Classificação dos quatro tipos de ameaças após intrusão, as três categorias de vulnerabilidades (tecnológica, configuração e política) e as quatro classes de ameaças físicas em infraestruturas de rede.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Ataques a redes corporativas podem ser devastadores, gerando perdas financeiras expressivas, indisponibilidade operacional e comprometimento de ativos estratégicos. Os invasores — denominados agentes de ameaça (threat actors) — exploram falhas em software, ataques de hardware ou credenciais fracas para obter acesso indevido à infraestrutura e atingir dados sensíveis.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Quatro Tipos Principais de Ameaças após Acesso Indevido',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Uma vez que um agente de ameaça consegue penetrar no perímetro lógico ou físico da rede corporativa, quatro categorias principais de impacto podem se materializar:',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Roubo de informações',
          texto:
            'Invasão de servidores ou bancos de dados para exfiltrar propriedade intelectual, segredos industriais, contratos ou registros confidenciais.',
        },
        {
          rotulo: 'Perda e manipulação de dados',
          texto:
            'Alteração indevida ou destruição deliberada de registros armazenados, comprometendo a integridade de sistemas financeiros, logs de auditoria ou arquivos operacionais.',
        },
        {
          rotulo: 'Roubo de identidade',
          texto:
            'Forma específica de roubo de informações voltada à coleta de dados pessoais ou credenciais para se passar por usuários legítimos e obter privilégios ou ganhos ilícitos.',
        },
        {
          rotulo: 'Interrupção de serviço (DoS)',
          texto:
            'Impedimento do acesso de usuários autorizados a aplicações, bancos de dados ou enlaces de comunicação, degradando ou paralisando a disponibilidade da rede.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'As Três Categorias de Vulnerabilidades',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Vulnerabilidade é o grau de fragilidade intrínseco a uma rede, protocolo, sistema ou processo que pode ser explorado por uma ameaça. No modelo de segurança de redes do CCNA, as vulnerabilidades dividem-se em três grupos complementares:',
    },
    {
      tipo: 'tabela',
      legenda: 'Classificação das principais vulnerabilidades em ambientes corporativos',
      cabecalhos: ['Categoria', 'Origem da Fragilidade', 'Exemplos Típicos'],
      linhas: [
        [
          'Tecnológica',
          'Falhas inerentes à arquitetura de protocolos, sistemas operacionais ou equipamentos de rede',
          'Fraquezas do conjunto TCP/IP (como HTTP, FTP e SNMP sem criptografia), bugs de kernel ou deficiências em firmwares de roteadores e switches',
        ],
        [
          'Configuração',
          'Erros humanos na implantação ou manutenção de credenciais, serviços e parâmetros',
          'Contas de usuário não seguras, senhas fáceis de adivinhar, configurações padrão de fábrica mantidas em produção e serviços de internet mal configurados',
        ],
        [
          'Política de Segurança',
          'Ausência ou descumprimento de normas formais de governança e continuidade',
          'Falta de política escrita, ausência de continuidade na autenticação, controles de acesso lógicos não aplicados, alterações de hardware/software fora da política e inexistência de Plano de Recuperação de Desastres (DRP)',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Um Plano de Recuperação de Desastres (DRP — Disaster Recovery Plan) deve ser formalmente documentado e testado periodicamente. Mesmo com firewalls modernos, a ausência de um DRP configura vulnerabilidade de política de segurança, pois impede a restauração ordenada dos serviços de rede após falhas graves ou incidentes de ransomware.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Segurança Física e as Quatro Classes de Ameaças Físicas',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Nenhuma camada lógica de criptografia ou autenticação compensa a perda de controle físico sobre racks, salas de telecomunicações e data centers. Se um agente de ameaça comprometer fisicamente o equipamento, ele pode desligar enlaces, roubar mídias ou executar recuperação de senha via porta console, negando o serviço à rede inteira.',
    },
    {
      tipo: 'tabela',
      legenda: 'Classes de ameaças físicas em infraestruturas de rede',
      cabecalhos: ['Classe de Ameaça', 'Escopo de Risco', 'Exemplos Operacionais'],
      linhas: [
        [
          'Hardware',
          'Danos físicos diretos ou furto de ativos de infraestrutura',
          'Dano físico a servidores, roteadores, switches, estações de trabalho ou rompimento de cabeamento estruturado',
        ],
        [
          'Ambiental',
          'Condições climáticas inadequadas na sala de equipamentos',
          'Calor excessivo, frio extremo, umidade elevada (condensação/corrosão) ou ambiente excessivamente seco (acúmulo de estática)',
        ],
        [
          'Elétrica',
          'Instabilidades ou falhas no fornecimento de energia',
          'Picos de tensão (surtos), subtensão/quedas momentâneas, energia mal dimensionada ou perda total de energia (blecaute)',
        ],
        [
          'Manutenção',
          'Práticas operacionais inadequadas durante intervenções técnicas',
          'Descarga eletrostática (ESD) ao manusear placas sem aterramento, falta de peças críticas de reposição, cabeamento incorreto e rotulagem/identificação inadequada',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Questões da Cesgranrio frequentemente testam a classificação exata entre vulnerabilidades e ameaças físicas. Atenção a dois pontos clássicos: (1) manter senhas padrão de fábrica é vulnerabilidade de configuração, não tecnológica; (2) descarga eletrostática (ESD), falta de peças de reposição e cabeamento mal identificado são classificados como ameaças físicas de manutenção — não elétricas nem de hardware.',
    },
  ],
  practiceQuestions: questoes16_1,
};
