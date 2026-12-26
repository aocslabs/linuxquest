# LinuxQuest

**English** · [Bahasa Indonesia](README.id.md)

Learn DevOps as an RPG adventure. Eleven areas, from the Linux terminal to DevSecOps, with 191 missions, quizzes, badges and a final exam in every area.

The game and its lessons are in Indonesian.

![A penguin adventurer on the Terminal Land island](public/og.png)

## Install

All you need is [Node.js](https://nodejs.org/). Take the latest LTS version (20.19 at least).

```bash
git clone https://github.com/aocslabs/linuxquest.git
cd linuxquest
npm ci
npm start
```

Open http://localhost:3000. The first start takes a moment to prepare everything, after that it is up at once.

Without Git: click **Code → Download ZIP** on this page, unpack it, then run `npm ci` and `npm start` inside the folder.

PowerShell says "running scripts is disabled"? Use Command Prompt (cmd), or write `npm.cmd` instead of `npm`.

Is port 3000 taken? `npm start -- -p 4000`.

### Update

```bash
git pull
npm ci
npm run build
npm start
```

Installed from the ZIP? Download it again, unpack it to a new folder, and run `npm ci` and `npm start` there. Your progress is kept.

## Your progress

There is no account and no server. Finished missions, badges and your streak are stored in the browser you play in. Clearing the site data in that browser means starting over. Progress belongs to the address and port you use, so come back to the same port to see it.

## What is inside

| Area | Topic |
| --- | --- |
| 1. Tanah Terminal | Linux basics |
| 2. Kuil Kecepatan | Working fast on the command line |
| 3. Kastil Server | Nginx, SSL, systemd |
| 4. Perpustakaan Git | Git and GitHub |
| 5. Bengkel Automasi | Bash and Python |
| 6. Pelabuhan Container | Docker |
| 7. Armada Kubernetes | Kubernetes |
| 8. Pabrik Pipeline | CI/CD and GitHub Actions |
| 9. Arsitek Dunia | Terraform and infrastructure as code |
| 10. Dapur Awan | AWS |
| 11. Markas Keamanan | DevSecOps and application security |

## Change or add a mission

```bash
npm run dev
```

- `src/content/<area>/<number>-<name>.mdx`: the lesson of one mission
- `src/content/<area>/quiz/<number>-<name>.json`: its quiz
- `src/lib/tree-data.ts`: the order of the missions on the map
- `src/lib/content.ts`: the list that ties a mission to its lesson and quiz
- `src/components/landing/`: the front page with its eleven 3D islands

`node uji.mjs` starts LinuxQuest and checks its pages. The same check runs on Windows, macOS and Linux with every change.

Found a mistake in a mission? Open an issue and name the mission.

## Sources

The explanations are rearranged in Indonesian. The order of topics and some example commands follow the book each mission draws on, which is named at its end. Those books belong to their authors and publishers. Names and brands of the tools belong to their owners.

## Licence

[MIT](LICENSE). Parts that come from other projects are listed in [LISENSI-PIHAK-KETIGA.md](LISENSI-PIHAK-KETIGA.md).
