# RPL_A-2025-2026

Website for class XI RPL A (Software Engineering) at SMKN 2 Subang, academic year 2025/2026. It features a class profile, the homeroom teacher, the student list, the class journey, a photo gallery, and a music player.

Live site: https://rpl-a-2025-2026.vercel.app

## Tech stack

- Vite 6
- TypeScript 5.7
- Tailwind CSS 4
- No JavaScript framework. All animation uses CSS and Canvas 2D.

## What's on the page

- **Home**: headline, stats, and a macOS-style terminal window that types its own commands.
- **Network background**: drifting nodes, links between nearby nodes, and data packets travelling along the links. Nodes near the cursor are pulled toward it.
- **About** and **Homeroom teacher**, including the teacher's photo.
- **Students**: a swipeable coverflow of cards, filterable by role and searchable by name. Click the centered card to open a profile.
- **Journey**: a timeline of class activities, styled as `traceroute` output.
- **Gallery**: one card per album. Click a card to open every photo in that album in a lightbox.
- **Contact**: links to Instagram, WhatsApp, and the repo, plus a message form.
- **Music player**: a playlist loaded from `public/music/`.
- Dark and light themes. Animation respects the `prefers-reduced-motion` setting.

The contact form is a demo. It is not connected to a server, so messages are not sent.

## Getting the code, pulling, and pushing

Git commands are the same on Windows, macOS, and Linux. Only the installation differs. Run them in a terminal: PowerShell or Windows Terminal on Windows, Terminal on macOS, and any shell on Linux (bash, zsh, fish).

### 1. Install the tools (once)

| OS | Git | Node.js 18+ | GitHub CLI (easiest login) |
|---|---|---|---|
| Windows | `winget install Git.Git` | `winget install OpenJS.NodeJS.LTS` | `winget install GitHub.cli` |
| macOS (Homebrew) | `brew install git` | `brew install node` | `brew install gh` |
| Ubuntu / Debian | `sudo apt install git` | `sudo apt install nodejs npm` | `sudo apt install gh` |
| Fedora | `sudo dnf install git` | `sudo dnf install nodejs` | `sudo dnf install gh` |
| Arch / CachyOS / Manjaro | `sudo pacman -S git` | `sudo pacman -S nodejs npm` | `sudo pacman -S github-cli` |

On Windows, close and reopen the terminal after installing. On Ubuntu and Debian the packaged Node.js can be older than 18. Check with `node -v`, and install a newer version from https://nodejs.org if needed.

Then set your identity and log in:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
gh auth login
```

GitHub no longer accepts your account password for git. `gh auth login` handles the login through the browser.

### 2. Clone (first time)

```bash
git clone https://github.com/ItsVanzz/RPL_A-2025-2026.git
cd RPL_A-2025-2026
npm install
npm run dev
```

### 3. Add your own files to the clone

Copy `src`, `public`, `index.html`, and `README.md` from your project into the cloned folder and overwrite. Do not copy `node_modules` or `dist`. The easiest way is your file manager. With commands, from inside the cloned folder:

```bash
# Linux and macOS
cp -r ../my-project/src ../my-project/public ../my-project/index.html .
```

```powershell
# Windows PowerShell
Copy-Item -Recurse -Force ..\my-project\src, ..\my-project\public, ..\my-project\index.html .
```

Replace `my-project` with the name of your folder.

### 4. Push (send your changes to GitHub)

```bash
git status
git add -A
git commit -m "describe your change"
git push origin main
```

Check `git status` first and make sure `public/galeri/` is listed. The first push can be slow if the photos are large. After the push, Vercel deploys the site again automatically.

### 5. Pull (get the latest changes)

Run this before you start working, especially when other people also edit the repo:

```bash
git pull origin main
```

### Troubleshooting

- **`rejected` or `fetch first` on push:** the repo has newer changes. Run `git pull --rebase origin main`, then `git push origin main`.
- **`CONFLICT`:** open the file named in the message, keep the correct content, and delete the `<<<<<<<`, `=======`, and `>>>>>>>` markers. Then run `git add -A`, `git rebase --continue`, and `git push origin main`.
- **`403` on push:** your account is not an owner or collaborator of the repo. Ask the owner to add you under Settings, Collaborators. Or fork the repo on GitHub, clone your fork, push to a new branch, and open a pull request.

## Running locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the address printed in the terminal, usually `http://localhost:5173`.

Other commands:

```bash
npm run build     # type-check with TypeScript, then build into dist/
npm run preview   # serve the build in dist/
```

`npm run preview` serves the last build, not the files you are editing. Use `npm run dev` while editing.

## Folder structure

```
index.html          page skeleton
src/
  main.ts           page behavior and animation
  bg.ts             network background (Canvas 2D)
  data.ts           class data: students, journey, gallery, music
  style.css         styles, themes, and animation keyframes
public/
  foto/             student and teacher profile photos
  galeri/           gallery photos, one folder per album
  music/            mp3 files
```

## Editing class data

Class data lives in `src/data.ts`. Other page text lives in `index.html`.

| Section | Name in `data.ts` |
|---|---|
| Navigation menu | `NAV` |
| Student list, quotes, and hobbies | `DAFTAR` (read through `MEMBERS`) |
| Class officers | `PENGURUS` and `URUTAN` |
| Activities in the Journey section | `HOPS` |
| Gallery albums | `GALLERY` |
| Tech scrolling text | `STACK` |
| Songs | `PLAYLIST` |

Roll numbers follow the order in `DAFTAR`. Student IDs (NIT) are counted from `NIT_AWAL`, and numbers listed in `NIT_LEWAT` are skipped.

## Adding photos

**Student profile photos.** Put them in `public/foto/`, named after the student in lowercase with spaces replaced by hyphens. For example, `Ivan Nur Rohman` becomes `ivan-nur-rohman.jpg`. Without a file, the card shows initials.

**Teacher photo.** Save it as `public/foto/wali-kelas.jpg`. Without a file, initials are shown.

**Gallery.** Create a folder inside `public/galeri/`, for example `public/galeri/bukber/`, and put the photos in it. Register the album in `GALLERY` with one line per album: the album title and the list of photos.

```ts
["Buka Bersama", ["/galeri/bukber/foto1.jpg", "/galeri/bukber/foto2.jpg"]],
```

Three common mistakes:

- Paths start with `/galeri/`, not `public/galeri/`.
- File names must match exactly, including upper and lower case.
- Every line ends with a comma. A single missing comma stops the whole gallery from showing.

Supported browser formats: jpg, png, webp. `.heic` files from phones must be converted first.

Shrink photos before adding them. Photos straight from a camera can exceed 3000 pixels and weigh down low-end devices. A width of 1600 pixels is enough for a laptop screen.

**Music.** Put mp3 files in `public/music/`, then register them in `PLAYLIST` using the format `[title, artist, "music/file-name.mp3"]`.

## Deployment

The site is hosted on Vercel. When the repo is connected to Vercel, every push to the `main` branch triggers a new deployment. Build settings: command `npm run build`, output folder `dist`.

## Contributing

Every student is welcome to contribute photos or code fixes through a pull request.

1. Fork this repo, or create a new branch.
2. Make your changes, then run `npm run build` to make sure there are no errors.
3. Open a pull request to `main`.

## Contact

- Instagram: [@software.engineers.a](https://www.instagram.com/software.engineers.a/)
- Repo: https://github.com/ItsVanzz/RPL_A-2025-2026
- School: SMKN 2 Subang, Jl. Kapten Piere Tendean Km. 05, Dangdeur, Subang, Kabupaten Subang, West Java 41212, Indonesia
