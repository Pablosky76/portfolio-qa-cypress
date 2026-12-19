import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {access, readFile, symlink, writeFile, rm, mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {removeFirefoxHome, withFirefoxHome} from '../playwright/firefox-home.ts';

test('Firefox retira el directorio temporal aunque macOS proteja las dos carpetas', async () => {
  let scratch;
  await withFirefoxHome(async home => {
    scratch = home;
    for (const name of ['Downloads', 'Documents']) {
      const folder = join(home, name);
      await writeFile(join(folder, '.localized'), '');
      execFileSync('/bin/chmod', ['+a', 'group:everyone deny delete', folder]);
    }
  });
  await assert.rejects(access(scratch), {code:'ENOENT'});
});

test('la limpieza conserva los datos ajenos y propaga un fallo de la prueba', async () => {
  const unrelated = await mkdtemp(join(tmpdir(), 'qa-control-'));
  const marker = join(unrelated, 'control.txt');
  let scratch;
  try {
    await writeFile(marker, 'intacto');
    await assert.rejects(removeFirefoxHome(unrelated), /directorio temporal/);
    const original = new Error('fallo del recorrido');
    await assert.rejects(withFirefoxHome(async home => {
      scratch = home;
      await rm(join(home, 'Downloads'), {recursive:true});
      await symlink(unrelated, join(home, 'Downloads'));
      throw original;
    }), error => error === original);
    await assert.rejects(access(scratch), {code:'ENOENT'});
    assert.equal(await readFile(marker, 'utf8'), 'intacto');
  } finally {
    await rm(unrelated, {recursive:true});
  }
});
