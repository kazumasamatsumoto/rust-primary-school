/**
 * 画面に出すコード。scripts/code.mjs が src/videos/ep45/snippets.json から作る。手で直さない。
 * scripts/verify-code.mjs で実物と照合する。
 */
import type { Snippet } from '../../parts/snippet';

export const BOOKOUT: Snippet = {
  label: '本の出力（Terminal）',
  file: 'src/ch14-01-release-profiles.md',
  start: 23,
  code: `$ cargo build
    Finished \`dev\` profile [unoptimized + debuginfo] target(s) in 0.00s
$ cargo build --release
    Finished \`release\` profile [optimized] target(s) in 0.32s`,
};

export const DEFAULTS: Snippet = {
  label: 'Cargo.toml（初期値）',
  file: 'src/ch14-01-release-profiles.md',
  start: 40,
  code: `[profile.dev]
opt-level = 0

[profile.release]
opt-level = 3`,
};

export const OVERRIDE: Snippet = {
  label: 'Cargo.toml',
  file: 'src/ch14-01-release-profiles.md',
  start: 65,
  code: `[profile.dev]
opt-level = 1`,
};
