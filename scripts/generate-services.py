# Usage: python3 scripts/generate-services.py reference/content/meraki-service-inventory.csv src/data/services.generated.ts
import csv, json, sys, re
src, out = sys.argv[1], sys.argv[2]
rows = list(csv.DictReader(open(src, encoding='utf-8')))
fam_slug = lambda f: re.sub(r'[^a-z0-9]+', '-', f.lower().replace('&', 'and')).strip('-')
def num(v):
    v = (v or '').strip()
    try: return float(v) if '.' in v else int(v)
    except ValueError: return None
services = {}
order = []
for r in rows:
    slug = r['Proposed guide URL'].strip('/').split('/')[-1]
    if slug not in services:
        order.append(slug)
        services[slug] = {
            'slug': slug, 'name': r['Service guide'], 'family': fam_slug(r['Service family']),
            'type': r['Type'], 'availabilityNote': r['Availability note'], 'source': r['Source URL'], 'options': []}
    opt = {'name': r['Published option'], 'price': num(r['Web/source price USD'])}
    p2 = num(r['PDF price USD when different'])
    if p2 is not None: opt['pdfPrice'] = p2
    m = num(r['Published minutes'])
    if m: opt['minutes'] = m
    ev = r['Evidence note'].strip()
    if ev and ev != 'Menu-listed; owner confirmation required': opt['note'] = ev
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
print(len(data), 'services,', sum(len(d['options']) for d in data), 'options')
print(sorted(set(d['family'] for d in data)))
