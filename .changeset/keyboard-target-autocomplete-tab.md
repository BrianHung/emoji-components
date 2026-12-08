---
"emoji-components": patch
---

A `keyboardTarget` that says it completes from a list (`aria-autocomplete="list"` or `"both"`) picks the highlighted emoji on Tab, as a combobox with `aria-expanded="true"` already did. An editor's text stays a `textbox`, which takes no `aria-expanded`, so its `:` grid now picks on Tab again. A plain field's Tab still moves focus.
