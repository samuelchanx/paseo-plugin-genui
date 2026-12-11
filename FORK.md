# Local fork workflow

This checkout is the daemon's **directory install** for plugin id `genui`.
Edit here, then typecheck, test, and reload:

```bash
cd /Users/sc/workdev/paseo/paseo-plugin-genui
npm run typecheck
npm test
paseo plugin reload genui
```

## Remotes

| Remote | Repository |
|---|---|
| `upstream` | [anh-chu/paseo-plugin-genui](https://github.com/anh-chu/paseo-plugin-genui) |
| `origin` | [samuelchanx/paseo-plugin-genui](https://github.com/samuelchanx/paseo-plugin-genui) |

## Branches

- `main` - track `upstream/main` only (fast-forward when pulling upstream).
- `local-patches` - local commits on top of upstream; default working branch.

## Pull upstream, keep patches

```bash
git fetch upstream
git checkout main
git merge --ff-only upstream/main
git checkout local-patches
git rebase main
npm ci
npm run typecheck
npm test
paseo plugin reload genui
git push origin local-patches
```
