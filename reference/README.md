# Reference material

Background files the site is built from. Use them as source material, not as the approved source of truth: the site's own data files are that.

| Folder | Contents |
| --- | --- |
| `content/` | `meraki-service-inventory.csv`: every service with its options, prices and times, from Meraki's published menu (snapshot Oct 28, 2026, with the owner's later confirmations). `scripts/generate-services.py` turns it into `src/data/services.generated.ts`, and keeps the working notes apart in `src/data/serviceNotes.generated.ts` |
| `brand/` | Meraki's logo files (`swan.svg`, `meraki-isolated.svg`, `meraki-stacked.svg`), the teal exports, and a lettering file the owner shared |
| `illustration-directions/` | The illustration explorations: the brief, the three directions that were weighed, the decision and the test images |

## Not in this repository

The project's private working files stay out of this public repo and are listed in `.gitignore`: client contacts and agreements, the copy brief and drafted review replies, Meraki's menu PDF, the raw competitor audit, planning files, the full set of Google reviews, and brand photos used only for reference.

Meraki's brand assets, copy and photos are property of Meraki Spa.
