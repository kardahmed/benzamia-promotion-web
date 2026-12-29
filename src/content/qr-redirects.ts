/*
 * QR codes imprimés : `/q/<support>` → `/scan`, avec le support dans les UTM.
 * Exemples : /q/voiture-01, /q/carte, /q/panneau-la-cite.
 * L'adresse imprimée reste courte (code plus facile à lire) et chaque support
 * est compté séparément. Redirection temporaire : la cible peut changer sans
 * réimprimer, et le navigateur ne la garde pas en mémoire.
 */
export const qrRedirects = [
  {
    source: "/q/:support([a-z0-9-]{1,40})",
    destination: "/scan?utm_source=qr&utm_medium=offline&utm_campaign=:support",
    permanent: false,
  },
];
