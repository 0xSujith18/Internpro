const { spawn } = require('child_process');

function run(cmd, args, name) {
  const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'] });
  p.stdout.on('data', d => process.stdout.write(`[${name}] ${d}`));
  p.stderr.on('data', d => process.stderr.write(`[${name}] ${d}`));
  p.on('close', code => console.log(`${name} exited with ${code}`));
  return p;
}

console.log('Starting server and client...');
run('npm', ['--prefix', 'server', 'run', 'dev'], 'server');
run('npm', ['--prefix', 'client', 'run', 'dev'], 'client');
