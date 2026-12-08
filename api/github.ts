// ─── /api/github : le calendrier de contributions GitHub, toujours à jour ───
// Lit la page publique github.com/users/<login>/contributions (pas de jeton nécessaire) et renvoie
// { start, counts, total } : start est le premier dimanche, counts un nombre par jour depuis start.
// Le CDN de Vercel garde la réponse une heure, puis la resert pendant qu'il la rafraîchit.
// Les contributions privées n'y figurent que si « Private contributions » est coché sur le profil GitHub.

const LOGIN = 'otousche-crypto';

export const parseContributions = (html: string) => {
  // Chaque case : <td ... data-date="2025-12-07" id="contribution-day-component-0-0" ...>
  // et son infobulle : <tool-tip ... for="contribution-day-component-0-0" ...>3 contributions on December 7th.</tool-tip>
  const tips = new Map<string, number>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([^<]*?)\s*<\/tool-tip>/g)) {
    const n = /^(\d[\d,]*) contributions?/.exec(m[2]);
    tips.set(m[1], n ? Number(n[1].replace(/,/g, '')) : 0);
  }
  const days: [string, number][] = [];
  for (const m of html.matchAll(/<td\b[^>]*ContributionCalendar-day[^>]*>/g)) {
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(m[0])?.[1], id = /\bid="([^"]+)"/.exec(m[0])?.[1];
    if (date && id) days.push([date, tips.get(id) ?? 0]);
  }
  days.sort(([a], [b]) => a.localeCompare(b));
  if (days.length < 300) throw new Error(`calendrier illisible (${days.length} jours)`);
  const counts = days.map(([, n]) => n);
  return { start: days[0][0], counts, total: counts.reduce((a, b) => a + b, 0) };
};

export async function GET() {
  try {
    const res = await fetch(`https://github.com/users/${LOGIN}/contributions`, { headers: { 'user-agent': 'portfolio-calendar' } });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const body = parseContributions(await res.text());
    return new Response(JSON.stringify(body), {
      headers: { 'content-type': 'application/json', 'cache-control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
    });
  } catch (e) {
    // La page garde son instantané intégré : on ne met pas l'erreur en cache longtemps
    return new Response(JSON.stringify({ error: String(e) }), { status: 502, headers: { 'content-type': 'application/json', 'cache-control': 'public, s-maxage=60' } });
  }
}
