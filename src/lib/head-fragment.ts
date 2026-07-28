// Parses a raw HTML snippet (as pasted by an admin into the "Head Code" quick-snippet box —
// e.g. a Google Tag Manager or gtag.js install snippet) into the flat tag shapes TanStack
// Router's `head()` config expects for `meta` / `links` / `scripts`. Only <meta>, <link>, and
// <script> are recognized (the entire realistic space of analytics/verification snippets);
// anything else in the pasted HTML is ignored rather than risk corrupting <head>'s parsing.
export type ParsedHeadFragment = {
  meta: Record<string, string>[];
  links: Record<string, string>[];
  scripts: (Record<string, string | boolean> & { children?: string })[];
};

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function parseAttrs(attrString: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(attrString))) {
    const name = m[1];
    if (name === "/") continue;
    const value = m[2] ?? m[3] ?? m[4] ?? "true";
    attrs[name] = decodeEntities(value);
  }
  return attrs;
}

export function parseHeadFragment(raw: string): ParsedHeadFragment {
  const html = raw.replace(/<!--[\s\S]*?-->/g, "");
  const result: ParsedHeadFragment = { meta: [], links: [], scripts: [] };

  const openTagRe = /<(script|meta|link)\b([^>]*)>/gi;
  let match: RegExpExecArray | null;
  while ((match = openTagRe.exec(html))) {
    const tagName = match[1].toLowerCase();
    const attrs = parseAttrs(match[2]);

    if (tagName === "meta") {
      result.meta.push(attrs);
      continue;
    }
    if (tagName === "link") {
      result.links.push(attrs);
      continue;
    }

    // script: consume up to the matching </script>, so `openTagRe` resumes searching after it
    const closeTagRe = /<\/script\s*>/i;
    const rest = html.slice(openTagRe.lastIndex);
    const closeMatch = closeTagRe.exec(rest);
    if (!closeMatch) continue; // malformed/unclosed — skip rather than guess

    const children = rest.slice(0, closeMatch.index).trim();
    result.scripts.push(children ? { ...attrs, children } : attrs);
    openTagRe.lastIndex += closeMatch.index + closeMatch[0].length;
  }

  return result;
}
