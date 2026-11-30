import './resume.css';
import { downloadPdf, downloadPng, mountResumePage } from './resumeDoc';

// the page shows the résumé exactly as the popup does (the A4 page, drawn); the HTML version it was built with stays
// inside it as the page's text
const article = document.querySelector<HTMLElement>('article.cv');
const host = document.createElement('div');
host.className = 'cv-page';
(article ?? document.body.lastElementChild)?.before(host);
void mountResumePage(host, article);

const busy = (b: HTMLButtonElement, f: () => Promise<void>) => async () => {
  b.disabled = true;
  try {
    await f();
  } finally {
    b.disabled = false;
  }
};
for (const b of document.querySelectorAll<HTMLButtonElement>('[data-pdf]')) b.addEventListener('click', busy(b, downloadPdf));
for (const b of document.querySelectorAll<HTMLButtonElement>('[data-png]')) b.addEventListener('click', busy(b, downloadPng));
if (new URLSearchParams(location.search).has('print')) addEventListener('load', () => void downloadPdf());
