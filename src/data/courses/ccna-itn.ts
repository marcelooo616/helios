import type { Course } from '../../types/course';
import { modulosCurso } from '../index';

/**
 * Primeiro curso oficial da plataforma, encapsulando integralmente
 * os 17 módulos teóricos e simulados do CCNA ITN sem perda de dados.
 */
export const cursoCcnaItn: Course = {
  id: 'ccna-itn',
  title: 'CCNA: Introdução às Redes (ITN)',
  subtitle:
    'Fundamentos de redes, Cisco IOS, modelos OSI e TCP/IP, sub-redes IPv4/IPv6, roteamento, transporte, aplicação e segurança com foco em concursos.',
  category: 'Redes & Infraestrutura',
  tags: ['CCNA', 'CESGRANRIO', 'ÊNFASE 5'],
  accentColor: 'violet',
  coverImage: '/images/capa-ccna-itn.svg',
  modules: modulosCurso,
  labs: [],
};
