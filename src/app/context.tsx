import { createContext, ReactNode, useContext, useRef, useState } from "react";
import { Product } from "./data";
import { flyToCart } from "./cartFlight";
import type { ShapeId } from "./shapes";

export type Language = "fr" | "en";

type SiteContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  cart: Product[];
  addToCart: (product: Product) => void;
  addToCartWithFlight: (product: Product, from: HTMLElement) => void;
  pendingAdds: ReadonlySet<string>;
  selectedShape: ShapeId | null;
  setSelectedShape: (shape: ShapeId | null) => void;
  removeFromCart: (id: string) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr");
  const [cart, setCart] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedShape, setSelectedShape] = useState<ShapeId | null>(null);
  const [pendingAdds, setPendingAdds] = useState<ReadonlySet<string>>(new Set());
  const flights = useRef(new Set<string>());

  const addToCart = (product: Product) => {
    setCart((current) =>
      current.some((item) => item.id === product.id) ? current : [...current, product],
    );
  };

  const removeFromCart = (id: string) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const addToCartWithFlight = (product: Product, from: HTMLElement) => {
    if (flights.current.has(product.id) || cart.some(({ id }) => id === product.id)) return;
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
        addToCart,
        addToCartWithFlight,
        pendingAdds,
        selectedShape,
        setSelectedShape,
        removeFromCart,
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
