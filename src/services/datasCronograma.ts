import type { DiaSemanaIndex } from '../types/cronograma';

export const DIAS_SEMANA_CURTOS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'] as const;

const DIAS_SEMANA_TITULO = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'] as const;

const MESES_CURTOS = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
] as const;

const MESES_COMPLETOS = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
] as const;

export function criarDataLocal(iso: string): Date {
  const [ano, mes, dia] = iso.split('-').map(Number);
  return new Date(ano, (mes || 1) - 1, dia || 1);
}

export function formatarIsoData(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

export function obterDataHojeIso(): string {
  return formatarIsoData(new Date());
}

export function adicionarDias(iso: string, dias: number): string {
  const data = criarDataLocal(iso);
  data.setDate(data.getDate() + dias);
  return formatarIsoData(data);
}

export function obterDiaSemana(iso: string): DiaSemanaIndex {
  return criarDataLocal(iso).getDay() as DiaSemanaIndex;
}

export function formatarDataBr(iso: string): string {
  const [ano, mes, dia] = iso.split('-');
  if (!ano || !mes || !dia) return iso;
  return `${dia}/${mes}/${ano}`;
}

export function formatarBadgeDia(iso: string): string {
  const data = criarDataLocal(iso);
  const dia = String(data.getDate()).padStart(2, '0');
  const mes = MESES_CURTOS[data.getMonth()];
  const diaSemana = DIAS_SEMANA_TITULO[data.getDay()];
  return `${dia} ${mes}, ${diaSemana}`;
}

export function formatarMesAno(ano: number, mesIndex: number): string {
  return `${MESES_COMPLETOS[mesIndex]} ${ano}`;
}

export interface CelulaCalendario {
  iso: string;
  diaNumero: number;
  mesAtual: boolean;
}

/**
 * Gera a matriz semanal (DOM a SÁB) completa para exibir o calendário mensal.
 */
export function gerarGradeMensal(ano: number, mesIndex: number): CelulaCalendario[] {
  const primeiroDia = new Date(ano, mesIndex, 1);
  const ultimoDia = new Date(ano, mesIndex + 1, 0);

  const inicioGrade = new Date(primeiroDia);
  inicioGrade.setDate(1 - primeiroDia.getDay());

  const fimGrade = new Date(ultimoDia);
  fimGrade.setDate(ultimoDia.getDate() + (6 - ultimoDia.getDay()));

  const celulas: CelulaCalendario[] = [];
  const cursor = new Date(inicioGrade);

  while (cursor <= fimGrade) {
    celulas.push({
      iso: formatarIsoData(cursor),
      diaNumero: cursor.getDate(),
      mesAtual: cursor.getMonth() === mesIndex,
    });
    cursor.setDate(cursor.getDate() + 1);
  }

  return celulas;
}

export function converterHorarioParaMinutos(hhmm: string): number {
  const [horas, minutos] = hhmm.split(':').map(Number);
  const h = Number.isFinite(horas) ? Math.min(23, Math.max(0, horas)) : 14;
  const m = Number.isFinite(minutos) ? Math.min(59, Math.max(0, minutos)) : 0;
  return h * 60 + m;
}

export function formatarMinutosParaHorario(totalMinutos: number): string {
  const minutosLimitados = ((totalMinutos % 1440) + 1440) % 1440;
  const h = String(Math.floor(minutosLimitados / 60)).padStart(2, '0');
  const m = String(minutosLimitados % 60).padStart(2, '0');
  return `${h}:${m}`;
}
