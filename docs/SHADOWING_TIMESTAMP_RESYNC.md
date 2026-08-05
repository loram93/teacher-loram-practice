# Shadowing Timestamp Resynchronization

The shadowing extracts 2–5 were moved back four seconds from the previous
adjustment.

| Extract | Previous | Updated |
|---|---:|---:|
| Getting cold feet is very common. | 00:42 | 00:38 |
| You just have to remember… | 00:47 | 00:43 |
| I've known them separately… | 02:16 | 02:12 |
| I would like to raise my glass… | 02:28 | 02:24 |

The end point of every extract was also moved back four seconds, preserving the
original duration.

## Publish

```bash
git status
git add .
git commit -m "Resynchronize shadowing timestamps"
git push
```
