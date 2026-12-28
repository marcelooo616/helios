import type { LessonSection } from '../../types/course';
import { questoes2_5 } from './questoes/q2_5';

export const secao2_5: LessonSection = {
  id: 'mod2-sec5',
  numero: '2.5',
  titulo: 'Verificação e Salvamento de Configurações',
  tempoLeituraMin: 4,
  palavrasChave: [
    'running-config',
    'startup-config',
    'ram',
    'nvram',
    'show running-config',
    'copy running-config startup-config',
    'write',
    'do write',
  ],
  resumoCurto:
    'Diferença entre running-config (RAM) e startup-config, verificação com show running-config e salvamento com copy ou do write.',
  blocos: [
    {
      tipo: 'paragrafo',
      texto:
        'As alterações feitas na CLI ficam na configuração em execução (running-config) na memória RAM; se o equipamento reiniciar sem salvar, tudo é perdido.',
    },
    {
      tipo: 'codigo',
      titulo: 'Verificar a configuração ativa (e conferir se as senhas estão criptografadas)',
      linguagem: 'Cisco CLI',
      codigo: `S1-Andar1# show running-config`,
    },
    {
      tipo: 'lista',
      titulo: 'Salvar na configuração de inicialização (startup-config)',
      itens: [
        {
          rotulo: 'No modo privilegiado',
          texto: 'copy running-config startup-config (ou write).',
        },
        {
          rotulo: 'De dentro de um submodo de configuração',
          texto: 'do write.',
        },
      ],
    },
  ],
  practiceQuestions: questoes2_5,
};
