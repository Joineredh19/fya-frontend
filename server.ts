import 'zone.js/node';
import { join } from 'path';
import express from 'express';
import { readFileSync } from 'fs';
import { renderApplication } from '@angular/platform-server';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './src/app/app.component';
import { appConfig } from './src/main.server';

const app = express();
const distFolder = join(process.cwd(), 'dist/fya-frontend/browser');
const indexHtml = readFileSync(join(distFolder, 'index.html'), 'utf8');

app.get('*', async (req, res) => {
  try {
    const html = await renderApplication(() => bootstrapApplication(AppComponent, appConfig), {
      document: indexHtml,
      url: req.originalUrl,
    });

    res.status(200).send(html);
  } catch (err) {
    console.error('❌ Error al renderizar SSR:', err);
    res.status(500).send('Error interno del servidor');
  }
});

app.use(express.static(distFolder));

const port = process.env['PORT'] || 4000;
app.listen(port, () => {
  console.log(`✅ SSR ejecutándose en http://localhost:${port}`);
});
