import { useMemo, useState } from "react";
import "./App.css";

import Hero from "./components/Hero";
import MediaSection from "./components/MediaSection";
import Activities from "./components/Activities";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

import heroImg from "./assets/images/edited-city.jpg";
import promoVideo from "./assets/video/promo.mp4";
import ambienceAudio from "./assets/audio/ambient.mp3";

export default function App() {
  const cityName = "Figueres (Girona)";

  const activities = useMemo(
    () => [
      { id: "a1", title: "Teatre-Museu Dalí", desc: "The must-see attraction: surreal and unique.", minutes: 90, price: 16 },
      { id: "a2", title: "Castell de Sant Ferran", desc: "Enormous fortress with views and military history.", minutes: 75, price: 7 },
      { id: "a3", title: "Stroll along the Rambla", desc: "Streets, terraces, and downtown atmosphere.", minutes: 40, price: 0 },
      { id: "a4", title: "Museu del Joguet", desc: "Small, curious, and very “nostalgic”.", minutes: 45, price: 8 },
      { id: "a5", title: "Market + local tasting", desc: "Empordan product and a quick stop for a bite to eat.", minutes: 50, price: 10 },
      { id: "a6", title: "Modernist “mini” route", desc: "Facades and details (easy to explore on foot).", minutes: 55, price: 0 },
    ],
    []
  );

  const [selectedIds, setSelectedIds] = useState([]);

  const selectedActivities = useMemo(
    () => selectedIds.map((id) => activities.find((a) => a.id === id)).filter(Boolean),
    [selectedIds, activities]
  );

  const totals = useMemo(() => {
    const totalMinutes = selectedActivities.reduce((acc, a) => acc + a.minutes, 0);
    const totalPrice = selectedActivities.reduce((acc, a) => acc + a.price, 0);
    return { totalMinutes, totalPrice };
  }, [selectedActivities]);

  function addToCart(id) {
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }

  function removeFromCart(id) {
    setSelectedIds((prev) => prev.filter((x) => x !== id));
  }

  function clearCart() {
    setSelectedIds([]);
  }

  return (
    <div className="page">
      <div className="navbar">
        <div className="shell navInner">
          <div className="brand">
            <div className="brandTop">Tourism Promotion · Figueres</div>
            <div className="brandSub">Multimedia final project</div>
          </div>

          <nav className="navLinks" aria-label="Navegació">
            <a className="navLink" href="#media">Multimedia content</a>
            <a className="navLink" href="#cart">Cart</a>
          </nav>
        </div>
      </div>

      <div className="shell">
        <Hero cityName={cityName} heroImg={heroImg} />
      </div>

      <main className="main shell">
        <section id="media" className="section card">
          <MediaSection
            cityName={cityName}
            promoVideo={promoVideo}
            ambienceAudio={ambienceAudio}
          />
        </section>

        <section id="activities" className="section grid2">
          <div className="card">
            <Activities
              cityName={cityName}
              activities={activities}
              selectedIds={selectedIds}
              onAdd={addToCart}
            />
          </div>

          <div id="cart" className="card">
            <Cart
              cityName={cityName}
              items={selectedActivities}
              totals={totals}
              onRemove={removeFromCart}
              onClear={clearCart}
            />
          </div>
        </section>
      </main>

      <div className="shell">
        <Footer cityName={cityName} />
      </div>
    </div>
  );
}
