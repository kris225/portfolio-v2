import { cpSync, copyFileSync, mkdirSync } from 'node:fs';
mkdirSync('public', { recursive: true });
cpSync('site', 'public', { recursive: true });
copyFileSync('src/images/me.jpeg', 'public/portrait.jpeg');
for (const file of ['caghack.mp4', 'report.mp4', 'resume.pdf', 'slides']) {
  cpSync('static/' + file, 'public/' + file, { recursive: true });
}
