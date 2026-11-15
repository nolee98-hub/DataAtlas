import type {
  DiscoverPageModel,
} from "@/components/discover/discover-page-model";
import { DiscoverEvalRow } from "@/components/discover/DiscoverEvalRow";

function selectedFilterDetail(
  groups: DiscoverPageModel["instrument"]["filters"]["groups"],
): string | null {
  const checked = groups.flatMap((group) =>
    group.options.filter((option) => option.checked).map((option) => option.label),
  );
  if (checked.length === 0) return null;
  if (checked.length <= 3) return checked.join(", ");
  return `${checked.slice(0, 3).join(", ")} +${checked.length - 3}`;
}

export function DiscoverView({ model }: { model: DiscoverPageModel }) {
  const { instrument, stage } = model;
  const { search, filters } = instrument;
  const selectedDetail = selectedFilterDetail(filters.groups);
  return (
    <div className="workbench">
      <div className="discover-search">
        <p className="instrument-need">{instrument.needLine}</p>
        <form className="instrument-search" action={search.action} method="get">
          <div className="instrument-field">
            <input
              name={search.qName}
              defaultValue={search.q}
              placeholder={search.placeholder}
              aria-label={search.aria}
            />
          </div>
          <button className="search-btn" type="submit">
            {search.submit}
          </button>
          <div className="suggestions">
            <small>{search.tryLabel}</small>
            {search.suggestions.map((suggestion) => (
              <a key={suggestion.label} className="suggestion" href={suggestion.href}>
                {suggestion.label}
              </a>
            ))}
          </div>
        </form>
      </div>

      <form
        className="discover-filters instrument-filters"
        id="discover-filters"
        action={filters.action}
        method="get"
      >
        <input
          type="hidden"
          name={filters.hiddenQueryName}
          defaultValue={filters.hiddenQuery}
        />
        <details className="filter-disclosure">
          <summary>
            <span className="filter-toggle-label">{filters.toggle}</span>
            {selectedDetail ? (
              <span className="filter-toggle-detail">{selectedDetail}</span>
            ) : null}
          </summary>
        </details>
        <div className="filter-panel">
          {filters.groups.map((group) => (
            <fieldset key={group.name}>
              <legend>{group.title}</legend>
              {group.options.map((option) => (
                <label key={option.value} className="filter-option">
                  <input
                    type="checkbox"
                    name={group.name}
                    value={option.value}
                    defaultChecked={option.checked}
                  />
                  {option.label}
                </label>
              ))}
            </fieldset>
          ))}
          <button className="search-btn" type="submit">
            {filters.apply}
          </button>
        </div>
      </form>

      <section className="stage" id="shortlist" aria-labelledby="shortlist-title">
        <h1 id="shortlist-title">{stage.title}</h1>
        <p className="stage-blurb">{stage.blurb}</p>
        <p className="stage-caveat">{stage.caveat}</p>
        <p className="stage-count">
          <strong>{stage.countLabel}</strong> {stage.scope}
          {stage.kind === "shortlist" && stage.capNote ? ` · ${stage.capNote}` : ""}
        </p>
        <p className="stage-trust">{stage.trustNote}</p>
        {stage.kind === "shortlist" ? (
          <div className="board" role="table" aria-label={stage.title}>
            <div className="board-head" role="row">
              <div role="columnheader" className="board-gap" />
              <div role="columnheader" className="board-slot0" />
              {stage.columnHeaders.map((header) => (
                <div role="columnheader" key={header.id}>
                  {header.label}
                </div>
              ))}
            </div>
            {stage.rows.map((row) => (
              <DiscoverEvalRow key={row.id} row={row} />
            ))}
          </div>
        ) : (
          <div className="empty" role="status">
            <strong>{stage.emptyTitle}</strong>
            <div>{stage.emptyBody}</div>
          </div>
        )}
        <p className="footer-note">{stage.footerNote}</p>
      </section>
    </div>
  );
}
