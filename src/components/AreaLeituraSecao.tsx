import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import type { CourseModule, LessonSection } from '../types/course';
import { extrairConteudoTextualSecao } from '../services/avaliadorAnotacao';
import { alternarAulaFavorita, estaFavoritada } from '../services/engajamentoUsuario';
import { BlocoAnotacoesSecao } from './BlocoAnotacoesSecao';
import { BotaoConclusao } from './BotaoConclusao';
import { QuizEngine } from './QuizEngine';
import { RenderizadorBlocos } from './RenderizadorBlocos';

interface AreaLeituraSecaoProps {
  courseId: string;
  moduloId: string;
  moduloNumero: number;
  moduloTitulo: string;
  secao: LessonSection;
  moduloAtivo: CourseModule | null;
  concluida: boolean;
  aoConcluirQuiz: () => void;
  aoAlternarConclusao: () => void;
  aoRevisarSecao: (secaoId: string) => void;
  aoNotificar?: (tipo: 'sucesso' | 'erro' | 'info', titulo: string, descricao?: string) => void;
  aoAbrirConfiguracoesIA?: () => void;
}

/**
 * Área central de leitura limpa no padrão Galaxy com favoritar aula e anotações pessoais.
 */
export function AreaLeituraSecao({
  courseId,
  moduloId,
  moduloNumero,
  moduloTitulo,
  secao,
  moduloAtivo,
  concluida,
  aoConcluirQuiz,
  aoAlternarConclusao,
  aoRevisarSecao,
  aoNotificar,
  aoAbrirConfiguracoesIA,
}: AreaLeituraSecaoProps) {
  const [favorita, setFavorita] = useState(() => estaFavoritada(courseId, secao.id));

  useEffect(() => {
    setFavorita(estaFavoritada(courseId, secao.id));
  }, [courseId, secao.id]);

  const alternarFavorito = () => {
    const novoEstado = alternarAulaFavorita({
      courseId,
      secaoId: secao.id,
      moduloNumero,
      secaoNumero: secao.numero,
      titulo: secao.titulo,
    });
    setFavorita(novoEstado);
    aoNotificar?.(
      'info',
      novoEstado ? 'Aula salva nos seus favoritos.' : 'Aula removida dos favoritos.'
    );
  };

  return (
    <article aria-labelledby="titulo-secao" className="galaxy-fade-up">
      <header className="mb-10 border-b border-[var(--line)] pb-7">
        <div className="galaxy-plate mb-5">
          <span className="rn text-base">{secao.numero}</span>
          <span className="rule" />
          <span className="galaxy-mono text-[var(--ink-3)]">{moduloTitulo}</span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1
            id="titulo-secao"
            className="galaxy-display flex-1 text-3xl font-light leading-[1.06] text-[var(--ink)] sm:text-5xl"
          >
            {secao.titulo}
          </h1>

          <button
            type="button"
            onClick={alternarFavorito}
            aria-pressed={favorita}
            className={`galaxy-btn-ghost shrink-0 px-3.5 py-1.5 text-xs ${
              favorita ? 'border-[var(--accent)] text-[var(--accent)]' : ''
            }`}
          >
            <Bookmark
              className={`h-3.5 w-3.5 ${favorita ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>{favorita ? 'Salva' : 'Salvar aula'}</span>
          </button>
        </div>

        <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.75] text-[var(--ink-2)]">
          {secao.resumoCurto}
        </p>
      </header>

      <RenderizadorBlocos blocos={secao.blocos} />

      <BlocoAnotacoesSecao
        courseId={courseId}
        secaoId={secao.id}
        secaoNumero={secao.numero}
        secaoTitulo={secao.titulo}
        conteudoSecao={extrairConteudoTextualSecao(secao.resumoCurto, secao.blocos)}
        aoNotificar={aoNotificar}
        aoAbrirConfiguracoesIA={aoAbrirConfiguracoesIA}
      />

      <QuizEngine
        courseId={courseId}
        quizId={`${secao.id}-fixacao`}
        modo="fixacao"
        titulo={`Fixação do Tópico ${secao.numero}`}
        subtitulo="Questões inéditas no padrão Cesgranrio para validar a compreensão imediata deste tópico."
        moduloId={moduloId}
        secaoId={secao.id}
        questoes={secao.practiceQuestions ?? []}
        secoesModulo={moduloAtivo?.secoes ?? []}
        aoConcluirEnvio={aoConcluirQuiz}
        aoRevisarSecao={aoRevisarSecao}
      />

      <BotaoConclusao concluida={concluida} aoAlternar={aoAlternarConclusao} />
    </article>
  );
}
