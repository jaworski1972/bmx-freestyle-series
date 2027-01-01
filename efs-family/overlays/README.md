# EFS overlays

**Ready-made** (`overlays/{style}/{name}-{feed|story}.webp`, transparent, 1080×1350 and 1080×1920). Styles are listed in `kit.json` (`nick` says where the rider's name starts: side and distance from the bottom). Sources and generator: `efs-overlay-source/`. Names: `im-in`, `road-to-{warsaw|bremen|poznan|bern}`, `trick-time`, `my-setup`, `see-you-in-{city}`, and `live-from-{city}` (story only). `wlepka`, `tusz`, `echo`, `flaga`, `punkty`, `kontur`, `pieczec` and `myshot` are based on designs by Codex.

**Creator** (`kit.json`): `colors`, `stickers`, `frames`, and `live`. While `live` is false only the admin sees the overlays and the creator.

- Sticker: `stickers/{id}.svg` or transparent PNG, at least 900 px on the longer side for PNG, trimmed to the artwork. SVG needs `width` and `height`, text turned into paths, no linked files. `"tint": true` lets riders recolour a one-colour graphic; leave it out for full-colour graphics.
- Frame (optional): `frames/{id}-feed.png` and `frames/{id}-story.png`, transparent, without the logo or any text. Entry: `{"id":"a","feed":"frames/a-feed.png","story":"frames/a-story.png"}`.

The creator adds the EFS logo, headline, city, date and rider name itself.

After any change run `node manifest.cjs` in `efs-family/`.
