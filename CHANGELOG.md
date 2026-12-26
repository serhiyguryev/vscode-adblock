# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.5] - 2026-12-27

### Added
- **Adblock Tools**: Added a selection-based **Adblock Tools** context submenu with commands to join, split, sort, and normalize filter-rule text.
- **Selection Joining and Splitting**: Added comma and vertical-bar variants for joining selected lines and splitting delimited values.
- **Natural Sorting**: Added ascending and descending sort commands for lines and comma- or vertical-bar-separated values, with exact duplicate removal.
- **Rule Normalization**: Added a normalization command that trims whitespace, removes blank entries, preserves comments and headers, de-duplicates active rules, and sorts rule blocks naturally.
- **Markdown Fences**: Added syntax highlighting for `adblock` and `hosts` fenced-code blocks.
- **Hosts Alias**: Added the `hosts` language alias for hosts-file content.

### Fixed
- **Rule Normalization**: Preserved comments and headers in place while sorting only the surrounding rule blocks.
- **Sorting**: Ensured natural numeric ordering places values such as `item2` before `item10`.
- **Line Handling**: Handled trailing line endings consistently across join, sort, and normalization commands.

### Changed
- **Editing Behavior**: Restricted selection tools to Adblock documents and replaced only the selected text.
- **Command Organization**: Grouped repeated editing operations under the dedicated **Adblock Tools** submenu.
- **Coverage**: Expanded the grammar and command coverage for Adblock Plus, AdGuard, uBlock Origin, and hosts files.

## [1.1.0] - 2026-11-30

### Added
- **Hosts File Support**: Added recognition for IPv4 and IPv6 hosts-file addresses and hostnames, including the extensionless `hosts` filename.
- **Scriptlet Highlighting**: Added highlighting for AdGuard `//scriptlet` rules and uBlock Origin `+js` scriptlets.
- **Preprocessor Highlighting**: Added support for AdGuard directives and filter-list hints, including conditional sections and includes.

### Changed
- **Foldable Conditions**: Added conditional folding for `!#if` through `!#endif` sections.
- **Comments**: Added support for `!` line comments and VS Code's Toggle Line Comment command.

## [1.0.0] - 2026-08-08

### Added
- **General Availability**: Promoted the extension to official 1.0.0 General Availability.
- **Adblock Plus Rules**: Added highlighting for network filters, exception rules, regular expressions, modifiers, cosmetic filters, CSS rules, and snippets.
- **AdGuard Rules**: Added highlighting for CSS injection, Extended CSS, DNS rewrites, domain and redirect modifiers, and preprocessor directives.
- **uBlock Origin Rules**: Added highlighting for procedural cosmetic filters, scriptlets, and uBlock-specific syntax.

### Changed
- **Language Aliases**: Added `adblock`, `adguard`, `ublock`, and `hosts` language aliases.
- **File Recognition**: Associated `.adblock` and `.filterlist` files with the Adblock language mode.

## [0.0.8] - 2026-06-07

### Added
- **Filter-List Headers**: Added highlighting for Adblock Plus, AdGuard, and uBlock Origin filter-list header lines.
- **Extended Syntax**: Expanded highlighting across network rules, exception rules, regular expressions, cosmetic rules, comments, and operator characters.

## [0.0.4] - 2026-05-10

### Added
- **Initial Preview**: Added initial Adblock language registration and basic filter-list syntax highlighting.
- **Basic Comments**: Added support for `!` line comments.
