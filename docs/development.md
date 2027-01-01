# Development

## Requirements

You need Node.js 24 or newer and [worktrunk](https://worktrunk.dev) (`wt`) for worktrees. The Node.js version for development is pinned in `.node-version`.

## Layout

```text
apps/
  cli/        fitral command, launchd agent and Claude Code skill
  daemon/     loopback HTTP server, page and document storage, live updates and page list
tests/        integration tests and their helpers
```

Node.js runs the TypeScript sources of the daemon and the CLI directly, without a build.

## Worktrees

The repository is bare. Git data is in `fitral/git`, and each branch has its own folder next to it.

```text
fitral/
  git/        bare repository
  main/       worktree of main
  <branch>/   worktrees made by wt
```

Run `git` and `wt` from a worktree, not from `fitral/`.

```bash
wt switch --create <branch>   # new branch and its worktree
wt switch <branch>            # go to an existing one
wt list
wt remove                     # remove the current worktree
```

## OpenSpec

Run `openspec` from the root of a worktree.

```bash
openspec list
openspec validate <change> --strict
```

The schema and shared rules come from the `backtrail` preset in `../../openspec-presets`, a local repository next to `fitral/`. Without it, `openspec` commands fail.

## Installing

```bash
./apps/cli/fitral install
```

This copies the code to the home folder, starts the daemon under launchd, and adds the `fitral` command and a skill for Claude Code. After that, fitral works without the repository.

To update fitral or return to an older version, run the same command from the commit you want. Settings, pages and their documents stay as they are.

### Controlling the Daemon

```bash
fitral status
fitral stop     # until `fitral start`, also after a reboot
fitral start
```

After a crash, launchd restarts the daemon in about 10 seconds. The daemon runs on the Node.js that installed it. If you remove that version, install fitral again.

### Installed Files

| Path | Content |
| :--- | :--- |
| `~/.local/share/fitral/app` | Installed code |
| `~/.local/share/fitral/config.json` | [Settings](#settings) |
| `~/.local/share/fitral/data/documents.db` | [Documents of the pages](#page-documents) |
| `~/.local/share/fitral/run/fitral.sock` | Socket between the command and the daemon |
| `~/.local/bin/fitral` | Link to the command in the installed code |
| `~/.claude/skills/fitral` | Copy of the skill from `apps/cli/skill` |
| `~/Library/LaunchAgents/localhost.fitral.plist` | launchd job |
| `~/Library/Logs/fitral.log` | Daemon log |

Every install replaces the whole skill, so change it in the repository, not in the installed copy. If `CLAUDE_CONFIG_DIR` is set, the skill goes to `skills/fitral` in that folder. Without a Claude Code folder, the install skips the skill and says so.

> [!WARNING]
> A temporary `HOME` does not isolate `install`. launchd has one `localhost.fitral` job per user, so the install would replace the real one, and launchd would still start the daemon with your real `HOME`.

## Running the Daemon

### Running a Separate Copy

Run the code from the repository with a temporary `HOME` and its own port. The installed fitral keeps running, and its pages stay as they are.

```bash
export FITRAL_COPY="$(mktemp -d)"
mkdir -p "$FITRAL_COPY/.local/share/fitral"
echo '{ "port": 47617 }' > "$FITRAL_COPY/.local/share/fitral/config.json"
HOME="$FITRAL_COPY" npm run daemon      # http://fitral.localhost:47617, Ctrl+C to stop
```

In another terminal, set `FITRAL_COPY` to the same folder and pass it as `HOME` to every command, including those below. Without it, the command changes the pages of the installed fitral.

```bash
HOME="$FITRAL_COPY" ./apps/cli/fitral status
HOME="$FITRAL_COPY" ./apps/cli/fitral publish report.html
```

To check an update from an older version, start the daemon from a worktree of `main` and publish pages. Then stop it and start the new code with the same `HOME`.

> [!WARNING]
> Do not run `fitral install`, `start` or `stop` for a separate copy. They control the launchd job of the installed fitral even with a temporary `HOME`.

### Files

The daemon keeps its files in `~/.local/share/fitral`. Published pages are in `pages`, and the command reaches the daemon through the socket `run/fitral.sock`. When the daemon starts, it removes what interrupted publications left there.

### Publishing a Page

Give the command an HTML file or a folder with `index.html`.

```bash
node apps/cli/src/main.ts publish report.html --name q4-report
```

Publishing the same path again replaces the page. To replace a page that was published from another path, pass `--name`.

A published page that is open in a tab reloads by itself after it is replaced. For this, the daemon adds a script to HTML that opens in a tab. The stored file does not change.

### Managing Pages

The home page lists all published pages and updates by itself without a reload. The other commands use the page name.

```bash
node apps/cli/src/main.ts list
node apps/cli/src/main.ts open q4-report     # opens the home page without a name
node apps/cli/src/main.ts delete q4-report   # cannot be undone, the original stays
```

A page that has [documents](#page-documents) is deleted only with `--with-data`, together with them.

On the home page, a page is deleted by the button on its card. fitral asks to confirm and warns if the page has documents. If the first document appears after that, fitral deletes nothing and asks again with the warning.

### Page Order

To move a page on the home page, drag it by the button on the right of its card. From the keyboard, move the focus to this button and press the up or down arrow.

A new page comes first, and an updated one keeps its place. The order is in `~/.local/share/fitral/pages/order.json` and survives restarts and updates of fitral. `fitral list` does not use it and shows the last published pages first.

### Access to the Home Page

Over the network, only the home page can change the order and delete pages. The daemon compares the `Origin` header with the address of the home page. Programs outside the browser can forge this header.

The home page does not open in a frame and runs only the script of fitral. Its `Content-Security-Policy` is in `apps/daemon/src/homePage.ts`. The home page loads nothing that this policy does not list.

## Page Documents

Every page can have its own documents. A document is a JSON object with a collection and an `id`. The first document creates its collection.

Documents belong to the page name. They stay when another file is published under this name.

### From the Terminal

```bash
fitral db read q4-report                      # all documents of the page
fitral db read q4-report tasks                # one collection
fitral db read q4-report tasks a1             # one document
fitral db write q4-report < changes.jsonl
```

`db read` prints one document per line.

```json
{"collection":"tasks","id":"a1","data":{"done":true}}
```

`db write` reads one change per line.

```json
{"op":"set","collection":"tasks","id":"a1","data":{"text":"Call Ann","done":false}}
{"op":"merge","collection":"tasks","id":"a1","data":{"done":true}}
{"op":"delete","collection":"tasks","id":"a2"}
```

`set` replaces the whole document, and `merge` changes only the given fields. Both create a missing document.

`merge` also changes only the given fields inside nested objects, at any depth. For example, `{"nodes":{"a":{"x":10}}}` changes `x` in the entry `a` and keeps its other fields and the other entries. Any other value, including an array, replaces the old one whole.

`null` is stored as a value and does not remove the field. An empty object does not clear a nested object. To replace a nested object whole, write `null` and then the new object in the same set of changes.

```json
{"op":"merge","collection":"boards","id":"b1","data":{"filter":null}}
{"op":"merge","collection":"boards","id":"b1","data":{"filter":{"tag":"home"}}}
```

To remove a field from the document itself, write the whole document with `set`.

The changes apply in order. If one line is wrong, nothing is written, and the error names the line. A written change cannot be undone. To keep a copy, save the output of `db read`.

### From a Page

A page works with its own documents through a module that fitral serves at the address of the page.

```html
<script type="module">
  import { db } from "/.fitral/db.js";

  db.watch("tasks", (documents) => {
    // [{ id: "a1", data: { text: "Call Ann", done: false } }]
  });

  await db.write([
    { op: "merge", collection: "tasks", id: "a1", data: { done: true } },
  ]);
</script>
```

`db.watch` calls the function with all documents of the collection at once and after every change, wherever the change was made. The tab does not reload.

`db.watch` returns a function that stops these calls. Other calls of `db.watch` keep working.

```js
let stop = db.watch("tasks", showTasks);
stop();
```

To get only some of the documents, pass the values of their top-level fields in `where`.

```js
db.watch("items", { where: { date: "2026-12-24", filed: false } }, showItems);
```

A document matches if it has all these fields with the same values. The types must be the same too, so `"1"`, `1` and `true` are different. Values are strings, finite numbers, `true` or `false`. If the filter is wrong, `db.watch` throws an error that names the reason.

To change the filter, for example to show another day, start the new watcher before you stop the old one. In this order the tab keeps its connection.

```js
let stop;

function showDay(date) {
  let stopPrevious = stop;
  stop = db.watch("items", { where: { date } }, showItems);
  stopPrevious?.();
}
```

`db.write` takes the same changes as `fitral db write` and writes all of them or none. It resolves when they are saved, and otherwise rejects with an error.

Tabs and windows have a few limits:

- A tab in the background gets no changes. It reads the current documents when it is shown again.
- A tab of a deleted page cannot write. If a new page is published under the same name, the old tab can write to it while it stays in the background.
- A window with a watched collection keeps two connections, and browsers usually allow six per address. Keep no more than two windows of such a page on the screen. A third one can stay without documents, and then no window gets or saves changes until you close or hide one of them.

### Storage and Access

The documents of all pages are in one SQLite file, `~/.local/share/fitral/data/documents.db`. It is not encrypted, but only the user can open its folder. Only the daemon works with the file, and the command asks the daemon over the socket.

Over the network, only the page itself can change its documents. The daemon compares the `Origin` header with the address of the page. Programs outside the browser can forge this header.

Versions of fitral without `fitral db` do not know about documents. If such a version deletes a page, its documents stay in the file, and the next page with this name gets them.

## Settings

Settings are in `~/.local/share/fitral/config.json`. The file is optional.

```json
{ "port": 5000 }
```

| Setting | Default | Value |
| :--- | :--- | :--- |
| `port` | `47616` | A whole number from 1024 to 65535 |

The daemon reads the file when it starts, so run `fitral stop` and `fitral start` after a change. If a value is wrong or another program uses the port, fitral does not start and names the file and the setting.

## Checking a Change

Install the development tools once per worktree.

```bash
npm install
```

Then check types and run all tests from the root.

```bash
npm run check
```

| Tests | Location | What they do | Command |
| :--- | :--- | :--- | :--- |
| Unit | `*.test.ts` next to the code | Call functions directly and start no servers or commands | `npm run test:unit` |
| Integration | `tests/` | Start the real daemon or run the real `fitral` command | `npm run test:integration` |

All tests run on the Node.js test runner, use a temporary `HOME` and never call the real `launchctl`. launchd and the browser are [checked separately](#checking-on-a-real-mac).

Integration tests have three helpers in `tests/testing`:

- `createTestMac` runs the real commands with a temporary `HOME` and a fake `launchctl`.
- `openTab` runs the script of a tab and the `db.js` module without a browser and connects them to the real daemon.
- `openHomeTab` does the same with the script of the home page. The document comes from `happy-dom`, which has no layout, so check in headless Chrome how dragging looks.

To run `db.js` and the script of the home page, integration tests need the `--experimental-vm-modules` flag of Node.js. The npm scripts add it. Add it yourself when you run one file.

## Checking on a Real Mac

Check what the tests cannot, which is tabs in headless Chrome, launchd, and access to protected folders. These notes come from macOS 27.2 and Chrome 159.

Check pages against [a separate copy](#running-a-separate-copy), not the installed fitral, which holds the user's real pages. Install fitral only if the change affects launchd, `install` or access to protected folders. Agents ask the user first.

### launchd

To check the restart after a crash, find the process and kill it.

```bash
launchctl print gui/$(id -u)/localhost.fitral
kill -9 <pid>
```

`fitral stop` leaves the plist in place and disables the job in launchd. To see whether the job is disabled, run `launchctl print-disabled gui/$(id -u)`.

### Protected Folders

Pages from the desktop, documents and downloads are published without errors if the terminal can read these folders. The daemon needs no access, because the command copies the files.

### Browser

Check pages only in headless Chrome. Other browsers and VoiceOver are not part of the check.

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --remote-debugging-port=9222 --user-data-dir="$(mktemp -d)"
```

Control it over the Chrome DevTools Protocol. `*.fitral.localhost` opens without changes to `/etc/hosts`.

To leave the installed fitral alone, run the daemon with a temporary `HOME` and a free port in its `config.json`. Give the same `HOME` to the commands that publish and delete pages.

**Isolation.** First make sure that a page can load its own files and a script from an address outside fitral. Otherwise a broken test looks like working isolation. Then check how Chrome and fitral treat requests to another page:

- Chrome rejects `fetch` with a `TypeError`, even in `no-cors` mode.
- A script from another page fires `error` and does not run.
- A page never learns that fitral refused its write to another page. `fetch` fails with the same `TypeError`, while `sendBeacon` and a form report nothing. Check with `fitral db read` that the documents are the same.
- A sandboxed frame sends `Origin: null`, and fitral refuses its writes too.
- Requests to move or delete a page from anywhere but the home page end in the same way. A form opens the response, so the user sees the reason, but the page still does not learn it.
- A frame with the home page shows an error page with the address `chrome-error://chromewebdata/`, and the console names `frame-ancestors`. Put another published page in a second frame to make sure that frames work.

**Live updates.** A new tab hides the previous one, and a hidden tab gets no changes. To keep the previous tab visible, open the new one with `newWindow: true` in `Target.createTarget`. To open a tab in the background, use `background: true`. `Target.activateTarget` shows a hidden tab. Playwright keeps all its tabs visible, so check hidden tabs without it.

Chrome can restore a page from memory when the user goes back to it. The page does not load again, but `db.watch` gives it the current documents.

**Dragging.** Headless Chrome drags pages with `Input.dispatchMouseEvent`, but differs from a real mouse:

- Escape from `Input.dispatchKeyEvent` does not cancel the drag. Turn on `Input.setInterceptDrags` and send `dragCancel` with `Input.dispatchDragEvent`. In Playwright, `keyboard.press("Escape")` does this.
- With `Input.dispatchDragEvent` and in Playwright, the first event on a new element is `dragenter` without `dragover`. Move the pointer once more over the same card, or the line stays in the old place.
- Touches from `Input.dispatchTouchEvent` do not start a drag.

**Accessibility.** `Accessibility.getFullAXTree` returns the names of buttons and the text of announcements. It does not show how a screen reader reads them.

**Test tools.** A page can send its results with `fetch` to a small server on `127.0.0.1`, so you do not need the developer tools of the browser. A page from this server can also play the part of a foreign website.

To count the requests and connections of `db.js`, replace `fetch` and `EventSource` on the page before it imports the module. To see the connections that are really open, run `lsof -nP -iTCP:47616 -sTCP:ESTABLISHED`. It prints two lines for each one, and a connection without requests disappears after a few seconds.
