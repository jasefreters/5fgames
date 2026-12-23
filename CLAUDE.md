# 5F games: guidance for changes

Games designed by a Year 5 class, each one HTML file, listed on the menu in `index.html`. Static on GitHub Pages (`main`, root).

- **Ask first.** Anything that changes how the site looks or works is shown to Jason as a plain before-and-after, and waits for a yes. Tests, notes and fixes nobody sees can go ahead.
- **Except Ice Skate Win** (Jason's decision, December 2026). When Jason or Hazel asks for a change to `ice_skate_win.html`, build it, run the tests below, put it live on `main` without asking again, then say what changed. Still ask first about anything they didn't ask for, changes to any other game or the menu, and anything that could put personal details on the site.
- Australian spelling. Plain words, no Oxford comma.
- This repository and its website are public: no student information, passwords or private details.
- **The names on the games stay** (Jason's decision, December 2026). First names only, never surnames, photos or anything else about a student.
- These are the students' own games. Fix what's broken; don't redesign their ideas.
- Keep a game's file name once it's on the menu, because students share the links.
- A new game needs its own file and one line in the `games` list in `index.html`.

## Before publishing

`node --test tests/*.test.js` opens the menu and every game on it. Run it with `OFFLINE=1` in front too: every game must open with other websites blocked, as on a school network.
