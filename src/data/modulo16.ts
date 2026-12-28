import type { CourseModule } from '../types/course';
import { secao16_1 } from './modulo16/secao16_1';
import { secao16_2 } from './modulo16/secao16_2';
import { secao16_3 } from './modulo16/secao16_3';
import { secao16_4 } from './modulo16/secao16_4';
import { secao16_5 } from './modulo16/secao16_5';
import { simulado16 } from './modulo16/simulado16';

export const modulo16: CourseModule = {
  id: 'modulo-16',
  numero: 16,
  titulo: 'Fundamentos de Segurança de Rede',
  descricao:
    'Ameaças, vulnerabilidades e segurança física, malware e ataques à rede (reconhecimento, acesso e DoS/DDoS), mitigação em defesa em profundidade, arquitetura AAA, firewalls, DMZ, segurança de terminais e hardening de dispositivos Cisco IOS com SSH.',
  secoes: [secao16_1, secao16_2, secao16_3, secao16_4, secao16_5],
  finalExam: simulado16,
};
