import { useEffect } from "react";
import { CONTACT_EMAIL } from "../shop";
import { useSite } from "../context";
import { Arrow } from "../components/Icons";
import { PageIntro } from "../components/PageIntro";
import { TinyAccents } from "../components/TinyAccents";

export function ContactPage() {
  const { language } = useSite();
  const fr = language === "fr";
  useEffect(() => { document.title = "Contact — DOM Céramique"; }, []);
  const topics = [
    {
      title: fr ? "Une pièce sur mesure" : "A made-to-order piece",
      body: fr
        ? "Objets commémoratifs, services, cadeaux ou projets pour restaurateurs : les commandes personnalisées sont ouvertes en quantité limitée. Parlez-nous de votre idée, des dimensions et de votre échéancier."
        : "Commemorative objects, tableware, gifts or restaurant projects: a limited number of commissions are accepted. Tell us your idea, dimensions and timeline.",
      subject: fr ? "Projet sur mesure" : "Custom project",
    },
    {
      title: fr ? "Une question sur une pièce" : "A question about a piece",
      body: fr
        ? "Matière, dimensions, entretien ou disponibilité : écrivez-nous en précisant le nom ou la référence de la pièce."
        : "Materials, dimensions, care or availability: write to us with the name or reference of the piece.",
      subject: fr ? "Question sur une pièce" : "Question about a piece",
    },
    {
      title: fr ? "Cueillette à Montréal" : "Montréal studio pickup",
      body: fr
        ? "La cueillette à l’atelier est gratuite, sur rendez-vous. Contactez Dominique pour convenir d’un moment. La livraison est offerte au Canada."
        : "Studio pickup is free by appointment. Contact Dominique to arrange a time. Shipping is available within Canada.",
      subject: fr ? "Cueillette à l’atelier" : "Studio pickup",
    },
  ];
  return (
    <main className="inner-page">
      <PageIntro
        eyebrow="Contact · Montréal"
        title={fr ? "Une idée, une envie, un bonjour." : "An idea, a wish, a hello."}
        description={fr
          ? "Une conversation est souvent le début d’une belle pièce. Pour un projet, une question ou une visite à l’atelier, écrivez à Dominique."
          : "A conversation is often the beginning of a beautiful piece. For a project, a question or a studio visit, write to Dominique."}
        scene="letter" color="#65483e"
      />
      <section className="shop-surface section-padding relative py-20 lg:py-28 [&>[data-section-scatter]]:text-[#e8dba6]">
        <TinyAccents />
        <div className="mb-16 grid gap-8 border-b border-linen/25 pb-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-widest">{fr ? "Écrivez-nous" : "Write to us"}</p>
            <a className="inline-flex min-h-11 max-w-full items-center gap-4 break-all font-['Newsreader'] text-3xl underline decoration-1 underline-offset-8 focus-visible:ring-2 md:text-4xl" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL} <Arrow />
            </a>
          </div>
          <p className="max-w-md text-sm leading-7 lg:justify-self-end">{fr
            ? "Le lien ouvre votre application de courriel. Joignez des images d’inspiration à votre message si vous le souhaitez."
            : "The link opens your email application. Feel free to attach inspiration images to your message."}</p>
        </div>
        <div className="grid gap-12 lg:grid-cols-3">
          {topics.map((topic, index) => (
            <article key={topic.subject} className="flex min-w-0 flex-col items-start">
              <span className="mb-6 text-xs tracking-widest">0{index + 1}</span>
              <h2 className="mb-5 font-['Newsreader'] text-3xl">{topic.title}</h2>
              <p className="mb-8 text-sm leading-7">{topic.body}</p>
              <a className="mt-auto inline-flex min-h-11 items-center gap-6 border-b border-linen/60 text-sm focus-visible:ring-2" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(topic.subject)}`}>
                {fr ? "Parlons-en" : "Let’s talk"} <Arrow />
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
