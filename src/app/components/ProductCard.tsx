import { useRef, useState } from "react";
import { Link } from "react-router";
import { Product } from "../data";
import { useSite } from "../context";

export function ProductCard({ product, compact = false, allowRemove = false }: { product: Product; compact?: boolean; allowRemove?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);
  const addButton = useRef<HTMLButtonElement>(null);
  const { language, cart, addToCartWithFlight, removeFromCart, pendingAdds, unavailableReason } = useSite();
  const reason = unavailableReason(product);
  const added = cart.some((item) => item.id === product.id);
  const pending = pendingAdds.has(product.id);
  const name = language === "fr" ? product.name : product.nameEn;
  const reasonLabel = {
    demo: language === "fr" ? "Exemple" : "Example",
    sold: language === "fr" ? "Vendu" : "Sold",
    reserved: language === "fr" ? "Réservée" : "Reserved",
  };
  const action = reason ? reasonLabel[reason] : pending ? (language === "fr" ? "Ajout…" : "Adding…") : added ? (language === "fr" ? "Ajouté" : "Added") : language === "fr" ? "Ajouter" : "Add";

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
          {imageFailed ? (
            <div className="grid h-full place-items-center bg-linen p-3 text-center text-sm text-ink">{language === "fr" ? "Photo indisponible" : "Photo unavailable"}</div>
          ) : (
            <img alt={`${name}, ${product.series}`} className="product-image" src={product.image} style={{ objectPosition: product.position }} loading="lazy" onError={() => setImageFailed(true)} />
          )}
        </Link>
        <span className="product-status">
          {product.type === "unique"
            ? language === "fr"
              ? "Pièce unique"
              : "One of a kind"
            : language === "fr"
              ? "Petite série"
              : "Small batch"}
          {product.demo && (language === "fr" ? " · Démo" : " · Demo")}
        </span>
        <div className="absolute right-3 bottom-3 inline-flex border border-[#a39d8a] bg-ink text-sm text-linen">
          {allowRemove && (
            <button
              type="button"
              className="grid min-h-11 min-w-11 place-items-center border-r border-linen/25 text-lg enabled:hover:bg-[#3a4337] disabled:cursor-not-allowed! disabled:bg-[#282a25] disabled:text-[#969387] focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-linen"
              aria-label={language === "fr" ? `Retirer ${name} du panier` : `Remove ${name} from cart`}
              disabled={!added}
              onClick={() => {
                removeFromCart(product.id);
                addButton.current?.focus();
              }}
            >
              <span aria-hidden="true">−</span>
            </button>
          )}
          <button
            ref={addButton}
            type="button"
            className={`inline-flex min-h-11 min-w-24 items-center justify-between gap-2 px-3 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-linen ${added ? "bg-[#303b2f]" : ""} ${added || pending || reason ? "cursor-default!" : "hover:bg-[#3a4337]"} ${reason ? "bg-[#282a25] text-[#969387]" : ""}`}
            aria-label={`${action} — ${name}`}
            aria-disabled={added || pending || !!reason}
            aria-busy={pending}
            onClick={(event) => {
              if (!added && !pending && !reason) addToCartWithFlight(product, event.currentTarget);
            }}
          >
            {action}
            <span aria-hidden="true" className="text-base">{added ? "✓" : pending || reason ? "" : "+"}</span>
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
