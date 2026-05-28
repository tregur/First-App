# FormField

The smallest reusable form unit: a label, a control, and its helper or error message, wired together correctly. This is where Brad Frost's composition becomes concrete — a **molecule** that bonds the `Label` and `Input` atoms into something more useful than either alone, without redefining how those atoms look.

## When to use

- Any time an `Input` (or select/textarea) appears in product UI. The atom is never shipped without this wrapper.
- As the repeating unit inside a larger form organism.

## When not to use

- For a group of related controls that share one label (a set of radios, a date range) — that needs a `<fieldset>`/`<legend>` variant (tracked gap).
- For controls that carry their own label semantics (a standalone switch with adjacent text).

## Anatomy

```
.field
├─ .field__label            → <label for="…">  (+ optional .field__required)
├─ .input                   → the control (atoms/input), id matches the label's `for`
├─ .field__help             → description, wired via aria-describedby
└─ .field__error[role=alert]→ shown when invalid; announced to screen readers
```

## Composition contract (the Brad Frost rule)

- The molecule **wires** atoms; it does not **restyle** them. Invalid/disabled appearance lives in the `Input` atom. This file only handles layout, label, and message.
- The control's `id` MUST match the label's `for`. The control's `aria-describedby` MUST point at the help and/or error element ids.

## Validation pattern

1. Set `aria-invalid="true"` on the control (the Input atom restyles itself).
2. Render `.field__error` with `role="alert"` so the message is announced.
3. The helper text auto-hides when the field is invalid (`:has()`), so only the error is read out.

## Accessibility contract

- Programmatic label association via `for`/`id` — clicking the label focuses the control.
- Description and error are linked with `aria-describedby` so assistive tech reads them with the control.
- Errors use `role="alert"` and never rely on color alone (the danger color is paired with text, and an icon in the preview).
- The required marker is decorative (`aria-hidden`); communicate "required" through the `required` attribute on the control.

## Token references

Reads only `--field-*` component tokens plus shared spacing/type tokens. No raw values. The control surface comes entirely from the Input atom's tokens.

## Known gaps (tracked for the agent)

- No `<fieldset>`/`<legend>` grouping variant (radio groups, checkbox groups, multi-input rows).
- No success/valid confirmation message to mirror the error state.
- No character-counter / live-remaining affordance.
