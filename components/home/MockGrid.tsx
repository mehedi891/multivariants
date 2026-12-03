import type { HomeContent } from "@/i18n/content";

const SWATCHES = ["pink", "red", "brown"] as const;

/**
 * The static colour × size order grid shown in the hero window and on the
 * bulk order card: every cell holds 10 units; Red XL is running low.
 */
export default function MockGrid({
  grid,
  tableClass,
  qtyClass,
}: {
  grid: HomeContent["grid"];
  tableClass: "mt" | "bulk-grid";
  qtyClass: "q" | "qty";
}) {
  return (
    <table className={tableClass}>
      <thead>
        <tr>
          <th>{grid.colour}</th>
          {grid.sizes.map((s) => (
            <th key={s}>{s}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {grid.rows.map((row, r) => (
          <tr key={row}>
            <th>
              <span className={`ph ph-${SWATCHES[r]}`} />
              {row}
            </th>
            {grid.sizes.map((s, c) => {
              const low = r === 1 && c === 3;
              return (
                <td key={s}>
                  <span className={qtyClass}>
                    <span>−</span>
                    <span>10</span>
                    <span>+</span>
                  </span>
                  <small className={low ? "low" : undefined}>{low ? grid.low : grid.inStock}</small>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
