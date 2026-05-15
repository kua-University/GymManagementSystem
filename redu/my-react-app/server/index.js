import { createApp } from './appFactory.js';

const port = Number(process.env.PORT ?? 3000);
const server = createApp();

server.listen(port, () => {
  console.log(`FlexCore API running on http://localhost:${port}`);
});
