import {execFileSync} from 'node:child_process';
import {lstat, mkdir, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {basename, dirname, join, resolve} from 'node:path';

const folders = ['Documents', 'Downloads'];
const prefix = 'pw-qa-firefox-';

export async function removeFirefoxHome(home: string) {
  // Protect the user's actual home even if this helper is called incorrectly.
  if (dirname(home) !== resolve(tmpdir()) || !/^pw-qa-firefox-[a-zA-Z0-9]{6}$/.test(basename(home))) {
    throw Error('Se esperaba el directorio temporal de Firefox de esta prueba');
  }
  const owner = process.getuid?.();
  const root = await lstat(home);
  if (!root.isDirectory() || owner === undefined || root.uid !== owner) {
    throw Error('Directorio temporal de Firefox no reconocido');
  }
  // macOS may add a deny-delete ACL to its two standard folders. Only on
  // an actual refusal, remove that exact entry from our own temporary child.
  for (const folder of folders) {
    const target = join(home, folder);
    try {
      await rm(target, {recursive:true, force:true});
    } catch (error) {
      const {code, syscall, path} = error as NodeJS.ErrnoException;
      if (process.platform !== 'darwin' || code !== 'EACCES' || syscall !== 'rmdir' || path !== target) throw error;
      const child = await lstat(target);
      if (!child.isDirectory() || child.uid !== owner) throw error;
      execFileSync('/bin/chmod', ['-h', '-a', 'group:everyone deny delete', target]);
      await rm(target, {recursive:true});
    }
  }
  await rm(home, {recursive:true});
}

export async function withFirefoxHome(use: (home:string)=>Promise<void>) {
  const home = await mkdtemp(join(tmpdir(), prefix));
  try {
    // Pre-create these as ordinary private directories before macOS looks them up.
    for (const folder of [...folders, 'Library/Application Support', 'Library/Caches']) {
      await mkdir(join(home, folder), {recursive:true, mode:0o700});
    }
    await use(home);
  } finally {
    await removeFirefoxHome(home);
  }
}
