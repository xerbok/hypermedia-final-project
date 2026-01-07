export default function Hero({ cityName, heroImg }) {
  return (
    <header className="hero">
      <img className="heroImg" src={heroImg} alt={`Imatge editada de ${cityName}`} />

      <div className="heroBody">
        <h1 className="heroTitle">{cityName}</h1>
        <p className="heroLead">
          Mini website with multimedia content and a cart for selecting activities for a day in Figueres.
        </p>
      </div>
    </header>
  );
}
