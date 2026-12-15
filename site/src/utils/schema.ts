import type { Business, HoursRow } from '../data/types';

const DAYS_SV = ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'];
const DAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function dayIndex(label: string): number {
  const norm = label.trim().toLowerCase();
  return DAYS_SV.findIndex((d) => norm.startsWith(d));
}

/** Omvandlar svenska öppettidsrader till schema.org-specifikationer. */
export function openingHoursSpecification(rows: HoursRow[]) {
  const out: { '@type': 'OpeningHoursSpecification'; dayOfWeek: string[]; opens: string; closes: string }[] = [];
  for (const row of rows) {
    if (row.closed) continue;
    const time = /(\d{1,2})[–-](\d{1,2})/.exec(row.time);
    if (!time) continue;
    const opens = `${time[1].padStart(2, '0')}:00`;
    const closes = `${time[2].padStart(2, '0')}:00`;

    const parts = row.day.split(/[–-]/);
    if (parts.length === 1) {
      const i = dayIndex(parts[0]);
      if (i < 0) continue;
      out.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: [DAYS_EN[i]], opens, closes });
    } else {
      const from = dayIndex(parts[0]);
      const to = dayIndex(parts[1]);
      if (from < 0 || to < 0) continue;
      const days: string[] = [];
      for (let i = from; ; i = (i + 1) % 7) {
        days.push(DAYS_EN[i]);
        if (i === to) break;
      }
      out.push({ '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens, closes });
    }
  }
  return out;
}

export function localBusinessSchema(b: Business, canonical: string, image: string) {
  const type = b.brand === 'karsbjer' || b.brand === 'baicha' ? 'CafeOrCoffeeShop' : 'HairSalon';
  const [postalCode, city] = b.visit.address.line2.split(' ');
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: b.name,
    description: b.seo.description,
    url: canonical,
    image,
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.visit.address.line1,
      postalCode,
      addressLocality: city ?? 'Örebro',
      addressCountry: 'SE'
    },
    ...(b.visit.phone ? { telephone: b.visit.phone } : {}),
    ...(b.visit.phone ? { openingHoursSpecification: openingHoursSpecification(b.visit.hours) } : {})
  };
}
