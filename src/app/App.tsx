import { useEffect } from "react";
import { Route, Switch, useLocation } from "react-router-dom";
import { AuthDialog } from "./components/auth";
import { Footer } from "./components/footer";
import { Navbar } from "./components/headers/Navbar";
import { useGlobals } from "./hooks/useGlobals";
import { AboutPage } from "./screens/aboutPage";
import { AdminPage } from "./screens/adminPage";
import { FavoritesPage } from "./screens/favoritesPage";
import { HelpPage } from "./screens/helpPage";
import { HomePage } from "./screens/homePage";
import { NotFoundPage } from "./screens/notFoundPage";
import { OrdersPage } from "./screens/ordersPage";
import { ProfilePage } from "./screens/profilePage";
import { RoomsPage } from "./screens/roomsPage";

export function App() {
  const { pathname } = useLocation();
  const { authOpen } = useGlobals();

  //Bu kod boshqa sahifaga o‘tganda oynani eng tepaga qaytaradi
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Switch>
          <Route exact path="/">
            <HomePage />
          </Route>
          <Route path="/rooms">
            <RoomsPage />
          </Route>
          <Route path="/about">
            <AboutPage />
          </Route>
          <Route path="/help">
            <HelpPage />
          </Route>
          <Route path="/favorites">
            <FavoritesPage />
          </Route>
          <Route path="/profile">
            <ProfilePage />
          </Route>
          <Route path="/orders">
            <OrdersPage />
          </Route>
          <Route path="/admin">
            <AdminPage />
          </Route>
          <Route>
            <NotFoundPage />
          </Route>
        </Switch>
      </main>
      <Footer />
      {authOpen && <AuthDialog />}
    </>
  );
}
