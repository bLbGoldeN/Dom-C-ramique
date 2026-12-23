import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Product, products } from "./data";
import { flyToCart } from "./cartFlight";
import type { ShapeId } from "./shapes";

export type Language = "fr" | "en";

/** Disponibilité d’une pièce telle que rapportée par /api/availability. */
export type Stock = { remaining: number; held: number };

type SiteContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  cart: Product[];
  quantities: Record<string, number>;
  cartCount: number;
  addToCart: (product: Product) => void;
  addToCartWithFlight: (product: Product, from: HTMLElement) => void;
  pendingAdds: ReadonlySet<string>;
  selectedShape: ShapeId | null;
  setSelectedShape: (shape: ShapeId | null) => void;
  removeFromCart: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  /** Nombre de pièces pouvant encore être achetées maintenant (0 = vendue, réservée ou d’exemple). */
  unitsAvailable: (product: Product) => number;
  /** "demo" | "sold" | "reserved" | null */
  unavailableReason: (product: Product) => "demo" | "sold" | "reserved" | null;
  refreshAvailability: () => Promise<void>;
  clientId: string;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

const CART_KEY = "dom-ceramique-cart-v1";
const CLIENT_KEY = "dom-ceramique-client-v1";

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* navigation privée ou stockage plein : le panier reste simplement en mémoire */
  }
}

function loadClientId(): string {
  const existing = readStorage(CLIENT_KEY);
  if (existing) return existing;
  const id = typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random()).slice(2);
  writeStorage(CLIENT_KEY, id);
  return id;
}

function loadCart(): Record<string, number> {
  try {
    const raw = JSON.parse(readStorage(CART_KEY) ?? "[]") as { id?: unknown; qty?: unknown }[];
    const result: Record<string, number> = {};
    for (const { id, qty } of Array.isArray(raw) ? raw : []) {
      const product = products.find((item) => item.id === id);
      if (product && !product.demo && Number.isInteger(qty) && Number(qty) > 0) {
        result[product.id] = Math.min(Number(qty), product.stock);
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr");
  const [quantities, setQuantities] = useState<Record<string, number>>(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedShape, setSelectedShape] = useState<ShapeId | null>(null);
  const [pendingAdds, setPendingAdds] = useState<ReadonlySet<string>>(new Set());
  const [availability, setAvailability] = useState<Record<string, Stock> | null>(null);
  const [clientId] = useState(loadClientId);
  const flights = useRef(new Set<string>());

  const cart = Object.keys(quantities)
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => !!product && quantities[product.id] > 0);
  const cartCount = cart.reduce((sum, product) => sum + quantities[product.id], 0);

  useEffect(() => {
    writeStorage(CART_KEY, JSON.stringify(Object.entries(quantities).map(([id, qty]) => ({ id, qty }))));
  }, [quantities]);

  const refreshAvailability = useCallback(async () => {
    try {
      const response = await fetch(`/api/availability?client=${encodeURIComponent(clientId)}`);
      if (!response.ok) return;
      const data = (await response.json()) as { items?: Record<string, Stock> };
      if (data.items) setAvailability(data.items);
    } catch {
      /* hors ligne ou fonction absente (développement local) : tout reste affiché comme disponible */
    }
  }, [clientId]);

  useEffect(() => {
    void refreshAvailability();
  }, [refreshAvailability]);

  const unitsAvailable = (product: Product) => {
    if (product.demo) return 0;
    const known = availability?.[product.id];
    if (!known) return product.stock;
    return Math.max(0, known.remaining - known.held);
  };

  const unavailableReason = (product: Product) => {
    if (product.demo) return "demo" as const;
    const known = availability?.[product.id];
    if (known && known.remaining === 0) return "sold" as const;
    if (known && known.remaining - known.held <= 0) return "reserved" as const;
    return null;
  };

  const addToCart = (product: Product) => {
    if (unitsAvailable(product) <= 0) return;
    setQuantities((current) => (current[product.id] ? current : { ...current, [product.id]: 1 }));
  };

  const removeFromCart = (id: string) => {
    setQuantities((current) => {
      const { [id]: _removed, ...rest } = current;
      return rest;
    });
  };

  const setQuantity = (id: string, quantity: number) => {
    const product = products.find((item) => item.id === id);
    if (!product) return;
    const max = Math.max(1, Math.min(product.stock, unitsAvailable(product)));
    setQuantities((current) => ({ ...current, [id]: Math.min(max, Math.max(1, quantity)) }));
  };

  const clearCart = () => setQuantities({});

  const addToCartWithFlight = (product: Product, from: HTMLElement) => {
    if (flights.current.has(product.id) || quantities[product.id] || unitsAvailable(product) <= 0) return;
    flights.current.add(product.id);
    setPendingAdds(new Set(flights.current));
    const land = () => {
      flights.current.delete(product.id);
      addToCart(product);
      setPendingAdds(new Set(flights.current));
    };
    void flyToCart(product, from).then(land, land);
  };

  return (
    <SiteContext.Provider
      value={{
        language,
        setLanguage,
        cart,
        quantities,
        cartCount,
        addToCart,
        addToCartWithFlight,
        pendingAdds,
        selectedShape,
        setSelectedShape,
        removeFromCart,
        setQuantity,
        clearCart,
        unitsAvailable,
        unavailableReason,
        refreshAvailability,
        clientId,
        cartOpen,
        setCartOpen,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used inside SiteProvider");
  return context;
}
