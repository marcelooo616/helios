import type { CourseModule } from '../types/course';
import { secao6_1 } from './modulo06/secao6_1';
import { secao6_2 } from './modulo06/secao6_2';
import { secao6_3 } from './modulo06/secao6_3';
import { secao6_4 } from './modulo06/secao6_4';
import { secao6_5 } from './modulo06/secao6_5';
import { simulado6 } from './modulo06/simulado6';

export const modulo06: CourseModule = {
  id: 'modulo-06',
  numero: 6,
  titulo: 'Camada de Link de Dados',
  descricao:
    'Finalidade da Camada 2 e subcamadas LLC e MAC (IEEE 802), topologias física e lógica em WANs e LANs, modos half-duplex e full-duplex, controle de acesso ao meio (CSMA/CD, CSMA/CA e determinístico), formato do quadro e encaminhamento salto a salto.',
  secoes: [secao6_1, secao6_2, secao6_3, secao6_4, secao6_5],
  finalExam: simulado6,
};
