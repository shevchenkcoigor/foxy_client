// A release build is one with a Sentry DSN: only it may talk to Sentry.
// The real vite.config.ts is resolved; HOME points to a temporary directory, so
// the env file it reads is the test's own.
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { resolveConfig } from 'vite';

const DSN = 'https://key@sentry.invalid/1';

const home = mkdtempSync(join(tmpdir(), 'foxy-home-'));
const envDir = join(home, '.config', 'foxy_client');
mkdirSync(envDir, { recursive: true });
process.env.HOME = home;
process.env.USERPROFILE = home;
after(() => rmSync(home, { recursive: true, force: true }));

async function loadsSentry(fileDsn: string, shellDsn?: string) {
    writeFileSync(join(envDir, '.env'), `VITE_APP_SENTRY_DSN=${fileDsn}\n`);
    delete process.env.VITE_APP_SENTRY_DSN;
    if (shellDsn !== undefined) process.env.VITE_APP_SENTRY_DSN = shellDsn;
    const config = await resolveConfig({ logLevel: 'silent' }, 'build');
    return config.plugins.some((plugin) => plugin.name.includes('sentry'));
}

test('no Sentry plugin without a DSN', async () => {
    assert.equal(await loadsSentry(''), false);
});

test('Sentry plugin with a DSN from the shared env file', async () => {
    assert.equal(await loadsSentry(DSN), true);
});

test('Sentry plugin with a DSN from the shell', async () => {
    assert.equal(await loadsSentry('', DSN), true);
});

test('an empty DSN in the shell wins over the env file', async () => {
    assert.equal(await loadsSentry(DSN, ''), false);
});
