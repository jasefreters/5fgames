# 5F games

Games designed by a Year 5 class. Pick one from the menu and play in the browser.

**Live site:** https://jasefreters.github.io/5fgames/

- `index.html` is the menu. Each game is a single HTML file, and the menu's `games` list gives its title, designer, emoji and colour.
- To add a game: put its HTML file here and add a line to that list.
- `bull_rush.html` and `rugby_league_26_mason_tyson.html` draw in 3D with three.js, which loads from cdnjs.cloudflare.com, so they need a network that allows that site. The rest have no script files from elsewhere.
- Tests: `node --test tests/*.test.js` (Node 22 and Playwright with Chromium).
