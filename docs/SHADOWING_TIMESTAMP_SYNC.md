# Shadowing Timestamp Synchronization

The start and end points for shadowing extracts 2–5 were moved forward by
eight seconds.

| Extract | Previous | Updated |
|---|---:|---:|
| Getting cold feet is very common. | 00:34 | 00:42 |
| You just have to remember… | 00:39 | 00:47 |
| I've known them separately… | 02:08 | 02:16 |
| I would like to raise my glass… | 02:20 | 02:28 |

The end timestamp of each extract was also moved forward by eight seconds so
the original clip duration remains unchanged.

## Publish

```bash
git status
git add .
git commit -m "Synchronize shadowing timestamps"
git push
```
