import { useEffect } from "react";
import { Link } from "react-router";
import { useSite } from "../context";
import { TinyAccents } from "../components/TinyAccents";

export const informationTopics = [
  { id: "conditions", fr: "Conditions", en: "Terms" },
  { id: "livraison", fr: "Livraison", en: "Shipping" },
  { id: "confidentialite", fr: "Confidentialité", en: "Privacy" },
] as const;

export function InformationPage() {
  const { language } = useSite();
  const fr = language === "fr";
  useEffect(() => {
    document.title = "Informations — DOM Céramique";
  }, []);

  const descriptions = fr ? [
    "Les pièces sont façonnées à la main. De légères variations de forme, de dimensions ou d’émail font partie de leur caractère. Les prix sont affichés en dollars canadiens; la page de paiement indique les taxes applicables, s’il y a lieu, et les frais de livraison. Pour une commande sur mesure, les détails, le prix et les délais sont convenus directement avec l’atelier. Pour toute question sur un retour ou une pièce endommagée, communiquez avec Dominique en indiquant la référence de la pièce. Vos droits prévus par la loi demeurent applicables.",
    "La livraison est offerte au Canada seulement. Les frais sont indiqués avant la confirmation de la commande. La cueillette à l’atelier à Montréal est gratuite, sur rendez-vous. Si une pièce arrive endommagée, gardez l’emballage et contactez l’atelier avec des photos de la pièce et du colis.",
    "Les renseignements que vous communiquez à l’atelier servent à répondre à vos demandes et, le cas échéant, à préparer votre commande et sa livraison ou sa cueillette. Pour demander l’accès à vos renseignements ou leur rectification, écrivez à l’atelier. Le paiement est traité par Stripe : l’atelier ne reçoit ni ne conserve votre numéro de carte, et Stripe traite vos renseignements de paiement selon sa propre politique de confidentialité.",
  ] : [
    "Pieces are handmade. Small variations in shape, dimensions, or glaze are part of their character. Prices are in Canadian dollars; the payment page shows applicable taxes, if any, and shipping charges. For custom work, details, price, and timing are agreed directly with the studio. For questions about a return or damaged piece, contact Dominique with the piece reference. Your statutory rights still apply.",
    "Shipping is available within Canada only. Shipping charges are shown before order confirmation. Free pickup is available by appointment at the Montréal studio. If a piece arrives damaged, keep the packaging and contact the studio with photos of the piece and parcel.",
    "Information you share with the studio is used to respond to inquiries and, where applicable, to arrange your order and its delivery or pickup. To request access to or correction of your information, write to the studio. Payment is processed by Stripe: the studio does not receive or keep your card number, and Stripe handles your payment information under its own privacy policy.",
  ];

  return (
    <main className="inner-page">
      <div className="section-padding bg-[#263b32] py-12">
        <TinyAccents />
        <p className="text-sm uppercase tracking-widest">DOM Céramique</p>
        <h1 className="mt-4 font-['Newsreader'] text-5xl md:text-6xl">{fr ? "Informations pratiques" : "Shop information"}</h1>
        <nav aria-label={fr ? "Sur cette page" : "On this page"} className="mt-4 flex flex-wrap gap-x-6">
          {informationTopics.map((topic) => <a key={topic.id} href={`#${topic.id}`} className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">{topic[language]}</a>)}
        </nav>
      </div>
      <div className="section-padding bg-linen py-10 text-ink">
        {informationTopics.map((topic, index) => (
          <section key={topic.id} id={topic.id} className="max-w-3xl scroll-mt-[calc(var(--header-height)+1rem)] border-b border-ink/20 py-6" aria-labelledby={`${topic.id}-title`}>
            <div className="flex items-center justify-between gap-4">
              <h2 id={`${topic.id}-title`} className="font-['Newsreader'] text-3xl">{topic[language]}</h2>
              <TinyAccents />
            </div>
            <p className="mt-3 text-sm leading-7">{descriptions[index]}</p>
          </section>
        ))}
        <Link to="/contact" className="mt-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:ring-2">{fr ? "Joindre l’atelier" : "Contact the studio"}</Link>
      </div>
    </main>
  );
}
