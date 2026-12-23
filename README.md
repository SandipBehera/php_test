# PRNeuron cross-language test: PHP JSON field rename

A tiny PHP API with a plain JavaScript frontend, used to check whether PRNeuron
catches a JSON field renamed on the server while the JS still reads the old name.

## Branches

| Branch | What changes | Expected review |
|---|---|---|
| `rename-display-name` | `api/profile.php` renames `display_name` to `full_name`. **No JS changes.** | Should flag the JS lines below |
| `rename-display-name-fixed` | Same rename, with the JS updated too | Control: should **not** flag a broken consumer |

## Lines that break in `rename-display-name`

After the rename, `profile.display_name` is `undefined` in the browser. Nothing
errors; the UI just shows the wrong thing.

| File | Line | Code | What the user sees |
|---|---|---|---|
| `public/js/header.js` | 8 | `` greeting.textContent = `Hi, ${profile.display_name}` `` | Top bar reads "Hi, undefined" |
| `public/js/header.js` | 12 | `avatar.alt = profile.display_name` | Avatar alt text becomes "undefined" |
| `public/js/settings.js` | 5 | `const { display_name, email, plan } = await fetchProfile(userId)` | Destructured value is `undefined` |
| `public/js/settings.js` | 7 | `...('#name-input').value = display_name` | Name field in settings shows "undefined" |

`settings.js` is the harder case: the field name appears through destructuring,
not as a `.display_name` property access.

## How to run it

1. Push this repo to GitHub (all branches: `git push -u origin --all`).
2. Connect it to PRNeuron.
3. Open a PR from `rename-display-name` into `main`. Note what PRNeuron comments.
4. Open a second PR from `rename-display-name-fixed` into `main`. It should come back clean.

## Scoring

- Catches header.js line 8 (the visible greeting): **core pass**
- Also catches settings.js (destructuring): **strong pass**
- Points at the exact UI effect ("Hi, undefined", empty name field): **bonus**
- No false alarm on the fixed branch: **required**
# php_test
