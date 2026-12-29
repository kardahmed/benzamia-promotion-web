import { contact } from "@/content/site";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** Fiche contact : s'ajoute au répertoire du téléphone en un geste. */
export function GET() {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:;${contact.company};;;`,
    `FN:${contact.company}`,
    `ORG:${contact.company}`,
    ...contact.phones.map((p) => `TEL;TYPE=WORK,VOICE:${p.replace(/[^\d+]/g, "")}`),
    `EMAIL;TYPE=WORK:${contact.email}`,
    `URL:${SITE_URL}`,
    "ADR;TYPE=WORK:;;Résidence La Cité;Chlef;;;Algérie",
    `NOTE:${contact.hours.replace(/,/g, "\\,")}`,
    "END:VCARD",
  ];
  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'inline; filename="benzamia-promotion.vcf"',
    },
  });
}
