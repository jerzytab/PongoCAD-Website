import { github, type Lang } from './site';

/** The released version. After a new release change this file only. */
export const release = {
  version: '0.1.0',
  name: 'Prototypus',
  date: '2026-12-29',
  notes: `${github}/releases/tag/v0.1.0`,
};

type Text = Record<Lang, string>;
export interface ReleaseFile {
  id: string;
  family: 'windows' | 'linux';
  system: Text;
  note: Text;
  file: string;
  bytes: number;
  sha256: string;
  install?: string;
}

export const files: ReleaseFile[] = [
  {
    id: 'win-installer', family: 'windows',
    system: { pl: 'Windows, instalator', en: 'Windows, installer' },
    note: { pl: 'Najprostszy wybór dla większości osób.', en: 'The simplest choice for most people.' },
    file: 'PongoCAD-0.1.0-win64.exe', bytes: 18194826,
    sha256: 'd467e45a77e05e50e647ed9a71e3ca27f16d8f02cb2d6e9601daddc1be8b7895',
  },
  {
    id: 'win-zip', family: 'windows',
    system: { pl: 'Windows, bez instalacji', en: 'Windows, no installation' },
    note: { pl: 'Rozpakuj folder i uruchom program.', en: 'Unpack the folder and run the program.' },
    file: 'PongoCAD-0.1.0-win64.zip', bytes: 23023320,
    sha256: 'b29cac877c1127e497cf6502e71f86b21ce18b1a388d0c6de8a3135e8e253017',
  },
  {
    id: 'appimage', family: 'linux',
    system: { pl: 'Dowolny Linux (AppImage)', en: 'Any Linux (AppImage)' },
    note: { pl: 'Działa bez instalacji, w systemach nie starszych niż Ubuntu 24.04.', en: 'Runs without installing, on systems not older than Ubuntu 24.04.' },
    file: 'PongoCAD-0.1.0-x86_64.AppImage', bytes: 44636664,
    sha256: '18ec3fefe681633c1c31b647b42447dd74a08ed5ec140f97a24e098e5acb5c90',
    install: 'chmod +x PongoCAD-0.1.0-x86_64.AppImage\n./PongoCAD-0.1.0-x86_64.AppImage',
  },
  {
    id: 'deb', family: 'linux',
    system: { pl: 'Debian i Ubuntu', en: 'Debian and Ubuntu' },
    note: { pl: 'Debian 13, Ubuntu 25.04 lub nowsze.', en: 'Debian 13, Ubuntu 25.04 or newer.' },
    file: 'pongocad_0.1.0_amd64.deb', bytes: 6704428,
    sha256: 'd7aafadb4e8eb0403107bbd5b20a86344535c797678987d6498bc419b481a2e0',
    install: 'sudo apt install ./pongocad_0.1.0_amd64.deb',
  },
  {
    id: 'rpm', family: 'linux',
    system: { pl: 'Fedora', en: 'Fedora' },
    note: { pl: 'Fedora 45.', en: 'Fedora 45.' },
    file: 'pongocad-0.1.0-1.fc45.x86_64.rpm', bytes: 5349004,
    sha256: '0836020bc8bd56348413e753bbba38a826931a98c2ed4fe6e0c64b530466444a',
    install: 'sudo dnf install ./pongocad-0.1.0-1.fc45.x86_64.rpm',
  },
  {
    id: 'arch', family: 'linux',
    system: { pl: 'Arch Linux', en: 'Arch Linux' },
    note: { pl: 'Pakiet dla pacmana.', en: 'A package for pacman.' },
    file: 'pongocad-0.1.0-1-x86_64.pkg.tar.zst', bytes: 7055448,
    sha256: '1995886a223b6c65624c8660ba231d58070150c6b8e8d11e41cba19b88598f31',
    install: 'sudo pacman -U ./pongocad-0.1.0-1-x86_64.pkg.tar.zst',
  },
];

export const sourceFile = 'PongoCAD-0.1.0-source.zip';
export const fileUrl = (file: string) => `${github}/releases/download/v${release.version}/${file}`;
export const megabytes = (bytes: number, lang: Lang) =>
  `${(bytes / 1e6).toLocaleString(lang, { maximumFractionDigits: 1 })} MB`;
