import type { ReactNode } from 'react';

interface TextoEnunciadoProps {
  texto: string;
  className?: string;
}

const REGEX_ITEM_ENUMERADO =
  /^((?:Controle|Item|Requisito|Etapa|Afirmativa)\s+[IVX0-9]+|[IVX]+[.:]?(?=\s*(?:[—–\-:.]|\s))|\(\d+\)|\d+[.)]|[-•])\s*(?:[—–\-:]\s*)?(.*)$/i;

function renderizarNegrito(conteudo: string): ReactNode[] {
  const segmentos = conteudo.split(/(\*\*[^*]+\*\*)/g);

  return segmentos.map((segmento, indice) => {
    if (segmento.startsWith('**') && segmento.endsWith('**') && segmento.length > 4) {
      return (
        <strong
          key={indice}
          className="font-semibold text-[var(--ink)] underline decoration-[var(--accent)] underline-offset-4"
        >
          {segmento.slice(2, -2)}
        </strong>
      );
    }
    return <span key={indice}>{segmento}</span>;
  });
}

interface ItemExtraido {
  rotulo: string;
  corpo: string;
}

function extrairItem(linha: string): ItemExtraido | null {
  const limpa = linha.trim();
  const match = REGEX_ITEM_ENUMERADO.exec(limpa);
  if (!match) {
    return null;
  }

  const rotulo = match[1].trim();
  const corpo = match[2].trim();
  if (!corpo) {
    return null;
  }

  return { rotulo, corpo };
}

/**
 * Renderiza o enunciado da questão com contraste garantido nos modos dark e light.
 */
export function TextoEnunciado({ texto, className = '' }: TextoEnunciadoProps) {
  const blocos = texto
    .split(/\n{2,}/)
    .map((bloco) => bloco.trim())
    .filter(Boolean);

  return (
    <div className={`space-y-3 leading-relaxed text-[var(--ink)] ${className}`}>
      {blocos.map((bloco, idxBloco) => {
        const linhas = bloco
          .split('\n')
          .map((linha) => linha.trim())
          .filter(Boolean);

        const itensExtraidos = linhas.map(extrairItem);
        const todosSaoItens = itensExtraidos.length > 0 && itensExtraidos.every(Boolean);

        if (todosSaoItens) {
          return (
            <ul key={idxBloco} className="space-y-2 py-0.5" role="list">
              {(itensExtraidos as ItemExtraido[]).map((item, idxItem) => (
                <li
                  key={idxItem}
                  className="rounded-[2px] border border-[var(--line)] border-l-2 border-l-[var(--accent)] bg-[var(--bg-2)]/60 px-3.5 py-2.5 text-[13.5px] leading-relaxed text-[var(--ink-2)]"
                >
                  <strong className="mr-2 font-mono font-semibold text-[var(--accent)]">
                    {item.rotulo}
                  </strong>
                  <span>{renderizarNegrito(item.corpo)}</span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idxBloco} className="leading-relaxed">
            {renderizarNegrito(linhas.join(' '))}
          </p>
        );
      })}
    </div>
  );
}
