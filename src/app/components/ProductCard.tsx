import { useRef, useState } from "react";
import { Link } from "react-router";
import { Product } from "../data";
import { useSite } from "../context";

export function ProductCard({ product, compact = false, allowRemove = false }: { product: Product; compact?: boolean; allowRemove?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);
  const { language, cart, addToCart, removeFromCart } = useSite();
  const addButton = useRef<HTMLButtonElement>(null);
  const added = cart.some((item) => item.id === product.id);
  const name = language === "fr" ? product.name : product.nameEn;

  if (compact) {
    return (
      <article className="min-w-0">
        <Link to={`/catalogue/${product.id}`} className="group block">
          <div className="product-image-wrap aspect-[2/1]!">
            {imageFailed ? (
              <div className="grid h-full place-items-center bg-linen p-2 text-center text-sm text-ink">{language === "fr" ? "Photo indisponible" : "Photo unavailable"}</div>
            ) : (
              <img alt="" className="product-image" src={product.image} style={{ objectPosition: product.position }} onError={() => setImageFailed(true)} />
            )}
          </div>
          <p className="mt-2 text-xs tracking-wide">{product.series} · {product.id}</p>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-2">
            <h3 className="font-['Newsreader'] text-xl leading-tight group-hover:underline">{name}</h3>
            <span className="text-sm">{product.price} $</span>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link to={`/catalogue/${product.id}`}>
          <img
            alt={`${name}, ${product.series}`}
            className="product-image"
            src={product.image}
            style={{ objectPosition: product.position }}
          />
        </Link>
        <span className="product-status">
          {product.type === "unique"
            ? language === "fr"
              ? "Pièce unique"
              : "One of a kind"
            : language === "fr"
              ? "Petite série"
              : "Small batch"}
        </span>
        <div className={allowRemove ? "absolute right-3 bottom-3 flex gap-2" : undefined}>
          {allowRemove && added && (
            <button
              type="button"
              className="grid min-h-11 min-w-11 place-items-center border border-[#a39d8a] bg-ink text-xl text-linen hover:bg-[#30372e]"
              aria-label={language === "fr" ? `Retirer ${name} du panier` : `Remove ${name} from cart`}
              onClick={() => {
                removeFromCart(product.id);
                requestAnimationFrame(() => addButton.current?.focus());
              }}
            >
              <span aria-hidden="true">−</span>
            </button>
          )}
          <button
            ref={addButton}
            className={`quick-add ${added ? "is-added" : ""} ${allowRemove ? "static!" : ""}`}
            disabled={added}
            onClick={() => addToCart(product)}
          >
            {added ? (language === "fr" ? "Ajouté" : "Added") : language === "fr" ? "Ajouter" : "Add"}
            <span>{added ? "✓" : "+"}</span>
          </button>
        </div>
      </div>
      <div className="product-meta">
        <div>
          <p>
            {product.series} · {product.id}
          </p>
          <Link to={`/catalogue/${product.id}`}>
            <h3>{name}</h3>
          </Link>
        </div>
        <span>{product.price} $</span>
      </div>
    </article>
  );
}
