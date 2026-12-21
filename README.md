# versioneer-inc.github.io

Static GitHub Pages site for [Versioneer](https://versioneer.at/).

## Quick start

```bash
uv sync --locked --dev
uv run --locked preview
```

Open <http://127.0.0.1:8000>.

## Blog

Edit the dated Markdown files in `blog/`. Use the same title in the YAML
header and first heading. Include the date, description, tags and a local
PNG or JPEG for link previews. Use site-root paths for links and images.

```bash
uv run --locked python -m versioneer_site.blog
```

Include the generated `blog.html`, `blog/*.html` and [RSS feed](feed.xml)
with the Markdown. GitHub Pages serves them directly. The feed contains
the full text of every published article. The pre-commit hook runs
`uv run --locked python -m versioneer_site.blog --check` to report missing
or outdated files.

## Formatting

```bash
uv run --locked pre-commit install
uv run --locked pre-commit run --all-files
```
