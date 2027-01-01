# EFS overlays

**Ready-made** (`overlays/{name}-{feed|story}.png`, transparent PNG, 1080×1350 and 1080×1920). Names: `im-in`, `road-to-{warsaw|bremen|poznan|bern}`, `trick-time`, `my-setup`, `see-you-in-{city}`, and `live-from-{city}` (story only).

**Creator** (`kit.json`): `colors`, `stickers`, `frames`, and `live`. While `live` is false only the admin sees the creator.

- Sticker: `stickers/{id}.svg` or transparent PNG, at least 900 px on the longer side for PNG, trimmed to the artwork. SVG needs `width` and `height`, text turned into paths, no linked files. `"tint": true` lets riders recolour a one-colour graphic; leave it out for full-colour graphics.
- Frame (optional): `frames/{id}-feed.png` and `frames/{id}-story.png`, transparent, without the logo or any text. Entry: `{"id":"a","feed":"frames/a-feed.png","story":"frames/a-story.png"}`.

The creator adds the EFS logo, headline, city, date and rider name itself.

After any change run `node manifest.cjs` in `efs-family/`.
