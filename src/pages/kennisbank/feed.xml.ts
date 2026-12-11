// 11-12-2026 ronde 1: RSS-feed met de 30 nieuwste zichtbare uitlegartikelen, zodat Bing, Google en AI-zoekmachines nieuwe uitleg sneller vinden. Alleen titel, adres en datum: geen omschrijving, geen bedragen.
import type { APIRoute } from "astro";
import { SITE } from "../../site.config.ts";
import { ARTIKELEN } from "../../data/artikelen.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = () => {
  const items = ARTIKELEN.filter((a) => !a.verborgen && a.datum)
    .sort((a, b) => (b.datum ?? "").localeCompare(a.datum ?? ""))
    .slice(0, 30)
    .map((a) => {
      const url = `${SITE.url}/kennisbank/${a.slug}/`;
      return `<item><title>${esc(a.titel)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(`${a.datum}T08:00:00Z`).toUTCString()}</pubDate></item>`;
    });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(`Kennisbank ${SITE.bedrijfsnaam}`)}</title><link>${SITE.url}/kennisbank/</link><description>${esc("Uitleg van Rens, dakdekker uit 's-Hertogenbosch, over lekkage, dakgoten, pannen en storm.")}</description><language>nl-nl</language>${items.join("")}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
