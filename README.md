# React + Vite

## Prettier configuration

Create a `.prettierrc` file in your project root with JSON format.

### Line & Width Options

| Option | Default | Description |
|--------|---------|-------------|
| `"printWidth": 120` | `80` | Max line length before wrapping |
| `"tabWidth": 2` | `2` | Spaces per indentation level |
| `"useTabs": false` | `false` | Use spaces instead of tabs |

### Quotes & Semicolons

| Option | Default | Description |
|--------|---------|-------------|
| `"semi": false` | `true` | No semicolons at end of statements |
| `"singleQuote": true` | `false` | Use `'string'` instead of `"string"` |
| `"jsxSingleQuote": false` | `false` | Use `"string"` in JSX attributes |

### JSX Formatting

| Option | Default | Description |
|--------|---------|-------------|
| `"singleAttributePerLine": false` | `false` | Keep all attributes on one line |
| `"bracketSameLine": true` | `false` | Put `>` on same line as last attribute |

Example with `bracketSameLine: true`:
```jsx
<button
  className="btn"
  onClick={handleClick}>
  Click me
</button>
```

Example with `bracketSameLine: false` (default):
```jsx
<button
  className="btn"
  onClick={handleClick}
>
  Click me
</button>
```

### Other Useful Options

| Option | Default | Description |
|--------|---------|-------------|
| `"trailingComma": "es5"` | `"all"` | Trailing commas in objects/arrays |
| `"bracketSpacing": true` | `true` | Spaces in objects: `{ foo: bar }` |
| `"arrowParens": "avoid"` | `"always"` | `x => x` instead of `(x) => x` |
| `"endOfLine": "lf"` | `"lf"` | Unix line endings (prevents git issues) |

### Ignoring Files

Create `.prettierignore` to skip files:
```
node_modules
dist
build
*.min.js
```

### Format on Save (VS Code)

Add to `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

### CLI Commands

```bash
# Format all files
npx prettier --write .

# Check without changing
npx prettier --check .

# Format specific files
npx prettier --write "src/**/*.{js,jsx}"
``` 

### Prettier's own guide from CLI after installation:

```bash
Usage: prettier [options] [file/dir/glob ...]

By default, output is written to stdout.
Stdin is read if it is piped to Prettier and no files are given.

Output options:

  -c, --check              Check if the given files are formatted, print a human-friendly summary
                           message and paths to unformatted files (see also --list-different).
  -l, --list-different     Print the names of files that are different from Prettier's formatting (see also --check).
  -w, --write              Edit files in-place. (Beware!)

Format options:

  --arrow-parens <always|avoid>
                           Include parentheses around a sole arrow function parameter.
                           Defaults to always.
  --bracket-same-line      Put > of opening tags on the last line instead of on a new line.
                           Defaults to false.
  --no-bracket-spacing     Do not print spaces between brackets.
  --embedded-language-formatting <auto|off>
                           Control how Prettier formats quoted code embedded in the file.
                           Defaults to auto.
  --end-of-line <lf|crlf|cr|auto>
                           Which end of line characters to apply.
                           Defaults to lf.
  --experimental-operator-position <start|end>
                           Where to print operators when binary expressions wrap lines.
                           Defaults to end.
  --no-experimental-ternaries
                           Default behavior of ternaries; keep question marks on the same line as the consequent.
  --html-whitespace-sensitivity <css|strict|ignore>
                           How to handle whitespaces in HTML.
                           Defaults to css.
  --jsx-single-quote       Use single quotes in JSX.
                           Defaults to false.
  --object-wrap <preserve|collapse>
                           How to wrap object literals.
                           Defaults to preserve.
  --parser <flow|babel|babel-flow|babel-ts|typescript|acorn|espree|meriyah|css|less|scss|json|json5|jsonc|json-stringify|graphql|markdown|mdx|vue|yaml|glimmer|html|angular|lwc|mjml>
                           Which parser to use.
  --print-width <int>      The line length where Prettier will try wrap.
                           Defaults to 80.
  --prose-wrap <always|never|preserve>
                           How to wrap prose.
                           Defaults to preserve.
  --quote-props <as-needed|consistent|preserve>
                           Change when properties in objects are quoted.
                           Defaults to as-needed.
  --no-semi                Do not print semicolons, except at the beginning of lines which may need them.
  --single-attribute-per-line
                           Enforce single attribute per line in HTML, Vue and JSX.
                           Defaults to false.
  --single-quote           Use single quotes instead of double quotes.
                           Defaults to false.
  --tab-width <int>        Number of spaces per indentation level.
                           Defaults to 2.
  --trailing-comma <all|es5|none>
                           Print trailing commas wherever possible when multi-line.
                           Defaults to all.
  --use-tabs               Indent with tabs instead of spaces.
                           Defaults to false.
  --vue-indent-script-and-style
                           Indent script and style tags in Vue files.
                           Defaults to false.

Config options:

  --config <path>          Path to a Prettier configuration file (.prettierrc, package.json, prettier.config.js).
  --no-config              Do not look for a configuration file.
  --config-precedence <cli-override|file-override|prefer-file>
                           Define in which order config files and CLI options should be evaluated.
                           Defaults to cli-override.
  --no-editorconfig        Don't take .editorconfig into account when parsing configuration.
  --find-config-path <path>
                           Find and print the path to a configuration file for the given input file.
  --ignore-path <path>     Path to a file with patterns describing files to ignore.
                           Multiple values are accepted.
                           Defaults to [.gitignore, .prettierignore].
  --plugin <path>          Add a plugin. Multiple plugins can be passed as separate `--plugin`s.
                           Defaults to [].
  --with-node-modules      Process files inside 'node_modules' directory.

Editor options:

  --cursor-offset <int>    Print (to stderr) where a cursor at the given position would move to after formatting.
                           Defaults to -1.
  --range-end <int>        Format code ending at a given character offset (exclusive).
                           The range will extend forwards to the end of the selected statement.
                           Defaults to Infinity.
  --range-start <int>      Format code starting at a given character offset.
                           The range will extend backwards to the start of the first line containing the selected statement.
                           Defaults to 0.

Other options:

  --cache                  Only format changed files. Cannot use with --stdin-filepath.
                           Defaults to false.
  --cache-location <path>  Path to the cache file.
  --cache-strategy <metadata|content>
                           Strategy for the cache to use for detecting changed files.
  --check-ignore-pragma    Check whether the file's first docblock comment contains '@noprettier' or '@noformat' to determine if it should be formatted.
                           Defaults to false.
  --no-color               Do not colorize error messages.
  --no-error-on-unmatched-pattern
                           Prevent errors when pattern is unmatched.
  --file-info <path>       Extract the following info (as JSON) for a given file path. Reported fields:
                           * ignored (boolean) - true if file path is filtered by --ignore-path
                           * inferredParser (string | null) - name of parser inferred from file path
  -h, --help <flag>        Show CLI usage, or details about the given flag.
                           Example: --help write
  -u, --ignore-unknown     Ignore unknown files.
  --insert-pragma          Insert @format pragma into file's first docblock comment.
                           Defaults to false.
  --log-level <silent|error|warn|log|debug>
                           What level of logs to report.
                           Defaults to log.
  --require-pragma         Require either '@prettier' or '@format' to be present in the file's first docblock comment in order for it to be formatted.
                           Defaults to false.
  --stdin-filepath <path>  Path to the file to pretend that stdin comes from.
  --support-info           Print support information as JSON.
  -v, --version            Print Prettier version.
```

## React: Loop with Interval/Delay

You can't directly add delays between `.map()` iterations since it's synchronous. Here are common approaches:

### Option 1: Stagger Rendering with State (Most common for UI)

```jsx
import { useState, useEffect } from "react"

const NavBar = () => {
  const [displayedItems, setDisplayedItems] = useState(0)

  useEffect(() => {
    if (displayedItems < navItems.length) {
      const timer = setTimeout(() => {
        setDisplayedItems(prev => prev + 1)
      }, 500) // 500ms delay between each item
      return () => clearTimeout(timer)
    }
  }, [displayedItems])

  return (
    <ul>
      {navItems.slice(0, displayedItems).map(route => (
        <Link key={route.id} route={route} />
      ))}
    </ul>
  )
}
```

**How it works:**
- `displayedItems` starts at 0
- `useEffect` runs whenever `displayedItems` changes
- After 500ms, it increments `displayedItems` by 1
- `.slice(0, displayedItems)` shows only items up to that count
- Items appear one by one with 500ms delay

### Option 2: CSS Animation Delay (Simpler for styling)

```jsx
const links = () =>
  navItems.map((route, index) => (
    <Link
      key={route.id}
      route={route}
      style={{ animationDelay: `${index * 0.2}s` }}
    />
  ))
```

Then in your CSS:
```css
li {
  animation: slideIn 0.3s ease forwards;
  animation-fill-mode: backwards;
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}
```

**How it works:**
- Each item gets a different `animationDelay` based on its index
- Item 0: 0s delay, Item 1: 0.2s delay, Item 2: 0.4s delay, etc.
- All items exist in DOM immediately, but animate in sequentially
- `animation-fill-mode: backwards` keeps items hidden until their delay passes

### Option 3: Async/Promise-based (For data fetching with delays)

```jsx
const fetchWithDelay = async () => {
  const results = []
  for (const route of navItems) {
    await new Promise(resolve => setTimeout(resolve, 500))
    results.push(<Link key={route.id} route={route} />)
  }
  return results
}
```

**How it works:**
- Uses `for...of` loop instead of `.map()` to allow `await`
- `await new Promise(resolve => setTimeout(resolve, 500))` pauses for 500ms
- Each item is processed sequentially with a delay

### Which to use?

| Approach | Best for |
|----------|----------|
| Option 1 (State) | Progressive rendering, loading states |
| Option 2 (CSS) | Visual animations, no logic changes |
| Option 3 (Async) | API calls, data fetching with rate limiting |