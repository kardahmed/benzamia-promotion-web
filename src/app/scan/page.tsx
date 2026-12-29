import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { MONOGRAM_D } from "@/components/brand";
import { ConstructionFilm, Panorama, ReserveLink } from "@/components/scan";
import {
  contact,
  localPhone,
  routes,
  social,
  telHref,
  virtualTour,
  whatsappHref,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Nous contacter",
  description:
    "Appelez BENZAMIA Promotion, réservez une visite, suivez nos chantiers ou visitez nos appartements témoins à 360°.",
  alternates: { canonical: routes.scan },
  // Page d'arrivée des QR codes : elle ne concurrence pas /contact dans Google.
  robots: { index: false, follow: true },
};

const NETWORKS = [
  {
    key: "facebook",
    name: "Facebook",
    image: "/scan/residence-azhar-ii.jpg",
    position: "36% 50%",
    icon: (
      <>
        <circle cx="12" cy="12" r="9.5" />
        <path d="M12.2 21.3V10.7c0-2 1-2.9 3-2.9M9.3 13h5.5" />
      </>
    ),
  },
  {
    key: "instagram",
    name: "Instagram",
    image: "/scan/la-cite.jpg",
    position: "52% 60%",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <path d="M17 7h.01" />
      </>
    ),
  },
  {
    key: "tiktok",
    name: "TikTok",
    image: "/scan/chantier.jpg",
    position: "45% 50%",
    icon: <path d="M13.5 3v12.3a4 4 0 1 1-4-4M13.5 3c.4 2.9 2.2 4.7 5.2 5" />,
  },
] as const;

const RESIDENCES = [
  {
    name: "La Cité",
    alt: "Résidence La Cité",
    href: `${routes.projets}/residence-la-cite`,
    image: "/scan/residence-la-cite.jpg",
    position: "52% 50%",
  },
  {
    name: "Azhar II",
    alt: "Résidence Azhar II",
    href: `${routes.projets}/residence-azhar-ii`,
    image: "/scan/residence-azhar-ii.jpg",
    position: "34% 50%",
  },
] as const;

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

function WhatsappPaths() {
  return (
    <>
      <path d="M3.5 20.5l1.3-4.4A8.8 8.8 0 1 1 8 19.3z" />
      <path d="M9 8.2c-.3 3.5 3 6.8 6.6 6.8l.9-1.7-2-1.1-1 .8a5 5 0 0 1-2.3-2.3l.8-1-1-2z" />
    </>
  );
}

function Arrow() {
  return (
    <svg {...stroke} width={20} height={20} className="scan-arrow">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function ScanPage() {
  const networks = NETWORKS.filter((n) => social[n.key]);
  const whatsapp = whatsappHref();

  return (
    <main className="scan-page">
      <header className="scan-head">
        <Link href={routes.home} className="scan-logo" aria-label="BENZAMIA Promotion, accueil">
          <svg viewBox="-8 -8 352 1054" width={17} height={52} aria-hidden>
            <path className="scan-trace" pathLength={1} d={MONOGRAM_D} fillRule="evenodd" />
          </svg>
          <span className="scan-logoText scan-rise">
            <span className="scan-logoName">BENZAMIA</span>
            <span className="scan-logoSub">PROMOTION</span>
            <span className="scan-logoSince">Depuis {contact.since}</span>
          </span>
        </Link>
        <h1 className="scan-title">
          <span className="scan-rise">Par où voulez-vous</span>{" "}
          <span className="scan-rise">commencer&nbsp;?</span>
        </h1>
      </header>

      <ConstructionFilm
        className="scan-film"
        src="/scan/la-cite-chantier.mp4"
        poster="/scan/la-cite.jpg"
        alt="La Résidence La Cité, du terrain au bâtiment fini"
      />

      <section aria-label="Nous joindre" className="scan-contact">
        <div className="scan-team scan-rise">
          <p className="scan-teamTitle">
            <span className="scan-bell">
              <span className="scan-wave" aria-hidden />
              <svg {...stroke} width={22} height={22} className="scan-ring">
                <path d="M5 3h3.5l2 5-2.4 1.7a12 12 0 0 0 6.2 6.2L16 13.5l5 2V19a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z" />
              </svg>
            </span>
            Parlez à notre équipe
          </p>
          {contact.phones.map((phone) => (
            <div key={phone} className="scan-row">
              <a href={telHref(phone)} className="scan-call">
                <span className="scan-phone">{localPhone(phone)}</span>
                <span className="scan-action">Appeler</span>
              </a>
              <a
                href={whatsappHref(phone) ?? undefined}
                className="scan-chat"
                aria-label={`Écrire sur WhatsApp au ${localPhone(phone)}`}
              >
                <svg {...stroke} width={24} height={24}>
                  <WhatsappPaths />
                </svg>
              </a>
            </div>
          ))}
          <Link href={routes.home} className="scan-row">
            <span className="scan-address">benzamiapromotion.com</span>
            <span className="scan-action">Visiter</span>
          </Link>
          <a href={`mailto:${contact.email}`} className="scan-row">
            <span className="scan-address">{contact.email}</span>
            <span className="scan-action">Écrire</span>
          </a>
        </div>

        {whatsapp && (
          <a href={whatsapp} className="scan-whatsapp scan-rise">
            <svg {...stroke} width={26} height={26} strokeWidth={1.8}>
              <WhatsappPaths />
            </svg>
            <span>
              <span className="scan-whatsappName">WhatsApp</span>
              <span className="scan-whatsappHint">Écrivez-nous, le message est prêt</span>
            </span>
          </a>
        )}

        <Suspense
          fallback={
            <Link href={routes.reserver} className="scan-reserve scan-rise">
              Réserver ma visite <Arrow />
            </Link>
          }
        >
          <ReserveLink className="scan-reserve scan-rise">
            Réserver ma visite <Arrow />
          </ReserveLink>
        </Suspense>
      </section>

      {networks.length > 0 && (
        <section className="scan-section scan-reveal">
          <h2 className="scan-h2Large">Suivez-nous</h2>
          <div className="scan-networks">
            {networks.map((n) => (
              <a
                key={n.key}
                href={social[n.key]}
                target="_blank"
                rel="noopener"
                className="scan-network"
                aria-label={`Suivre BENZAMIA Promotion sur ${n.name}`}
              >
                <Image
                  src={n.image}
                  alt=""
                  fill
                  sizes="180px"
                  className="scan-breathe"
                  style={{ objectPosition: n.position }}
                />
                <span className="scan-shade" aria-hidden />
                <span className="scan-networkBody">
                  <span className="scan-hop">
                    <svg {...stroke} width={28} height={28}>
                      {n.icon}
                    </svg>
                  </span>
                  <span className="scan-networkName">{n.name}</span>
                  <span className="scan-follow">Suivre</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {virtualTour.enabled && (
        <section className="scan-tour scan-reveal">
          <div className="scan-tourHead">
            <div>
              <h2 className="scan-tourTitle">Entrez, c’est ouvert.</h2>
              <p className="scan-tourLead">Nos appartements témoins F3 et F4</p>
            </div>
            <svg width={60} height={60} viewBox="0 0 68 68" aria-hidden className="scan-badge">
              <g className="scan-spin" fill="none" stroke="#fff" strokeWidth={1.6} strokeLinecap="round">
                <path d="M34 4a30 30 0 0 1 30 30M34 64A30 30 0 0 1 4 34" />
                <path d="M60 29l4 5 4-5M0 39l4-5 4 5" />
              </g>
              <text x={34} y={39.5} textAnchor="middle" fill="#fff" fontWeight={700} fontSize={15}>
                360°
              </text>
            </svg>
          </div>
          <Panorama
            className="scan-pano"
            hintClassName="scan-hint"
            src="/visite-virtuelle/poster.jpg"
            label="Le hall de la résidence à 360°, glissez pour regarder autour"
          />
          <div className="scan-tourFoot">
            <Link href={routes.visiteVirtuelle} className="scan-launch">
              Lancer la visite virtuelle <Arrow />
            </Link>
          </div>
        </section>
      )}

      <section className="scan-section scan-reveal">
        <h2 className="scan-h2">Choisissez votre résidence</h2>
        <div className="scan-residences">
          {RESIDENCES.map((r) => (
            <Link key={r.href} href={r.href} className="scan-residence">
              <span className="scan-photo">
                <Image
                  src={r.image}
                  alt={r.alt}
                  fill
                  sizes="270px"
                  className="scan-breathe"
                  style={{ objectPosition: r.position }}
                />
              </span>
              {r.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="scan-section scan-reveal">
        <h2 className="scan-h2">Venez nous rencontrer</h2>
        <a href={contact.map.link} target="_blank" rel="noopener" className="scan-place">
          <svg {...stroke} width={28} height={28} strokeWidth={1.8} className="scan-pin">
            <path d="M12 21.5s7-6.3 7-11.7a7 7 0 1 0-14 0c0 5.4 7 11.7 7 11.7z" />
            <circle cx="12" cy="9.8" r="2.6" />
          </svg>
          <span className="scan-placeText">
            <span className="scan-placeName">{contact.salesOffice}</span>
            <span className="scan-placeHours">{contact.hours}</span>
          </span>
          <span className="scan-route">Itinéraire</span>
        </a>
        <a
          href={`${routes.scan}/benzamia-promotion.vcf`}
          className="scan-save"
          data-analytics-event="contact_channel_click"
          data-analytics-channel="vcard"
        >
          Enregistrer le contact
        </a>
      </section>

      <p className="scan-signature">{contact.signature}</p>
    </main>
  );
}
