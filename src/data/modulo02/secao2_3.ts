import type { LessonSection } from '../../types/course';
import { questoes2_3 } from './questoes/q2_3';

export const secao2_3: LessonSection = {
  id: 'mod2-sec3',
  numero: '2.3',
  titulo: 'Estrutura de Comandos e Sintaxe',
  tempoLeituraMin: 4,
  palavrasChave: [
    'sintaxe',
    'palavra-chave',
    'argumento',
    'show ip protocols',
    'ping',
    'traceroute',
    'abreviacao',
    'conf t',
  ],
  resumoCurto:
    'Anatomia dos comandos no Cisco IOS (palavra-chave vs. argumento) e uso de abreviações únicas na CLI.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'Um comando no Cisco IOS segue sempre a estrutura: Prompt + Comando + Espaço + Palavra-chave ou Argumento.',
    },
    {
      tipo: 'lista',
      itens: [
        {
          rotulo: 'Palavra-chave',
          texto:
            'Parâmetro fixo definido pelo sistema operacional (ex: em show ip protocols, ip e protocols são palavras-chave).',
        },
        {
          rotulo: 'Argumento',
          texto:
            'Valor variável definido pelo administrador (ex: o IP de destino em ping 10.10.10.5 ou traceroute 192.168.254.254).',
        },
      ],
    },
    {
      tipo: 'callout',
      variante: 'conceito',
      titulo: 'Na Prática',
      texto:
        'O IOS aceita abreviações desde que os caracteres digitados identifiquem um comando de forma única — por exemplo, configure terminal pode ser digitado apenas como conf t.',
    },
  ],
  practiceQuestions: questoes2_3,
};
