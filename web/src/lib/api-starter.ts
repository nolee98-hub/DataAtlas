import type { ConnectStripModel } from "@/lib/connect-strip";

export type ApiStarterFormat = "curl" | "fetch";

export type ApiStarterIncomplete = "missing-endpoint" | null;

export type ApiStarterModel = {
  curl: string | null;
  fetch: string | null;
  authReminder: string | null;
  incomplete: ApiStarterIncomplete;
  codeFor(format: ApiStarterFormat): string | null;
};

function filled(value: string | null | undefined): string | null {
  const text = value?.trim();
  return text ? text : null;
}

function shellQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

function buildCurl(method: string | null, url: string): string {
  if (method) {
    return `curl -X ${method} ${shellQuote(url)}`;
  }
  return `curl ${shellQuote(url)}`;
}

function buildFetch(method: string | null, url: string): string {
  const quotedUrl = JSON.stringify(url);
  if (method) {
    return `fetch(${quotedUrl}, {\n  method: ${JSON.stringify(method)},\n});`;
  }
  return `fetch(${quotedUrl});`;
}

export function buildApiStarter(model: ConnectStripModel): ApiStarterModel {
  const authReminder = filled(model.auth);
  const exampleUrl = filled(model.exampleUrl);

  if (!exampleUrl) {
    return {
      curl: null,
      fetch: null,
      authReminder,
      incomplete: "missing-endpoint",
      codeFor() {
        return null;
      },
    };
  }

  const method = filled(model.method);
  const curl = buildCurl(method, exampleUrl);
  const fetch = buildFetch(method, exampleUrl);

  return {
    curl,
    fetch,
    authReminder,
    incomplete: null,
    codeFor(format) {
      return format === "curl" ? curl : fetch;
    },
  };
}
