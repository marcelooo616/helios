import type { LessonSection } from '../../types/course';
import { questoes1_3 } from './questoes/q1_3';

export const secao1_3: LessonSection = {
  id: 'mod1-sec3',
  numero: '1.3',
  titulo: 'Representações e Topologias de Rede',
  tempoLeituraMin: 5,
  palavrasChave: [
    'topologia fisica',
    'topologia logica',
    'nic',
    'porta fisica',
    'interface',
    'ip',
    'rack',
    'troubleshooting',
  ],
  resumoCurto:
    'Termos NIC, porta física e interface, e a distinção direta entre Topologia Física e Topologia Lógica.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Diagramas de rede usam símbolos padronizados para documentar a infraestrutura. Três termos costumam aparecer de forma intercambiável na documentação e em provas: NIC (Placa de Rede), Porta Física e Interface.',
    },
    {
      tipo: 'subtitulo',
      nivel: 2,
      texto: 'Topologia Física vs. Topologia Lógica',
    },
    {
      tipo: 'tabela',
      legenda: 'Diferenças entre Topologia Física e Topologia Lógica',
      cabecalhos: ['Critério', 'Topologia Física', 'Topologia Lógica'],
      linhas: [
        [
          'O que documenta',
          'Localização real dos equipamentos, salas, andares, racks e cabeamento físico.',
          'Endereçamento IP, máscaras, sub-redes, VLANs, interfaces (ex: Gi0/0, Fa0/1) e fluxo lógico dos dados.',
        ],
        [
          'Uso no dia a dia',
          'Manutenção de hardware, cabeamento estruturado e troca de peças no rack.',
          'Troubleshooting de conectividade, roteamento, firewall e configuração remota.',
        ],
      ],
    },
    {
      tipo: 'callout',
      variante: 'concurso',
      titulo: 'Foco em Concurso',
      texto:
        'Este é um dos temas mais cobrados do Módulo 1. Se a questão mencionar IP, máscara, interface ou esquema de roteamento, trata-se de Topologia Lógica. Se mencionar sala, andar, rack ou cabo, é Topologia Física.',
    },
  ],
  practiceQuestions: questoes1_3,
};
