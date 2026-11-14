import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { localePath, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";

export function AppShell({
  children,
  crumb,
  locale,
  messages,
}: {
  children: ReactNode;
  crumb: string;
  locale: Locale;
  messages: Messages;
}) {
  const home = localePath(locale, "/");
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">K</div>
          <div>
            <div className="brand-name">KnowTheShape</div>
            <div className="brand-sub">{messages.common.brandSub}</div>
          </div>
        </div>
        <div>
          <div className="nav-label">{messages.common.workspace}</div>
          <nav className="nav">
            <Link className="active" href={home}>
              <span className="ico">⌕</span>
              <span>{messages.common.discoverNav}</span>
            </Link>
          </nav>
        </div>
        <div>
          <div className="nav-label">{messages.common.mvpFocus}</div>
          <nav className="nav">
            <span>
              <span className="ico">B</span>
              <span>{messages.common.mvpFocusB}</span>
            </span>
            <span>
              <span className="ico">C</span>
              <span>{messages.common.mvpFocusC}</span>
            </span>
          </nav>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="crumb">
            {messages.common.crumbWorkspace}&nbsp; / &nbsp;<b>{crumb}</b>
          </div>
          <div className="topbar-tools">
            <span className="demo-pill">{messages.common.phasePill}</span>
            <Suspense fallback={null}>
              <LanguageSwitcher locale={locale} messages={messages} />
            </Suspense>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
