# FormField

> Molecule · `molecules/form-field` · Status: stable · Owner: design-system-agent

The smallest reusable form unit: Label atom + Input atom + helper/error message, wired together. The reference example of Brad Frost composition in this system.

## Live preview

Open `molecules/form-field/preview.html`. Standard, required, invalid, disabled, and a small composed form are all on one page.

## Anatomy

| Part                     | Element                                  |
|--------------------------|------------------------------------------|
| `.field`                 | Flex column wrapper                      |
| `.field__label`          | `<label for="…">`                        |
| `.field__required`       | Decorative required marker               |
| `.input`                 | The control (from `atoms/input`)         |
| `.field__help`           | Description, via `aria-describedby`      |
| `.field__error[role=alert]` | Error message, announced              |

## Composition rule

The molecule **wires** atoms; it never **restyles** them. Invalid/disabled appearance lives in the Input atom. This molecule owns layout, label, and messaging only.

## Use cases this solves well

- Labelled text field (for/id wired)
- Helper / description text
- Inline validation error (announced)
- Required-field affordance
- Wrapping any control (input / select / textarea)
- Propagating invalid state to the control

## Known gaps

- `<fieldset>`/`<legend>` grouping variant
- Success / valid confirmation message
- Character counter / live remaining

## Accessibility

WCAG 2.2 AA. Label associated via `for`/`id`; help + error linked via `aria-describedby`; errors use `role="alert"` and never color alone.

## Tokens consumed

`--field-*` plus shared spacing/type tokens. Control surface comes from the Input atom's `--input-*` tokens.

---
_This page is generated from `molecules/form-field/form-field.notion.md` by the nightly agent. Edit the source file._
