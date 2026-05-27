import { spawn } from 'node:child_process';
import { platform } from 'node:os';

console.log('🚀 Launching Digital Portfolio V1.0 End-to-End User Flow Tests...');

const shell = platform() === 'win32' ? true : false;
const vitest = spawn('npx', ['vitest', 'run', 'tests/e2e/navigation.spec.ts'], {
  stdio: 'inherit',
  shell
});

vitest.on('close', (code) => {
  if (code === 0) {
    console.log('\n✨ E2E Flow test completed successfully with status code 0 (GREEN).');
  } else {
    console.error(`\n❌ E2E Flow test failed with exit code ${code}.`);
  }
  process.exit(code ?? 1);
});
