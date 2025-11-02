# readability-cli

A command-line tool that extracts clean, readable content from web pages using Mozilla's Readability library. Perfect for reading articles without ads, navigation, or other clutter.

## Features

- 🧹 Extract main article content from any URL
- 📝 Multiple output formats: HTML, Markdown, and plain text
- ⚡ Built-in caching to avoid re-fetching the same pages
- 🏃‍♂️ Fast processing using Mozilla's battle-tested Readability algorithm
- 📦 Zero-configuration setup with TypeScript support

## Installation

```bash
npm install
```

Make sure you have Node.js and TypeScript installed:

```bash
npm install -g ts-node typescript
```

## Usage

```bash
npx ts-node index.ts <url> [format]
```

### Parameters

- `<url>`: The URL of the web page to extract content from (required)
- `[format]`: Output format - `html`, `text`, or `markdown` (optional, default: `markdown`)

### Examples

**Extract article as Markdown (default):**
```bash
npx ts-node index.ts https://example.com/article
```

**Extract as plain text:**
```bash
npx ts-node index.ts https://example.com/article text
```

**Extract as HTML:**
```bash
npx ts-node index.ts https://example.com/article html
```

**Real example (from included example.bat):**
```bash
npx ts-node index.ts https://www.linkedin.com/pulse/when-shapes-dont-fit-modelling-team-interaction-honesty-rich-allen-fynhe/ markdown
```

## How It Works

1. **Fetch**: Downloads the HTML content from the provided URL
2. **Cache**: Stores fetched content locally to speed up subsequent requests
3. **Parse**: Uses Mozilla's Readability library to identify and extract the main article content
4. **Format**: Converts the content to your preferred format (HTML/Markdown/Text)
5. **Output**: Displays the clean, readable content in your terminal

## Dependencies

- [@mozilla/readability](https://github.com/mozilla/readability) - Mozilla's content extraction library
- [jsdom](https://github.com/jsdom/jsdom) - DOM implementation for Node.js
- [node-fetch](https://github.com/node-fetch/node-fetch) - HTTP client for Node.js

## Caching

The tool automatically caches fetched content in your system's temporary directory (`/tmp/readability-cache` on Linux/macOS). This means:
- First request to a URL fetches from the web
- Subsequent requests to the same URL use the cached version
- Cache is keyed by URL hash for efficient lookups

## License

ISC