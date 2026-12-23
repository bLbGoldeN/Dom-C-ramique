import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { Arrow } from "../components/Icons";
import { ProductCard } from "../components/ProductCard";
import { useSite } from "../context";
import { products } from "../data";
import { NotFoundPage } from "./NotFoundPage";
import { TinyAccents } from "../components/TinyAccents";

export function ProductPage() {
  const { productId } = useParams();
  const { language, cart, addToCart, setCartOpen, unavailableReason } = useSite();
  const product = products.find((item) => item.id === productId);
  const fr = language === "fr";

  useEffect(() => {
    if (product) document.title = `${fr ? product.name : product.nameEn} — DOM Céramique`;
  }, [product, fr]);

  if (!product) return <NotFoundPage />;
  const added = cart.some((item) => item.id === product.id);
  const reason = unavailableReason(product);
  const reasonLabel = {
    demo: fr ? "Pièce d’exemple, non offerte à la vente" : "Example piece, not for sale",
    sold: fr ? "Vendu" : "Sold",
    reserved: fr ? "Réservée, paiement en cours" : "Reserved, payment in progress",
  };

  return (
    <main className="inner-page product-page">
      <section className="product-detail section-padding">
        <div className="product-gallery">
          <img
            alt={fr ? product.name : product.nameEn}
            src={product.image}
            style={{ objectPosition: product.position }}
          />
          <div className="product-gallery-pair">
            <img alt="" src={product.image} style={{ objectPosition: "35% 60%" }} />
            <img alt="" src="/images/process-detail.webp" />
          </div>
        </div>
        <div className="product-info">
          <TinyAccents />
          <Link className="back-link" to="/catalogue">
            ← {fr ? "Retour à la boutique" : "Back to the shop"}
          </Link>
          <p className="eyebrow">
            {product.series} · {product.id}{product.demo && (fr ? " · Démo" : " · Demo")}
          </p>
          <h1>{fr ? product.name : product.nameEn}</h1>
          <p className="product-price">{product.price} $ CAD</p>
          <p className="product-description">
            {product.demo
              ? (fr ? "Pièce fictive illustrée pour essayer la boutique. Elle n’est pas offerte à la vente." : "An illustrated sample for trying out the shop. It’s not available for purchase.")
              : fr
              ? "Une pièce façonnée lentement, dont les légères variations de forme et d’émail témoignent du travail de la main."
              : "A slowly shaped piece whose subtle variations in form and glaze reveal the work of the hand."}
          </p>
          <dl className="spec-list">
            <div>
              <dt>{fr ? "Matière" : "Material"}</dt>
              <dd>{product.clay}</dd>
            </div>
            <div>
              <dt>{fr ? "Dimensions" : "Dimensions"}</dt>
              <dd>{product.size}</dd>
            </div>
            <div>
              <dt>{fr ? "Entretien" : "Care"}</dt>
              <dd>{fr ? "Lavage à la main recommandé" : "Hand washing recommended"}</dd>
            </div>
            <div>
              <dt>{fr ? "Disponibilité" : "Availability"}</dt>
              <dd>
                {product.type === "unique"
                  ? fr
                    ? "Pièce unique"
                    : "One of a kind"
                  : fr
                    ? "Petite série"
                    : "Small batch"}
              </dd>
            </div>
          </dl>
          <button
            className={added || reason ? "button button-dark is-added" : "button button-dark"}
            disabled={added || !!reason}
            onClick={() => {
              addToCart(product);
              setCartOpen(true);
            }}
          >
            {reason
              ? reasonLabel[reason]
              : added
                ? fr
                  ? "Dans votre panier"
                  : "In your cart"
                : fr
                  ? "Ajouter au panier"
                  : "Add to cart"}
            <Arrow />
          </button>
          <div className="fulfillment-note">
            <p>
              <strong>{fr ? "Cueillette gratuite" : "Free pickup"}</strong>
              <br />
              {fr
                ? "À l’atelier, sur rendez-vous à Montréal."
                : "At the studio by appointment in Montréal."}
            </p>
            <p>
              <strong>{fr ? "Livraison au Canada" : "Shipping within Canada"}</strong>
              <br />
              {fr
                ? "Calculée selon votre code postal à la caisse."
                : "Calculated from your postal code at checkout."}
            </p>
          </div>
        </div>
      </section>
      <section className="related-section section-padding">
        <TinyAccents />
        <p className="eyebrow">{fr ? "Dans la même collection" : "From the same collection"}</p>
        <h2>{fr ? "Vous pourriez aussi aimer" : "You may also like"}</h2>
        <div className="catalogue-grid compact">
          {products
            .filter((item) => item.id !== product.id)
            .slice(0, 3)
            .map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
        </div>
      </section>
    </main>
  );
}
