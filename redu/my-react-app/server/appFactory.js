import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GymController } from './controllers/gymController.js';
import { classes, members } from './data/seed.js';
import { InMemoryRepository } from './repositories/inMemoryRepository.js';
import { GymService } from './services/gymService.js';

const publicDir = fileURLToPath(new URL('../dist', import.meta.url));

const mimeTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

export function createApp() {
  const memberRepository = new InMemoryRepository(members);
  const classRepository = new InMemoryRepository(classes);
  const service = new GymService(memberRepository, classRepository);
  const controller = new GymController(service);
  const routes = controller.routes();

  return createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    const key = `${request.method} ${url.pathname}`;

    try {
      if (routes[key]) {
        const result = await routes[key](request);
        return sendJson(response, result.status, result.body);
      }

      if (url.pathname.startsWith('/api/')) {
        return sendJson(response, 404, { error: 'Route not found' });
      }

      return serveStatic(response, url.pathname);
    } catch (error) {
      return sendJson(response, 400, { error: error.message });
    }
  });
}

function sendJson(response, status, body) {
  response.writeHead(status, {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json',
  });
  response.end(JSON.stringify(body));
}

async function serveStatic(response, pathname) {
  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const normalized = normalize(requestedPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = join(publicDir, normalized);
  const extension = extname(filePath);

  try {
    const file = await readFile(filePath);
    response.writeHead(200, { 'Content-Type': mimeTypes[extension] ?? 'application/octet-stream' });
    response.end(file);
  } catch {
    const fallback = await readFile(join(publicDir, 'index.html'));
    response.writeHead(200, { 'Content-Type': 'text/html' });
    response.end(fallback);
  }
}
