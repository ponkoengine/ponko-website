// Addresses and facts used across the site.
export const site = {
  name: 'Ponko Engine',
  url: 'https://ponko.dev',
  github: 'https://github.com/ponkoengine/ponko',
  discussions: 'https://github.com/ponkoengine/ponko/discussions',
  api: 'https://docs.rs/ponko/',
  websiteSource: 'https://github.com/ponkoengine/ponko-website',
  /** The engine's web gallery, one page per example. */
  gallery: 'https://examples.ponko.dev/',
};

// The release the site describes. Change these four lines when a release
// goes out: the home page, the Learn page and the install lines read them.
export const release = {
  version: '0.2.0',
  /** The day the version was published on crates.io. */
  date: '2026-12-07',
  /** What `cargo add ponko` installs without a version. */
  stable: '0.2.0',
  /** The command that installs the version above. */
  install: 'cargo add ponko',
  /** The shortest way to a running game: the tool, and a project made with it. */
  start: 'cargo install ponko_cli && ponko new my_game',
};

/** The header's links, also used by the footer and the phone menu. */
export const nav: [string, string][] = [
  ['Learn', '/learn/'],
  ['Examples', '/examples/'],
  ['Blog', '/blog/'],
  ['Community', '/community/'],
  ['GitHub', site.github],
];
