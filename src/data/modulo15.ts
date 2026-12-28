import type { CourseModule } from '../types/course';
import { secao15_1 } from './modulo15/secao15_1';
import { secao15_2 } from './modulo15/secao15_2';
import { secao15_3 } from './modulo15/secao15_3';
import { secao15_4 } from './modulo15/secao15_4';
import { secao15_5 } from './modulo15/secao15_5';
import { secao15_6 } from './modulo15/secao15_6';
import { simulado15 } from './modulo15/simulado15';

export const modulo15: CourseModule = {
  id: 'modulo-15',
  numero: 15,
  titulo: 'Camada de Aplicação',
  descricao:
    'Funções das camadas de Aplicação, Apresentação e Sessão (OSI vs TCP/IP), modelos cliente-servidor e P2P, protocolos web (HTTP/HTTPS) e de e-mail (SMTP/POP3/IMAP), DNS e nslookup, DHCP (DORA e DHCPv6), transferência de arquivos (FTP/TFTP/SMB) e tabela completa de portas padrão.',
  secoes: [secao15_1, secao15_2, secao15_3, secao15_4, secao15_5, secao15_6],
  finalExam: simulado15,
};
