import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { AboutPage } from "./pages/AboutPage";
import { CataloguePage } from "./pages/CataloguePage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { InformationPage } from "./pages/InformationPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OrderConfirmedPage } from "./pages/OrderConfirmedPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { ProductPage } from "./pages/ProductPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "catalogue", Component: CataloguePage },
      { path: "catalogue/:productId", Component: ProductPage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "a-propos", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "informations", Component: InformationPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "commande/confirmee", Component: OrderConfirmedPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
