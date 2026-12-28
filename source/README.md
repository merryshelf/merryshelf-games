# Source code of the games

The six games as they run on [merryshelf.com](https://merryshelf.com/), with the files they share. There is nothing to install or build, but they need a small web server, because browsers do not load game files straight from a folder:

```
cd source
python3 -m http.server 8000
```

Then open one of these:

| Game | Address | Code |
|---|---|---|
| Whale Bus | http://localhost:8000/games/whale-bus/play/ | `play/js` |
| Little Light Village | http://localhost:8000/games/little-light/play/ | bundled in `play/game.js` |
| Plaster Pals | http://localhost:8000/games/plaster-pals/play/ | `play/js`, `play/pals`, `play/room` |
| Shardcrown: Warhex | http://localhost:8000/games/shardcrown/play/ | `play/src` |
| Tiny Wonder Toy Shop | http://localhost:8000/games/tiny-wonder/play/ | bundled in `play/index.html` |
| Island Snake | http://localhost:8000/games/island-snake/play/ | `play/index.html` |

Add `?lang=vi`, or another language code, to play in that language. Tiny Wonder Toy Shop speaks English only. The links back to a game's own page work only on merryshelf.com.

- `lib/i18n.js` and `lib/i18n/`: the languages and their letters.
- `lib/festive*.js`: the Christmas decorations, on in December.

## Made by others

- [three.js](https://threejs.org/), MIT licence: `lib/three-LICENSE.txt`
- Fonts, SIL Open Font License: `lib/fredoka-LICENSE.txt` and `lib/i18n/FONTS-LICENSE.txt`
