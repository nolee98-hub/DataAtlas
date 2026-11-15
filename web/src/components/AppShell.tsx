import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { localePath, type Locale } from "@/i18n/locales";
import type { Messages } from "@/i18n/messages";

type OriginChip = {
  prefix: string;
  modeLabel: string;
  note: string;
};

type WorkspaceShellProps = {
  density?: "workspace";
  children: ReactNode;
  crumb: string;
  locale: Locale;
  messages: Messages;
};

type CatalogShellProps = {
  density: "catalog";
  children: ReactNode;
  locale: Locale;
  messages: Messages;
  origin: OriginChip;
};

export function AppShell(props: WorkspaceShellProps | CatalogShellProps) {
  const home = localePath(props.locale, "/");
  if (props.density === "catalog") {
    return (
      <div className="shell shell-catalog">
        <a className="skip-link" href="#shortlist">
          {props.messages.discover.shortlistTitle}
        </a>
        <header className="catalog-bar">
          <Link className="brand" href={home}>
            <div className="brand-mark">K</div>
            <div>
              <div className="brand-name">KnowTheShape</div>
              <div className="brand-sub">{props.messages.common.brandSub}</div>
            </div>
          </Link>
          <p className="catalog-origin">
            {props.origin.prefix} <strong>{props.origin.modeLabel}</strong>
            {props.origin.note}
          </p>
          <Suspense fallback={null}>
            <LanguageSwitcher locale={props.locale} messages={props.messages} />
          </Suspense>
        </header>
        <main className="catalog-main">{props.children}</main>
      </div>
    );
  }

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">K</div>
          <div>
            <div className="brand-name">KnowTheShape</div>
            <div className="brand-sub">{props.messages.common.brandSub}</div>
          </div>
        </div>
        <div>
          <div className="nav-label">{props.messages.common.workspace}</div>
          <nav className="nav">
            <Link className="active" href={home}>
              <span className="ico">⌕</span>
              <span>{props.messages.common.discoverNav}</span>
            </Link>
          </nav>
        </div>
        <div>
          <div className="nav-label">{props.messages.common.mvpFocus}</div>
          <nav className="nav">
            <span>
              <span className="ico">B</span>
              <span>{props.messages.common.mvpFocusB}</span>
            </span>
            <span>
              <span className="ico">C</span>
              <span>{props.messages.common.mvpFocusC}</span>
            </span>
          </nav>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="crumb">
            {props.messages.common.crumbWorkspace}&nbsp; / &nbsp;<b>{props.crumb}</b>
          </div>
          <div className="topbar-tools">
            <span className="demo-pill">{props.messages.common.phasePill}</span>
            <Suspense fallback={null}>
              <LanguageSwitcher locale={props.locale} messages={props.messages} />
            </Suspense>
          </div>
        </header>
        <div className="content">{props.children}</div>
      </main>
    </div>
  );
}
