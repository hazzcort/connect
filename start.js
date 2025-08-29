// Start script to run both the auth server and static file server
const { spawn } = require('child_process');

console.log('Starting Blockchain Rectification with Replit Auth...');

// Start the auth server on port 3001
const authServer = spawn('node', ['auth-server.js'], {
  stdio: 'inherit'
});

// Start the static file server on port 5000
const staticServer = spawn('npx', ['http-server', '-p', '5000', '-a', '0.0.0.0', '--cors'], {
  stdio: 'inherit'
});

// Handle process termination
process.on('SIGTERM', () => {
  console.log('Shutting down servers...');
  authServer.kill();
  staticServer.kill();
});

process.on('SIGINT', () => {
  console.log('Shutting down servers...');
  authServer.kill();
  staticServer.kill();
  process.exit(0);
});

authServer.on('exit', (code) => {
  console.log(`Auth server exited with code ${code}`);
});

staticServer.on('exit', (code) => {
  console.log(`Static server exited with code ${code}`);
});