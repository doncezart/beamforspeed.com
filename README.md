# Beam for Speed website

The website of [Beam for Speed](https://github.com/doncezart/beamforspeed), a street racing and police chase mod for BeamNG.drive.

![The top of the landing page: the orange coupe flees from two police cars through a canyon](.github/preview.jpg)

It has two pages:

- **`/`**: the landing page. One section for each main feature, with films and pictures from the game and small things to try: a heat slider, a searchlight, police radio clips, paint colours.
- **`/wiki`**: every feature in depth, with a search.

Built with SvelteKit, Svelte 5 and TypeScript. The result is a static site that needs no server code.

## Run it

You need Node.js 22.17 or newer.

```sh
npm install
npm run dev        # http://localhost:5173, add "-- --host" to open it on your phone
npm run check      # check the types
npm run build      # write the static site to build/
npm run preview    # look at the built site
```

## Put it online

Upload `build/` to any static host. Set `404.html` as the page for unknown addresses.

Two values in `src/lib/site.ts` are still empty:

| Value | What it does |
|---|---|
| `siteUrl` | The address of the site. Links shared on Discord show a picture once it is set. |
| `modPageUrl` | The page of the mod in the BeamNG repository. The install section then offers it first. |

## Where things are

| Path | What it holds |
|---|---|
| `src/lib/site.ts` | Text, numbers and links of the landing page |
| `src/lib/wiki.ts` | All text of the wiki |
| `src/routes/+page.svelte` | The order of the sections |
| `src/lib/components/` | The sections and their parts |
| `src/app.css` | Colours, fonts and shared styles |
| `src/lib/images/`, `src/lib/video/`, `src/lib/audio/` | Pictures, films and radio clips |
| `static/` | Files served as they are: `robots.txt` and the picture for shared links |

## Change something

- **A number or a sentence:** edit `site.ts` or `wiki.ts`. The facts come from [How it works](https://github.com/doncezart/beamforspeed/blob/main/docs/How%20it%20works.md) in the mod, so change them there first.
- **A film:** save it as H.264 MP4 without sound, together with a WebP of its first frame. The big films also have a lighter `-small.mp4` for phones. A film below the banner loads only when it is on the screen.
- **A new section:** `Scene.svelte` puts words on a full-width picture or film. `Clip.svelte` puts a film beside its text.

## Credits

All pictures and films were made in BeamNG.drive with the mod. The fonts are [Michroma](https://fonts.google.com/specimen/Michroma) and [Overpass](https://fonts.google.com/specimen/Overpass), both under the SIL Open Font License.

This is a fan-made project and not an official BeamNG product.
