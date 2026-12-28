import type { LessonSection } from '../../types/course';
import { questoes17_3 } from './questoes/q17_3';

export const secao17_3: LessonSection = {
  id: 'mod17-sec3',
  numero: '17.3',
  titulo: 'Escalabilidade para Redes Maiores e Análise de Protocolos',
  tempoLeituraMin: 6,
  palavrasChave: [
    'escalabilidade',
    'documentacao',
    'inventario',
    'orcamento de TI',
    'analise de trafego',
    'Wireshark',
    'linha de base',
    'baseline',
    'Nagios',
  ],
  resumoCurto:
    'Requisitos para escalonar redes pequenas em crescimento, boas práticas de captura com analisadores de protocolos (Wireshark) e criação de linha de base (baseline).',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'O crescimento é um processo natural de muitas pequenas empresas. Para que a rede acompanhe esse avanço sem gargalos críticos nem paradas inesperadas, o técnico de redes precisa planejar a escalabilidade com base em dados concretos sobre a infraestrutura existente e o comportamento real do tráfego.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Os Quatro Pilares para Escalonar uma Rede Pequena',
    },
    {
      tipo: 'tabela',
      legenda: 'Elementos obrigatórios antes de expandir uma rede pequena para um porte maior',
      cabecalhos: ['Elemento', 'Conteúdo Esperado', 'Finalidade no Escalonamento'],
      linhas: [
        [
          'Documentação de rede',
          'Diagramas de topologia física (cabos, racks, portas) e lógica (IPs, VLANs, sub-redes)',
          'Fornece visão exata de onde conectar novos segmentos e equipamentos',
        ],
        [
          'Inventário de dispositivos',
          'Lista atualizada de todos os equipamentos, modelos, portas livres e versões de SO',
          'Permite avaliar o que pode ser reaproveitado ou precisa de upgrade',
        ],
        [
          'Orçamento de TI',
          'Previsão de despesas de TI e compra de equipamentos para o ano fiscal',
          'Viabiliza aquisições planejadas antes de atingir a saturação da rede',
        ],
        [
          'Análise de tráfego',
          'Levantamento documentado de protocolos, aplicativos, serviços e volume de tráfego',
          'Identifica gargalos reais e dimensiona corretamente enlaces e hardware',
        ],
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Análise de Protocolos e Fluxos de Tráfego',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Para saber exatamente quais aplicações e protocolos consomem a largura de banda, o administrador recorre a um analisador de protocolos — como o Wireshark. Essa coleta embasa decisões técnicas de gerenciamento de tráfego, QoS e expansão de capacidade.',
    },
    {
      tipo: 'lista',
      titulo: 'Boas práticas para captura de tráfego representativo',
      itens: [
        {
          rotulo: 'Capturar em horários de pico',
          texto:
            'Realizar as medições nos períodos de maior demanda (geralmente em horário comercial) para enxergar a carga real imposta à rede.',
        },
        {
          rotulo: 'Coletar em diferentes segmentos e equipamentos',
          texto:
            'Executar capturas em múltiplos pontos da topologia para localizar exatamente onde ocorrem gargalos ou onde um equipamento local está sobrecarregado.',
        },
        {
          rotulo: 'Avaliar origem, destino e tipo de tráfego',
          texto:
            'Classificar os fluxos capturados conforme endereços de origem e destino e protocolos predominantes, detectando padrões anômalos ou excesso de tráfego não crítico.',
        },
      ],
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Estabelecimento da Linha de Base (Baseline)',
    },
    {
      tipo: 'paragrafo',
      texto:
        'Uma das ferramentas mais eficazes para monitorar e solucionar problemas de desempenho é estabelecer uma linha de base (baseline) — um retrato documentado do comportamento normal da rede ao longo do tempo. Em uma rede pequena, esse registro pode começar de maneira simples e evoluir para plataformas corporativas dedicadas à medida que a infraestrutura cresce.',
    },
    {
      tipo: 'codigo',
      titulo: 'Exemplo de registro manual de linha de base em arquivo texto',
      linguagem: 'text',
      codigo: `======================================================
LINHA DE BASE DE REDE — FILIAL SUL
Data/Hora: 2026-04-10 10:30 (Horário de Pico)
======================================================
[Teste 1] ping 192.168.10.1 (Gateway Local)
  Pacotes: Enviados = 4, Recebidos = 4, Perdidos = 0 (0% perda)
  Tempo médio: 1 ms

[Teste 2] ping 10.20.0.10 (Servidor ERP Matriz)
  Pacotes: Enviados = 4, Recebidos = 4, Perdidos = 0 (0% perda)
  Tempo médio: 18 ms

[Teste 3] tracert 10.20.0.10
  1    1 ms   192.168.10.1
  2    9 ms   172.16.0.1
  3   18 ms   10.20.0.10`,
      observacao:
        'Salvar saídas datadas de ping, traceroute e comandos show permite comparar o desempenho semanal ou mensalmente e detectar degradação antes de uma parada crítica.',
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'Em redes pequenas, começar uma baseline colando resultados datados de ping e traceroute em arquivos organizados já traz enorme valor diagnóstico. Quando a rede cresce e o gerenciamento fica mais complexo, adote softwares de monitoramento automatizado — como o Nagios — para coletar métricas contínuas, gerar alertas e apoiar a tomada de decisão.',
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Bancas de concurso adoram testar dois detalhes de análise de tráfego: (1) a captura deve ser feita em horários de pico e em múltiplos segmentos da rede (nunca apenas de madrugada ou em um único host); e (2) a baseline serve para comparação histórica periódica (semanal/mensal), não sendo uma foto única arquivada para sempre.',
    },
  ],
  practiceQuestions: questoes17_3,
};
