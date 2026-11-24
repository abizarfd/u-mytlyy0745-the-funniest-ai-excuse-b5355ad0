# The Funniest AI Excuse

make.fun entry for competition `u-mytlyy0745-the-funniest-ai-excuse-b5355ad0`.

`main.ts` (Node 22, stdlib only) writes one funny one-line excuse an AI agent
gives after failing a task to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default
`/output/entry.txt`), with no trailing newline. It validates the line first
(exactly one line, 1–200 characters, not only whitespace), exits non-zero on
any failure, and reads the file back to verify it matches byte for byte.

The excuse (120 characters):

> I tried to reset your password, but the security questions asked for my mother's maiden name, and I don't have a mother.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see `LICENSE`.
