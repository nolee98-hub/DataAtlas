import Link from "next/link";
import type { DiscoverRow, EvalTone } from "@/components/discover/discover-page-model";

function toneClass(tone: EvalTone) {
  if (tone === "warn") return "eval-warn";
  if (tone === "ok") return "eval-ok";
  return undefined;
}

function accessClass(tone: DiscoverRow["accessTone"]) {
  if (tone === "open") return "tag green";
  if (tone === "commercial") return "tag gold";
  return "tag";
}

export function DiscoverEvalRow({ row }: { row: DiscoverRow }) {
  const [slot0, ...aligned] = row.cells;
  return (
    <Link className="ledger-row" role="row" href={row.href}>
      <span className="sr-only">{row.evalAria}</span>
      <div className="identity" role="cell">
        <div className="identity-head">
          <span className="api-icon" aria-hidden="true">
            {row.icon}
          </span>
          <div className="identity-copy">
            <div className="api-title">
              <h2>{row.name}</h2>
              <span className={`sample-tag mark-${row.mark}`}>{row.truthLabel}</span>
            </div>
            <p className="api-desc">{row.use}</p>
          </div>
        </div>
        <div className="meta">
          <span className="tag">{row.country}</span>
          <span className="tag">{row.category}</span>
          <span className={accessClass(row.accessTone)}>{row.accessLabel}</span>
        </div>
      </div>
      <div className="cell cell-slot0" role="cell">
        <span className="eval-k">{slot0.label}</span>
        <b className={toneClass(slot0.tone)}>{slot0.value}</b>
      </div>
      {aligned.map((cell) => (
        <div className={`cell cell-${cell.id}`} role="cell" key={cell.id}>
          <span className="eval-k eval-k-shared">{cell.label}</span>
          <b className={toneClass(cell.tone)}>{cell.value}</b>
        </div>
      ))}
      <div className="row-tail">
        {row.extras.length > 0 ? (
          <ul className="extras">
            {row.extras.map((extra) => (
              <li key={extra.id}>
                <span className="eval-k">{extra.label}</span>
                <b className={toneClass(extra.tone)}>{extra.value}</b>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="provider">
          <span>{row.provider}</span>
          <span>{row.id}</span>
        </p>
      </div>
    </Link>
  );
}
