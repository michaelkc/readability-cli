import fetch from 'node-fetch';
import { JSDOM } from 'jsdom';
import { Readability } from '@mozilla/readability';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import os from 'os';

// Get arguments
const args = process.argv.slice(2);
const url = args[0];
const format = args[1] || 'markdown'; // default to text, can use 'html' or 'markdown'

if (!url) {
  console.error('Usage: ts-node index.ts <url> [html|text|markdown]');
  process.exit(1);
}

// Create cache path
const hash = crypto.createHash('sha256').update(url).digest('hex');
const cacheDir = path.join(os.tmpdir(), 'readability-cache');
const cacheFile = path.join(cacheDir, `${hash}.html`);

(async () => {
  try {
    let html: string;

    if (fs.existsSync(cacheFile)) {
      html = fs.readFileSync(cacheFile, 'utf-8');
      console.log('✅ Using cached content');
    } else {
      console.log('🌐 Fetching content from the web...');
      const response = await fetch(url);
      html = await response.text();

      fs.mkdirSync(cacheDir, { recursive: true });
      fs.writeFileSync(cacheFile, html, 'utf-8');
    }

    const dom = new JSDOM(html, { url });
    const reader = new Readability(dom.window.document);
    const article = reader.parse();

    if (!article) {
      console.error('Could not parse article content.');
      process.exit(1);
    }

    console.log(`\n📰 Title: ${article.title}\n`);

    const content = article.content ?? '';

    if (format === 'text') {
      const textContent = content.replace(/<[^>]+>/g, '').replace(/\s{2,}/g, ' ').trim();
      console.log(textContent);

    } else if (format === 'markdown') {
      let markdown = content
        .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n')
        .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n')
        .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n')
        .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
        .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
        .replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**')
        .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
        .replace(/<i[^>]*>(.*?)<\/i>/gi, '*$1*')
        .replace(/<ul[^>]*>/gi, '')
        .replace(/<\/ul>/gi, '')
        .replace(/<ol[^>]*>/gi, '')
        .replace(/<\/ol>/gi, '')
        .replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1\n')
        .replace(/<a[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gi, '$2')
        .replace(/<[^>]+>/g, '') // remove remaining tags
        .replace(/\r?\n[ \t]*/g, '\n') // normalize line endings and remove trailing spaces
        .replace(/\n{3,}/g, '\n\n')    // collapse 3+ blank lines to 2
        .replace(/\n{2,}/g, '\n\n')    // ensure consistent paragraph spacing
        .trim();

      console.log(markdown);

    } else {
      console.log(content);
    }

  } catch (error) {
    console.error('Error fetching or parsing the page:', error);
  }
})();