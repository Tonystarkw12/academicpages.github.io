#!/usr/bin/env python3
"""Validate the built academic homepage's SEO contract. Exit 1 on any error.

Run from anywhere with:
    python -I _tools/seo_check.py [SITE_ROOT]
SITE_ROOT defaults to the parent of this script's _tools directory. Standard library only.
"""
import json
import re
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass

ORIGIN = "https://zihang.201014.xyz"
ROUTES = {
    "/", "/publications/", "/portfolio/", "/cv/", "/year-archive/", "/lab/",
    "/publication/2025-nmr-pulse-generation-benchmark",
    "/portfolio/portfolio-1/", "/portfolio/portfolio-2/", "/portfolio/portfolio-3/",
    "/portfolio/portfolio-4/", "/portfolio/portfolio-5/", "/portfolio/portfolio-6/",
    "/portfolio/portfolio-7/", "/portfolio/portfolio-8/", "/portfolio/portfolio-9/",
    "/about-me/", "/nas-home-lab/",
}
PUBLICATION = "/publication/2025-nmr-pulse-generation-benchmark"
SITEMAP_NS = "http://www.sitemaps.org/schemas/sitemap/0.9"


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.canonicals = []
        self.titles = []
        self.title_parts = []
        self.descriptions = []
        self.page_url = None
        self.json_scripts = []
        self._json = None
        self._capture = None
        self.redirects = False
        self.empty_hrefs = []
        self.lang_spans = []
        self.published = []
        self.html_lang = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.html_lang = a.get("lang")
        elif tag == "title":
            self._capture = self.title_parts
        elif tag == "meta":
            name = (a.get("name") or "").lower()
            if name == "description":
                self.descriptions.append(a.get("content") or "")
            if a.get("property") == "og:url":
                self.page_url = a.get("content") or ""
            if a.get("http-equiv", "").lower() == "refresh":
                self.redirects = True
            if a.get("property") == "article:published_time" or a.get("itemprop") == "datePublished":
                self.published.append(a.get("content", ""))
        elif tag == "link" and "canonical" in (a.get("rel") or "").lower().split():
            self.canonicals.append(a.get("href") or "")
        elif tag == "script" and (a.get("type") or "").lower() == "application/ld+json":
            self._json = []
        elif tag == "a" and "href" in a and not a["href"].strip():
            self.empty_hrefs.append(self.getpos()[0])
        elif tag == "span" and a.get("lang"):
            self.lang_spans.append((a["lang"], self.getpos()[0]))

    def handle_endtag(self, tag):
        if tag == "title" and self._capture is self.title_parts:
            self.titles.append("".join(self.title_parts))
            self._capture = None
        elif tag == "script" and self._json is not None:
            self.json_scripts.append((self.getpos()[0], "".join(self._json)))
            self._json = None

    def handle_data(self, data):
        if self._capture is self.title_parts:
            self.title_parts.append(data)
        if self._json is not None:
            self._json.append(data)


def text_of(node):
    if isinstance(node, dict):
        return {k: text_of(v) for k, v in node.items()}
    if isinstance(node, list):
        return [text_of(v) for v in node]
    return node


def nodes_of(value):
    if isinstance(value, dict):
        yield value
        for child in value.values():
            yield from nodes_of(child)
    elif isinstance(value, list):
        for child in value:
            yield from nodes_of(child)


def types_of(node):
    kind = node.get("@type", [])
    return [kind] if isinstance(kind, str) else kind


def route_for(path):
    rel = path.relative_to(root).as_posix()
    if rel == "index.html":
        return "/"
    if rel.endswith("/index.html"):
        return "/" + rel[:-len("index.html")]
    if rel.endswith(".html"):
        return "/" + rel[:-len(".html")]
    return None


def index_for(route):
    """Resolve Jekyll directory output or a flat .html permalink."""
    bare = root / route.lstrip("/")
    for candidate in (bare / "index.html", bare, bare.with_suffix(".html")):
        if candidate.is_file():
            return candidate
    return bare / "index.html"


def context(label):
    return f"{label} [{ORIGIN}{label if label.startswith('/') else '/' + label}]"


def main():
    global root
    if len(sys.argv) > 2:
        print("usage: python -I _tools/seo_check.py [SITE_ROOT]", file=sys.stderr)
        return 2
    root = Path(sys.argv[1]).resolve() if len(sys.argv) == 2 else Path(__file__).resolve().parent.parent
    if not root.is_dir():
        print(f"ERROR [{root}]: site root is not a directory")
        return 1

    errors = []
    counts = {"html": 0, "json_ld": 0, "sitemap": 0, "llms_urls": 0, "routes": len(ROUTES)}

    def error(label, message):
        errors.append(f"ERROR {context(label)}: {message}")

    expected_urls = {ORIGIN + route for route in ROUTES}
    found_routes = set()
    pages = {}
    for path in sorted(root.rglob("*.html")):
        route = route_for(path)
        if route is None:
            continue
        label = path.relative_to(root).as_posix()
        try:
            page = Page()
            page.feed(path.read_text(encoding="utf-8-sig", errors="replace"))
            page.close()
        except Exception as exc:
            error(label, f"cannot parse HTML: {exc}")
            continue
        pages[route] = page
        counts["html"] += 1
        if route in ROUTES:
            found_routes.add(route)
        if not page.redirects:
            if len(page.titles) != 1 or not page.titles[0].strip():
                error(label, "missing or empty <title>")
            if len(page.descriptions) != 1 or not page.descriptions[0].strip():
                error(label, "missing or empty meta description")
            for field, values in (("title", page.titles), ("description", page.descriptions)):
                for value in values:
                    if re.search(r"[\u3400-\u9fff][A-Za-z]|[A-Za-z][\u3400-\u9fff]|\U0001f44b\s*[A-Za-z]", value):
                        error(label, f"{field} appears to concatenate Chinese/English presentation spans: {value.strip()!r}")
            if len(page.canonicals) != 1:
                error(label, f"expected exactly one canonical, found {len(page.canonicals)}")
            elif not page.canonicals[0].startswith(ORIGIN) or urlsplit(page.canonicals[0]).netloc != urlsplit(ORIGIN).netloc:
                error(label, f"canonical is not production origin {ORIGIN}: {page.canonicals[0]!r}")
            else:
                canonical_target = (ORIGIN + route).rstrip("/")
                if page.page_url:
                    canonical_target = page.page_url.rstrip("/")
                elif route == "/404.html":
                    canonical_target = ORIGIN + "/404.html"
                if page.canonicals[0].rstrip("/") != canonical_target:
                    error(label, f"canonical does not match relative path {route}: {page.canonicals[0]!r}")
        if page.empty_hrefs:
            error(label, f"empty <a href=\"\"> at HTML lines {page.empty_hrefs}")

        structured = []
        for line, raw in page.json_scripts:
            counts["json_ld"] += 1
            try:
                structured.append(json.loads(raw))
            except (ValueError, TypeError) as exc:
                error(label, f"invalid application/ld+json at HTML line {line}: {exc}")
        nodes = [node for doc in structured for node in nodes_of(text_of(doc))]
        has_profile = any("ProfilePage" in types_of(node) for node in nodes)
        if route == "/" and not has_profile:
            error(label, "homepage JSON-LD is missing ProfilePage")
        if route == "/" and not any("WebSite" in types_of(node) for node in nodes):
            error(label, "homepage JSON-LD is missing WebSite")
        if route != "/" and has_profile:
            error(label, "non-homepage JSON-LD must not contain ProfilePage")
        if route == PUBLICATION:
            articles = [node for node in nodes if "ScholarlyArticle" in types_of(node)]
            if not articles:
                error(label, "publication JSON-LD is missing ScholarlyArticle")
            for article in articles:
                status = article.get("creativeWorkStatus")
                statuses = status if isinstance(status, list) else [status]
                if not any(isinstance(s, str) and s.strip().lower() == "in preparation" for s in statuses):
                    error(label, f"ScholarlyArticle creativeWorkStatus is not 'In preparation': {status!r}")
            if any("datePublished" in node for node in nodes):
                error(label, "publication JSON-LD must not contain datePublished")
            if page.published:
                error(label, f"publication must not contain article:published_time or itemprop=datePublished: {page.published}")

        if route == "/":
            if page.html_lang != "zh-CN":
                error(label, f"html lang must be zh-CN, found {page.html_lang!r}")
            langs = {lang for lang, _ in page.lang_spans}
            for required in ("zh-CN", "en"):
                if required not in langs:
                    error(label, f"bilingual homepage has no <span lang=\"{required}\">")

    for route in sorted(ROUTES - found_routes):
        error("sitemap", f"expected indexable route has no built HTML: {route}")
    for route in sorted(found_routes - ROUTES):
        error(route, "unexpected indexable route built")

    sitemap = root / "sitemap.xml"
    try:
        tree = ET.parse(sitemap)
    except (OSError, ET.ParseError) as exc:
        error("sitemap.xml", f"cannot parse: {exc}")
    else:
        if tree.getroot().tag != f"{{{SITEMAP_NS}}}urlset":
            error("sitemap.xml", f"root must be namespaced urlset, found {tree.getroot().tag!r}")
        urls = []
        for entry in tree.getroot().findall(f"{{{SITEMAP_NS}}}url"):
            loc = (entry.findtext(f"{{{SITEMAP_NS}}}loc") or "").strip()
            urls.append(loc)
            counts["sitemap"] += 1
            if urlsplit(loc).netloc != urlsplit(ORIGIN).netloc or not loc.startswith(ORIGIN):
                error("sitemap.xml", f"non-production sitemap URL: {loc!r}")
                continue
            route = urlsplit(loc).path or "/"
            if not index_for(route).is_file():
                error("sitemap.xml", f"URL target HTML file does not exist: {loc}")
            lastmod = (entry.findtext(f"{{{SITEMAP_NS}}}lastmod") or "").strip()
            if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", lastmod):
                error("sitemap.xml", f"lastmod must be valid YYYY-MM-DD for {loc}: {lastmod!r}")
            else:
                from datetime import date
                try:
                    date.fromisoformat(lastmod)
                except ValueError:
                    error("sitemap.xml", f"invalid lastmod calendar date for {loc}: {lastmod!r}")
        duplicates = sorted({url for url in urls if urls.count(url) > 1})
        for url in duplicates:
            error("sitemap.xml", f"duplicate URL: {url}")
        for missing in sorted(expected_urls - set(urls)):
            error("sitemap.xml", f"missing expected URL: {missing}")
        for extra in sorted(set(urls) - expected_urls):
            error("sitemap.xml", f"unexpected URL: {extra}")

    robots = root / "robots.txt"
    try:
        robot_lines = robots.read_text(encoding="utf-8-sig").splitlines()
    except OSError as exc:
        error("robots.txt", f"cannot read: {exc}")
    else:
        for line in robot_lines:
            if re.match(r"^\s*llms\.txt\s*:", line, re.I):
                error("robots.txt", f"nonstandard llms.txt directive: {line}")
        if not any(line.strip().lower() == f"sitemap: {ORIGIN}/sitemap.xml" for line in robot_lines):
            error("robots.txt", f"missing Sitemap: {ORIGIN}/sitemap.xml")

    llms = root / "llms.txt"
    try:
        llms_text = llms.read_text(encoding="utf-8-sig")
    except OSError as exc:
        error("llms.txt", f"cannot read: {exc}")
    else:
        if not re.search(r"(?im)^\s*(?:#+\s*)?Last-Updated\s*:", llms_text):
            error("llms.txt", "missing Last-Updated heading")
        local = re.findall(r"https?://[^\s<>\])\"']+", llms_text)
        for url in local:
            counts["llms_urls"] += 1
            parts = urlsplit(url)
            if parts.netloc == urlsplit(ORIGIN).netloc:
                if not index_for(parts.path or "/").is_file():
                    error("llms.txt", f"local detail URL has no built page: {url}")
        if not any(url.startswith(ORIGIN + "/") and urlsplit(url).path != "/" for url in local):
            error("llms.txt", f"missing local production detail URL below {ORIGIN}/")

    for message in errors:
        print(message)
    print(
        f"SEO check: {counts['routes']} expected routes, {counts['html']} HTML files, "
        f"{counts['json_ld']} JSON-LD scripts, {counts['sitemap']} sitemap URLs, "
        f"{counts['llms_urls']} llms.txt URLs checked; {len(errors)} errors"
    )
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
