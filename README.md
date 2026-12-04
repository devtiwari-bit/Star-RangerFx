<p align="center">
  <img src="logo.svg" alt="Star RangerFx, by Ved Games Production" width="560">
</p>

<h3 align="center">Fly. Fire. Take down the boss.</h3>

<p align="center">
  A fast 3D space shooter that runs in your browser.<br>
  Works on phone, tablet and computer. No ads. No sign-up.
</p>

<p align="center">
  <a href="https://devtiwari-bit.github.io/Star-RangerFx/"><b>▶ Play Star RangerFx</b></a>
</p>

<p align="center">
  <img src="promo/star-rangerfx-promo-1-hero-1920x1080.png" alt="Star RangerFx key art: a fighter ship firing at a giant boss" width="860">
</p>

---

## About

**Star RangerFx** is an arcade space shooter by **Ved Games Production**. You pilot a fighter through six worlds, dodge enemy fire, grab power-ups mid-battle and finish every level with a boss fight. Earn credits as you play and spend them in the hangar on new ships and paint.

It is built with plain HTML, CSS and JavaScript plus [three.js](https://threejs.org/). There is nothing to install.

## Features

- **Six worlds.** Deep Space, Earth Orbit, Mars, Jupiter, Deep Sea and Inferno, each with its own look, enemies and boss.
- **Boss at the end of every level.** Three waves, then a warning siren and a boss fight.
- **Six power-ups** that you grab in flight.
- **Hangar shop.** Spend earned credits on new ships and special pilots, then pick a paint colour.
- **Special pilots** with their own ability and ultimate move.
- **Three difficulties.** Rookie, Ace and Legend.
- **Bombs and Overdrive.** Clear the screen with a bomb, or charge Overdrive with kills and unleash it.
- **Plays anywhere.** Touch controls on phones and tablets, keyboard on computers.
- **Works offline** after your first visit, and can be installed like an app.
- **Saves on your device.** Credits, ships and unlocked levels stay in your browser's local storage.

## How to play

**Touch:** drag to fly. Your ship fires as you move.

**Keyboard**

| Key | Action |
| --- | --- |
| `W` `A` `S` `D` or arrow keys | Fly |
| `Space` | Fire |
| `B` | Drop a bomb |
| `E` | Start Overdrive once kills have charged it |
| `P` | Pause |

Hits lower your guns, and any ship that escapes damages your hull. Keep your hull above zero until the boss goes down.

### Power-ups

| Pick-up | Look | What it does |
| --- | --- | --- |
| Repair | Green cross | Repairs your hull |
| Power | Gold gem | Upgrades your guns |
| Missiles | Red cone | Gives you homing missiles |
| Shield | Blue ring | Shields your ship |
| Rapid fire | Pink bars | Speeds up your fire rate |
| Bomb | Purple ball | Adds a bomb |

### Worlds and bosses

| World | Boss |
| --- | --- |
| Deep Space | Void Leviathan |
| Earth Orbit | Sky Dreadnought |
| Mars | Red Warlord |
| Jupiter | Storm Titan |
| Deep Sea | Kraken Prime |
| Inferno | Inferno King |

### Difficulty

| Mode | Feel |
| --- | --- |
| Rookie | Gentler |
| Ace | Tough |
| Legend | Brutal |

## Install as an app

Open the game in Chrome, Edge or Safari and choose **Install** or **Add to Home Screen**. It then opens full screen with its own icon.

## Run it locally

You only need a static file server. From the project folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`. The game loads three.js from a CDN, so the first run needs an internet connection. After that the service worker caches it.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | The whole game: markup, styles and code |
| `sw.js` | Service worker for offline play |
| `site.webmanifest` | App install details |
| `logo.svg` | Game logo |
| `favicon.svg`, `favicon.ico`, `favicon-32.png`, `favicon-48.png` | Browser tab icons |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App icons |
| `og-image.jpg` | Preview image shown when the link is shared on WhatsApp, X, Facebook and more |
| `robots.txt`, `sitemap.xml` | Search engine files |
| `promo/` | Promo art for sharing |

## Credits

Made by **Ved Games Production**.

Built with [three.js](https://threejs.org/). Fonts: [Audiowide](https://fonts.google.com/specimen/Audiowide), [Orbitron](https://fonts.google.com/specimen/Orbitron) and [Chakra Petch](https://fonts.google.com/specimen/Chakra+Petch) from Google Fonts.

&copy; Ved Games Production. All rights reserved.
