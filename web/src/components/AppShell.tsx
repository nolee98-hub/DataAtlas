import Link from "next/link";
import type { ReactNode } from "react";

export function AppShell({
  children,
  crumb = "Discover data",
}: {
  children: ReactNode;
  crumb?: string;
}) {
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">K</div>
          <div>
            <div className="brand-name">KnowTheShape</div>
            <div className="brand-sub">Access evaluation</div>
          </div>
        </div>
        <div>
          <div className="nav-label">Workspace</div>
          <nav className="nav">
            <Link className="active" href="/">
              <span className="ico">⌕</span>
              <span>Discover data</span>
            </Link>
          </nav>
        </div>
        <div>
          <div className="nav-label">MVP focus</div>
          <nav className="nav">
            <span>
              <span className="ico">B</span>
              <span>Access-first evaluation</span>
            </span>
            <span>
              <span className="ico">C</span>
              <span>Thin connection guidance</span>
            </span>
          </nav>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="crumb">
            Workspace&nbsp; / &nbsp;<b>{crumb}</b>
          </div>
          <span className="demo-pill">Phase 1 · sample catalog</span>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
