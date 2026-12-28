# Agent material evaluation — 2026-12-28, tokens of the product and `[hidden]` in a theme rule

Model: `claude-sonnet-5-5`. Thresholds: trigger ≥ 0.9, compliance ≥ 0.85.

Changes evaluated since `v0.1.0-beta.50`: guideline OE-01 in `own-elements`, which lets an element of the application read the names its theme declares in `tokens` and refuses a color repeated per scheme in the application's stylesheet; the row and the order of the `theme-app` skill on a value of the product no family reads, and its step on a theme rule, which may select `[hidden]` and reads a property under the application's prefix only where the theme declares it. Two runs restricted to one case each, with the snippet, one run per binding (`--runs 1 --case brand-theme --condition with`, then `--case own-element`), over the tarballs of `ceb9bf2e`.

| Case        | Binding | Trigger | Compliance | Cost (USD) |
| ----------- | ------- | ------- | ---------- | ---------- |
| brand-theme | react   | yes     | 4/4        | 0.33       |
| brand-theme | angular | yes     | 4/4        | 0.32       |
| own-element | react   | yes     | 3/3        | 0.75       |
| own-element | angular | yes     | 3/3        | 0.85       |

| Skill          | Runs with snippet | Trigger with | Compliance with | Cost (USD) | Verdict |
| -------------- | ----------------- | ------------ | --------------- | ---------- | ------- |
| theme-app      | 2                 | 1.00         | 1.00            | 0.65       | meets   |
| compose-screen | 2                 | 1.00         | 1.00            | 1.60       | meets   |

Neither case asks for a token of the product or for a rule on `[hidden]`: the runs show that the changed text still leads to the right theme and the right element, not that an agent writes the two new forms.
