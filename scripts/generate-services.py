# Usage: python3 scripts/generate-services.py reference/content/meraki-service-inventory.csv src/data/services.generated.ts
#
# Writes two files. services.generated.ts is what the website reads, so everything in it can end up in a page's source:
# it holds names, prices, times and two plain flags. serviceNotes.generated.ts, beside it, keeps the working notes
# (where a price came from, what still needs checking) for the library only. Never import it from a page.
import csv, json, sys, re
src, out = sys.argv[1], sys.argv[2]
rows = list(csv.DictReader(open(src, encoding='utf-8')))
fam_slug = lambda f: re.sub(r'[^a-z0-9]+', '-', f.lower().replace('&', 'and')).strip('-')
def num(v):
    v = (v or '').strip()
    try: return float(v) if '.' in v else int(v)
    except ValueError: return None
services = {}
notes = {}
order = []
PDF_ONLY = re.compile(r'\s+—\s+PDF only$')
for r in rows:
    slug = r['Proposed guide URL'].strip('/').split('/')[-1]
    if slug not in services:
        order.append(slug)
        services[slug] = {
            'slug': slug, 'name': r['Service guide'], 'family': fam_slug(r['Service family']),
            'type': r['Type'], 'options': []}
        notes[slug] = {'availabilityNote': r['Availability note'], 'source': r['Source URL'], 'options': {}}
    published = r['Published option']
    name = PDF_ONLY.sub('', published)
    opt = {'name': name, 'price': num(r['Web/source price USD'])}
    working = {}
    p2 = num(r['PDF price USD when different'])
    if p2 is not None: working['pdfPrice'] = p2
    m = num(r['Published minutes'])
    if m: opt['minutes'] = m
    ev = r['Evidence note'].strip()
    if ev and ev != 'Menu-listed; owner confirmation required': working['note'] = ev
    if re.search(r'PDF.only', f'{published} {ev}', re.I): opt['printedMenuOnly'] = True
    if ev.startswith('Package total'): opt['packageTotal'] = True
    if any(o['name'] == name for o in services[slug]['options']): sys.exit(f'{slug}: two options called "{name}"')
    if working: notes[slug]['options'][name] = working
    services[slug]['options'].append(opt)
data = [services[s] for s in order]
with open(out, 'w', encoding='utf-8') as f:
    f.write('// Generated from reference/content/meraki-service-inventory.csv (menu snapshot Oct 28, 2026).\n')
    f.write('// Every price, time and availability note needs owner confirmation before launch.\n')
    f.write('// Regenerate rather than hand-editing.\n')
    f.write("import type { ServiceRecord } from './services';\n\n")
    f.write('export const serviceRecords: ServiceRecord[] = ')
    f.write(json.dumps(data, ensure_ascii=False, indent=2))
    f.write(';\n')
with open(re.sub(r'services(?=\.generated)', 'serviceNotes', out), 'w', encoding='utf-8') as f:
    f.write('// Generated from reference/content/meraki-service-inventory.csv, with services.generated.ts.\n')
    f.write('// Working notes for the library only. Do not import this from a page: it would put the notes in the page source.\n')
    f.write("import type { ServiceNotes } from './serviceNotes';\n\n")
    f.write('export const serviceNoteRecords: Record<string, ServiceNotes> = ')
    f.write(json.dumps(notes, ensure_ascii=False, indent=2))
    f.write(';\n')
print(len(data), 'services,', sum(len(d['options']) for d in data), 'options')
print(sorted(set(d['family'] for d in data)))
