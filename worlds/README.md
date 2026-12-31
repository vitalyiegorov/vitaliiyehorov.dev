# The worlds

Each world is one HTML page with real words and links, a set of still pictures and one script. The page works with the stills alone. The script then draws the same scenes live in WebGL and takes over once its first picture is ready.

- **Page:** `index.html` and the stylesheet. The ship's page is made by `ship/src/build.mjs` from `stops.js` and `projects.md`.
- **Script:** `flight/flight.js`, `ship/src/world.js`, and `src/main.js` in the others.
- **`shared/`** does what every world must do the same way:
  - `early.js` fetches the opening models while the page is still loading.
  - `push.js` turns wheel and trackpad movement into one step per push. `push.check.mjs` checks it.
  - `stations.js` moves the ship and the train from stop to stop.
  - `pace.js` picks a sharpness the device can keep up with, and knows Low Power Mode. `pace.check.mjs` checks it.
  - `lean.js` skips the matrices of hidden three.js objects.
  - `speaker.js` plays sound, also on a phone with its ring switch off.

`build.sh` bundles a world into `public/<world>` and `src/world/html/<world>.html`, and gives all its files one version made from their content. Build the same sources twice and you get the same files.

The comments `<!-- ukraine badge -->` and `<!-- ukraine section -->` mark where the site puts the shared Ukraine badge, the donation section and the link to the code (`src/world/util/world-support.util.ts`).

The models are finished GLB files in `public/`. The Blender files they come from are not in this repository.
