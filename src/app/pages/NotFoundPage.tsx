import { Link } from "react-router";
import { Arrow } from "../components/Icons";
import { useSite } from "../context";
import { TinyAccents } from "../components/TinyAccents";

export function NotFoundPage() {
  const { language } = useSite();
  const fr = language === "fr";
  return (
    <main className="not-found">
      <p className="eyebrow">404</p>
      <div><TinyAccents /></div>
      <h1>{fr ? "Cette pièce reste à façonner." : "This piece has yet to be shaped."}</h1>
      <Link className="button button-light" to="/">
        {fr ? "Retour à l’accueil" : "Return home"}
        <Arrow />
      </Link>
    </main>
  );
}
