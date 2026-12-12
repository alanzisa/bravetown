import { spawn } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { platform } from 'node:os';

const port = Number(process.env.PORT || 3000);
const url = `http://localhost:${port}`;
const npmCommand = process.platform === 'win32' ? 'npx.cmd' : 'npx';

const server = spawn(npmCommand, ['next', 'dev', '--hostname', '127.0.0.1', '--port', String(port)], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

let stopping = false;
function stop() {
  if (stopping) return;
  stopping = true;
  server.kill('SIGTERM');
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
server.on('exit', (code) => {
  process.exitCode = code ?? 0;
});

console.log('\nBRAVE TOWN is starting...');
console.log(`Local address: ${url}\n`);

for (let attempt = 0; attempt < 90 && !stopping; attempt++) {
  if (server.exitCode !== null) break;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(1000) });
    if (response.ok || response.status < 500) {
      console.log(`\nReady: ${url}`);
      const command = platform() === 'darwin' ? 'open' : platform() === 'win32' ? 'cmd' : 'xdg-open';
      const args = platform() === 'win32' ? ['/c', 'start', '', url] : [url];
      const opener = spawn(command, args, { detached: true, stdio: 'ignore' });
      opener.unref();
      break;
    }
  } catch {}
  await delay(1000);
}
