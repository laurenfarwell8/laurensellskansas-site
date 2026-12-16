// npm run guide: prints guide/pcs-guide.html to public/guides/, and saves scripts/social-card.html as
// public/social-card.jpg. Needs Google Chrome on this computer.
// Stops without saving if the text no longer fits on exactly two pages.
import { chromium } from 'playwright-core';
import { PDFDocument } from 'pdf-lib';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const source = new URL('../guide/pcs-guide.html', import.meta.url);
const out = new URL('../public/guides/Fort-Riley-PCS-Home-Buying-Guide.pdf', import.meta.url);

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
  await page.emulateMedia({ media: 'print' });
  await page.goto(source.href, { waitUntil: 'load' });
  const { author, subject, problems } = await page.evaluate(async () => {
    const footer = document.getElementById('footer');
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_COMMENT);
    const marks = [];
    while (walk.nextNode()) if (walk.currentNode.data.trim() === 'FOOTER') marks.push(walk.currentNode);
    marks.forEach((m) => m.replaceWith(footer.content.cloneNode(true)));
    await document.fonts.ready;
    const problems = [];
    document.querySelectorAll('.page').forEach((sheet, i) => {
      const main = sheet.querySelector('main').getBoundingClientRect();
      const box = sheet.getBoundingClientRect();
      let last = main.top;
      for (const el of sheet.querySelector('main').children) {
        const r = el.getBoundingClientRect();
        if (r.top < last - 0.5 || r.bottom > main.bottom + 0.5) problems.push(`Page ${i + 1} has too much text near "${el.textContent.trim().slice(0, 40)}"`);
        last = r.bottom;
      }
      for (const el of sheet.querySelectorAll('*')) {
        const r = el.getBoundingClientRect();
        if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth) problems.push(`Page ${i + 1}: "${el.textContent.trim().slice(0, 40)}" is too wide`);
        if (r.width && (r.left < box.left + 48 || r.right > box.right - 48 || r.top < box.top + 48 || r.bottom > box.bottom - 47.5)) problems.push(`Page ${i + 1}: <${el.localName}> is closer than 0.5in to the edge`);
      }
    });
    const meta = (n) => document.querySelector(`meta[name=${n}]`).content;
    return { author: meta('author'), subject: meta('description'), problems };
  });
  const pdf = await PDFDocument.load(await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true }));
  if (pdf.getPageCount() !== 2) problems.push(`The guide came out as ${pdf.getPageCount()} pages instead of 2`);
  if (problems.length) throw new Error(`Guide not saved.\n${problems.join('\n')}`);
  pdf.setTitle(await page.title(), { showInWindowTitleBar: true });
  pdf.setAuthor(author);
  pdf.setSubject(subject);
  pdf.setCreator('laurensellskansas.com');
  const bytes = await pdf.save();
  await writeFile(out, bytes);
  console.log(`Saved public/guides/Fort-Riley-PCS-Home-Buying-Guide.pdf (2 pages, ${Math.round(bytes.length / 1024)} KB)`);

  const card = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await card.goto(new URL('social-card.html', import.meta.url).href, { waitUntil: 'load' });
  await card.evaluate(() => document.fonts.ready);
  await card.screenshot({ path: fileURLToPath(new URL('../public/social-card.jpg', import.meta.url)), type: 'jpeg', quality: 88 });
  console.log('Saved public/social-card.jpg (1200x630)');
} finally {
  await browser.close();
}
