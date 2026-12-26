# Adblock Filter Syntax

Syntax highlighting for Adblock Plus, AdGuard, uBlock Origin, and hosts files. This extension provides language recognition, syntax highlighting, comments, conditional folding, and selection-based editing tools.

## Features

- Network filters, exception rules, regular expressions, and modifiers
- Cosmetic filters, CSS injection, Extended CSS, and uBlock Origin procedural filters
- AdGuard `//scriptlet` rules and uBlock Origin `+js` scriptlets
- Adblock Plus snippets
- AdGuard preprocessor directives, including `!#if`, `!#else`, `!#endif`, and `!#include`
- AdGuard DNS rewrite rules and domain, redirect, and parameter modifiers
- Adblock Plus, AdGuard, and uBlock Origin filter-list headers
- IPv4 and IPv6 hosts-file addresses and hostnames
- Folding for `!#if` through `!#endif` sections
- `!` line comments, including VS Code's Toggle Line Comment command

## Installation

Install the extension from within Visual Studio Code:

1. Open the Extensions view with `Ctrl+Shift+X`.
2. Search for `Adblock Filter Syntax`.
3. Click **Install**.

To install from a packaged VSIX file:

1. Download the `.vsix` package from the GitHub repository's Releases page or the [Open VSX Registry](https://open-vsx.org).
2. Open the Command Palette and run **Extensions: Install from VSIX...**.
3. Select the package file.

## Language Recognition

The extension automatically associates `.adblock` and `.filterlist` files, plus extensionless files named `hosts`, with the **Adblock** language mode. Generic `.txt` files remain Plain Text. To highlight a `.txt` filter list, use the language-mode picker in the VS Code status bar and select **Adblock**.

The language is also available under the `adblock`, `adguard`, and `ublock` aliases. The `hosts` alias applies to hosts-file content.

## Markdown Fences

Use `adblock` or `hosts` after a Markdown fenced-code delimiter to highlight filter rules or hosts entries:

```adblock
||ads.example^$script
```

```hosts
0.0.0.0 ads.example
```

## Adblock Tools

Select text in an Adblock document, right-click, and choose **Adblock Tools**. Editing commands replace only the selected text and are available from the Command Palette.

- **Join Lines with Commas** converts one value per line into a comma-separated list. **Join Lines with Vertical Bars** does the same with `|` separators.
- **Split Comma-Separated Values** and **Split Vertical-Bar-Separated Values** place each value on its own line.
- **Sort Lines: Ascending and Unique** and **Sort Lines: Descending and Unique** sort selected lines in natural order and remove exact duplicate lines. Natural order places `item2` before `item10`.
- **Sort Comma-Separated Values** and **Sort Vertical-Bar-Separated Values** provide the same ascending or descending natural sort and exact deduplication while retaining the original separator.
- **Normalize Rules** trims whitespace, removes empty entries, preserves comment and header lines, and de-dupes the active rules in natural order.

## Data and Privacy

This extension does not collect or transmit user data. It does not collect usage statistics, source code, or personal information, and it includes no analytics, telemetry, or tracking beacons.

All filtering-language processing—such as parsing and editing—runs locally within VS Code. Installing, updating, or using VS Code itself may still be subject to Microsoft’s privacy practices.

## License

Licensed under the [GNU General Public License v3.0](https://github.com/serhiyguryev/black-fox-theme/blob/main/LICENSE)
