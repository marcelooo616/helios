import type { ContentBlock } from '../types/course';
import { BlocoCodigo } from './BlocoCodigo';
import { BlocoDiagrama } from './BlocoDiagrama';
import { CaixaDestaque } from './CaixaDestaque';
import { TabelaComparativa } from './TabelaComparativa';

interface RenderizadorBlocosProps {
  blocos: ContentBlock[];
}

/**
 * Converte blocos de conteúdo em elementos editoriais com contraste garantido nos modos dark e light.
 */
export function RenderizadorBlocos({ blocos }: RenderizadorBlocosProps) {
  return (
    <div className="max-w-none text-[var(--ink-2)]">
      {blocos.map((bloco, indice) => {
        switch (bloco.tipo) {
          case 'subtitulo':
            if (bloco.nivel === 3) {
              return (
                <h3
                  key={indice}
                  className="galaxy-display mt-8 mb-3 text-2xl font-medium tracking-tight text-[var(--ink)]"
                >
                  {bloco.texto}
                </h3>
              );
            }
            return (
              <h2
                key={indice}
                className="galaxy-display mt-10 mb-4 border-b border-[var(--line)] pb-2 text-2xl font-medium tracking-tight text-[var(--ink)] sm:text-3xl"
              >
                {bloco.texto}
              </h2>
            );

          case 'paragrafo':
            return (
              <p key={indice} className="my-4 text-[15px] leading-[1.8] text-[var(--ink-2)]">
                {bloco.texto}
              </p>
            );

          case 'lista': {
            const TagLista = bloco.ordenada ? 'ol' : 'ul';
            return (
              <div key={indice} className="my-5">
                {bloco.titulo && (
                  <p className="mb-2.5 text-sm font-semibold text-[var(--ink)]">{bloco.titulo}</p>
                )}
                <TagLista
                  className={`space-y-2.5 pl-5 text-[15px] text-[var(--ink-2)] ${
                    bloco.ordenada ? 'list-decimal' : 'list-disc'
                  }`}
                >
                  {bloco.itens.map((item, idxItem) => (
                    <li key={idxItem} className="leading-[1.72] marker:text-[var(--accent)]">
                      {item.rotulo && (
                        <strong className="font-semibold text-[var(--ink)]">{item.rotulo}: </strong>
                      )}
                      <span>{item.texto}</span>
                    </li>
                  ))}
                </TagLista>
              </div>
            );
          }

          case 'tabela':
            return (
              <TabelaComparativa
                key={indice}
                legenda={bloco.legenda}
                cabecalhos={bloco.cabecalhos}
                linhas={bloco.linhas}
              />
            );

          case 'codigo':
            return (
              <BlocoCodigo
                key={indice}
                titulo={bloco.titulo}
                linguagem={bloco.linguagem}
                codigo={bloco.codigo}
                observacao={bloco.observacao}
              />
            );

          case 'callout':
            return (
              <CaixaDestaque
                key={indice}
                variante={bloco.variante}
                titulo={bloco.titulo}
                texto={bloco.texto}
                itens={bloco.itens}
              />
            );

          case 'diagrama':
            return (
              <BlocoDiagrama
                key={indice}
                diagramaId={bloco.diagramaId}
                titulo={bloco.titulo}
                legenda={bloco.legenda}
              />
            );
        }
      })}
    </div>
  );
}
