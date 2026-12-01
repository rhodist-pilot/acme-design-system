# Button

A button starts an action on the current page: saving, submitting, confirming,
opening a dialog.

## When to use

Use a Button for an action that happens where the user is. Use one primary
Button per view, for the action most people came to take.

## When not to use

To go to another page, use a link. A Button styled as a link loses the
browser's affordances: open in a new tab, copy the address, middle click.

## Examples

```tsx
<Button onClick={save}>Save changes</Button>
```

```tsx
// The loading state blocks further activation until the work finishes.
<Button loading>Saving…</Button>
```

```tsx
// The disabled state. Prefer explaining why an action is unavailable.
<Button disabled>Unavailable</Button>
```

```tsx
<Button variant="danger" onClick={remove}>
  Delete project
</Button>
```

## Accessibility

Button renders a native `button`, so it is focusable and activates with Enter
and Space without extra work. While loading it sets `aria-busy`.
