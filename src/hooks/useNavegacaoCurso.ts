import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CourseModule, ItemNavegacao, LessonSection } from '../types/course';
import {
  carregarProgressoCurso,
  registrarAcessoCurso,
} from '../services/armazenamentoProgresso';

export interface ModuloFiltrado {
  modulo: CourseModule;
  secoesVisiveis: LessonSection[];
  exibirSimulado: boolean;
}

function normalizarTexto(valor: string): string {
  return valor
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function obterIdSimulado(moduloId: string): string {
  return `${moduloId}-simulado`;
}

/**
 * Gerencia a trilha linear de leitura (Anterior/Próximo), busca rápida
 * e persistência do último item acessado para o curso ativo.
 */
export function useNavegacaoCurso(courseId: string, modulos: CourseModule[]) {
  const [termoBusca, setTermoBusca] = useState('');

  const trilhaLinear = useMemo<ItemNavegacao[]>(() => {
    const itens: ItemNavegacao[] = [];

    for (const modulo of modulos) {
      for (const secao of modulo.secoes) {
        itens.push({
          tipo: 'secao',
          id: secao.id,
          moduloId: modulo.id,
          moduloNumero: modulo.numero,
          moduloTitulo: modulo.titulo,
          rotuloCurto: `${secao.numero} ${secao.titulo}`,
          secao,
        });
      }

      itens.push({
        tipo: 'simulado',
        id: obterIdSimulado(modulo.id),
        moduloId: modulo.id,
        moduloNumero: modulo.numero,
        moduloTitulo: modulo.titulo,
        rotuloCurto: `Simulado Final do Módulo ${modulo.numero}`,
        modulo,
      });
    }

    return itens;
  }, [modulos]);

  const resolverItemInicial = useCallback(
    (idCurso: string, trilha: ItemNavegacao[]) => {
      const salvo = carregarProgressoCurso(idCurso).itemAtivoId;
      if (salvo && trilha.some((item) => item.id === salvo)) return salvo;
      return trilha[0]?.id ?? '';
    },
    []
  );

  const [itemAtivoId, setItemAtivoId] = useState<string>(() =>
    resolverItemInicial(courseId, trilhaLinear)
  );

  useEffect(() => {
    setTermoBusca('');
    setItemAtivoId((atual) => {
      if (trilhaLinear.some((item) => item.id === atual)) return atual;
      return resolverItemInicial(courseId, trilhaLinear);
    });
  }, [courseId, trilhaLinear, resolverItemInicial]);

  const indiceAtivo = useMemo(() => {
    const idx = trilhaLinear.findIndex((item) => item.id === itemAtivoId);
    return idx >= 0 ? idx : 0;
  }, [trilhaLinear, itemAtivoId]);

  const itemAtivo = trilhaLinear[indiceAtivo] ?? null;
  const itemAnterior = indiceAtivo > 0 ? trilhaLinear[indiceAtivo - 1] : null;
  const itemProximo =
    indiceAtivo < trilhaLinear.length - 1 ? trilhaLinear[indiceAtivo + 1] : null;

  const selecionarItem = useCallback(
    (id: string) => {
      setItemAtivoId(id);
      registrarAcessoCurso(courseId, id);
    },
    [courseId]
  );

  const irParaAnterior = useCallback(() => {
    if (itemAnterior) selecionarItem(itemAnterior.id);
  }, [itemAnterior, selecionarItem]);

  const irParaProximo = useCallback(() => {
    if (itemProximo) selecionarItem(itemProximo.id);
  }, [itemProximo, selecionarItem]);

  const modulosFiltrados = useMemo<ModuloFiltrado[]>(() => {
    const consulta = normalizarTexto(termoBusca);
    if (!consulta) {
      return modulos.map((modulo) => ({
        modulo,
        secoesVisiveis: modulo.secoes,
        exibirSimulado: true,
      }));
    }

    const resultado: ModuloFiltrado[] = [];
    for (const modulo of modulos) {
      const tituloModuloNorm = normalizarTexto(`modulo ${modulo.numero} ${modulo.titulo}`);
      const moduloCorresponde = tituloModuloNorm.includes(consulta);

      const secoesCorrespondentes = modulo.secoes.filter((secao) => {
        const textoSecao = normalizarTexto(
          `${secao.numero} ${secao.titulo} ${secao.resumoCurto} ${secao.palavrasChave.join(' ')}`
        );
        return textoSecao.includes(consulta);
      });

      const simuladoCorresponde = normalizarTexto(
        'simulado final quiz questoes cesgranrio petrobras'
      ).includes(consulta);

      if (moduloCorresponde) {
        resultado.push({ modulo, secoesVisiveis: modulo.secoes, exibirSimulado: true });
      } else if (secoesCorrespondentes.length > 0 || simuladoCorresponde) {
        resultado.push({
          modulo,
          secoesVisiveis: secoesCorrespondentes,
          exibirSimulado: simuladoCorresponde,
        });
      }
    }
    return resultado;
  }, [modulos, termoBusca]);

  return {
    termoBusca,
    setTermoBusca,
    modulosFiltrados,
    itemAtivo,
    itemAnterior,
    itemProximo,
    selecionarItem,
    irParaAnterior,
    irParaProximo,
  };
}
