# TextField

A TextField collects one line of text.

## When to use

For a name, an email address, a search term: anything short. For more than
one line, use a text area.

## Examples

```tsx
<TextField label="Email" type="email" value={email} onChange={setEmail} />
```

```tsx
// The error state is announced when it appears.
<TextField label="Email" value={email} onChange={setEmail} error="Enter an email address" />
```

```tsx
// The disabled state.
<TextField label="Workspace" value="acme" onChange={() => {}} disabled />
```

## Accessibility

Every TextField has a visible label tied to its input. The hint and the error
message describe the input, and the error is announced as an alert.
