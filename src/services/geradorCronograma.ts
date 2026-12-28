import type { Course } from '../types/course';
import type {
  AtividadeCronograma,
  ConfiguracaoRotina,
  CronogramaSalvo,
  DiaSemanaIndex,
} from '../types/cronograma';
import {
  adicionarDias,
  converterHorarioParaMinutos,
  formatarMinutosParaHorario,
  obterDataHojeIso,
  obterDiaSemana,
} from './datasCronograma';
import { coletarTarefasPendentes, type TarefaPendente } from './tarefasCronograma';

export {
  carregarCronogramaSalvo,
  criarConfiguracaoPadrao,
  salvarCronograma,
} from './armazenamentoCronograma';

function obterLimiteMinutosDia(config: ConfiguracaoRotina, diaSemana: DiaSemanaIndex): number {
  const horas =
    config.modoHoras === 'unico'
      ? config.horasUnicasPorDia
      : config.horasPorDiaSemana[diaSemana] ?? config.horasUnicasPorDia;
  return Math.max(15, Math.round(horas * 60));
}

function distribuirTarefas(
  tarefas: TarefaPendente[],
  config: ConfiguracaoRotina,
  dataBase: string,
  minutosJaUsadosNaDataBase = 0
): AtividadeCronograma[] {
  if (tarefas.length === 0 || config.diasAtivos.length === 0) return [];

  const diasSet = new Set<DiaSemanaIndex>(config.diasAtivos);
  const horaBaseMin = converterHorarioParaMinutos(config.horarioInicio);
  const alocadas: AtividadeCronograma[] = [];

  let dataAtual = dataBase;
  let indiceTarefa = 0;
  let iteracoes = 0;

  while (indiceTarefa < tarefas.length && iteracoes < 1825) {
    iteracoes += 1;
    const diaSemana = obterDiaSemana(dataAtual);

    if (!diasSet.has(diaSemana)) {
      dataAtual = adicionarDias(dataAtual, 1);
      continue;
    }

    const limiteDia = obterLimiteMinutosDia(config, diaSemana);
    let usadosNoDia = dataAtual === dataBase ? minutosJaUsadosNaDataBase : 0;
    let alocouNesteDia = false;

    while (indiceTarefa < tarefas.length) {
      const tarefa = tarefas[indiceTarefa];
      const inicioMin = horaBaseMin + usadosNoDia + (usadosNoDia > 0 ? 1 : 0);
      const fimMin = inicioMin + tarefa.duracaoMin;
      const cabeNoDia = usadosNoDia + tarefa.duracaoMin <= limiteDia;

      if (!cabeNoDia && alocouNesteDia) break;
      if (!cabeNoDia && usadosNoDia > 0 && dataAtual === dataBase) break;

      alocadas.push({
        ...tarefa,
        data: dataAtual,
        horaInicio: formatarMinutosParaHorario(inicioMin),
        horaFim: formatarMinutosParaHorario(fimMin),
      });

      usadosNoDia += tarefa.duracaoMin + (usadosNoDia > 0 ? 1 : 0);
      alocouNesteDia = true;
      indiceTarefa += 1;
    }

    dataAtual = adicionarDias(dataAtual, 1);
  }

  return alocadas;
}

export function gerarCronograma(
  config: ConfiguracaoRotina,
  cursos: Course[],
  estaConcluida: (courseId: string, secaoId: string) => boolean,
  simuladoConcluido: (courseId: string, moduloId: string) => boolean
): CronogramaSalvo {
  const tarefas = coletarTarefasPendentes(config, cursos, estaConcluida, simuladoConcluido);
  const atividades = distribuirTarefas(tarefas, config, config.dataInicio);
  const agora = new Date().toISOString();

  return {
    configuracao: config,
    atividades,
    dataFinalizacaoPrevista:
      atividades.length > 0 ? atividades[atividades.length - 1].data : null,
    criadoEmIso: agora,
    atualizadoEmIso: agora,
  };
}

export function recalcularAtrasados(
  atual: CronogramaSalvo,
  cursos: Course[],
  estaConcluida: (courseId: string, secaoId: string) => boolean,
  simuladoConcluido: (courseId: string, moduloId: string) => boolean
): CronogramaSalvo {
  const hoje = obterDataHojeIso();
  const estaAtividadeConcluida = (item: AtividadeCronograma) => {
    const cid = item.courseId ?? 'ccna-itn';
    return item.tipo === 'secao'
      ? Boolean(item.secaoId && estaConcluida(cid, item.secaoId))
      : simuladoConcluido(cid, item.moduloId);
  };

  const preservadasConcluidas = atual.atividades.filter(estaAtividadeConcluida);
  const minutosHojeConcluidos = preservadasConcluidas
    .filter((item) => item.data === hoje)
    .reduce((acc, item) => acc + item.duracaoMin, 0);

  const pendentes = coletarTarefasPendentes(
    atual.configuracao,
    cursos,
    estaConcluida,
    simuladoConcluido
  );

  const realocadas = distribuirTarefas(pendentes, atual.configuracao, hoje, minutosHojeConcluidos);
  const todas = [...preservadasConcluidas, ...realocadas].sort((a, b) =>
    a.data !== b.data ? a.data.localeCompare(b.data) : a.horaInicio.localeCompare(b.horaInicio)
  );

  return {
    ...atual,
    atividades: todas,
    dataFinalizacaoPrevista: todas.length > 0 ? todas[todas.length - 1].data : null,
    atualizadoEmIso: new Date().toISOString(),
  };
}
