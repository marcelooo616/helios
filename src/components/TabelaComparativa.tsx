interface TabelaComparativaProps {
  legenda?: string;
  cabecalhos: string[];
  linhas: string[][];
}

/**
 * Tabela comparativa adaptada aos modos dark e light no padrão Galaxy.
 */
export function TabelaComparativa({ legenda, cabecalhos, linhas }: TabelaComparativaProps) {
  return (
    <figure className="galaxy-card my-6 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--line-2)] bg-[var(--bg-2)]/70">
              {cabecalhos.map((cabecalho, idx) => (
                <th key={idx} scope="col" className="galaxy-mono px-4 py-3 text-[var(--ink-3)]">
                  {cabecalho}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--line)]">
            {linhas.map((linha, idxLinha) => (
              <tr key={idxLinha} className="galaxy-row">
                {linha.map((celula, idxCelula) => (
                  <td
                    key={idxCelula}
                    className={`px-4 py-3 align-top leading-relaxed ${
                      idxCelula === 0 ? 'font-medium text-[var(--ink)]' : 'text-[var(--ink-2)]'
                    }`}
                  >
                    {celula}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {legenda && (
        <figcaption className="border-t border-[var(--line)] bg-[var(--bg-2)]/50 px-4 py-2.5 text-xs text-[var(--ink-3)]">
          {legenda}
        </figcaption>
      )}
    </figure>
  );
}
