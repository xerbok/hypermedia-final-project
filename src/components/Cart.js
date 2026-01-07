export default function Cart({ cityName, items, totals, onRemove, onClear }) {
  return (
    <div>
      <h2 className="h2">Cart</h2>
      <p className="p">Seleccion of activities to do in a day in Figueres.</p>

      {items.length === 0 ? (
        <p className="p">You haven't added anything yet. Go to "Activities" and select an option.</p>
      ) : (
        <>
          <ul className="cartList">
            {items.map((a) => (
              <li key={a.id} className="cartItem">
                <div>
                  <strong>{a.title}</strong>
                  <div className="muted">{a.minutes} min · {a.price}€</div>
                </div>
                <button className="btn" onClick={() => onRemove(a.id)}>Take out</button>
              </li>
            ))}
          </ul>

          <div className="totals">
            <div className="row">
              <span>Total time</span>
              <strong>{totals.totalMinutes} min</strong>
            </div>
            <div className="row">
              <span>Total</span>
              <strong>{totals.totalPrice}€</strong>
            </div>
          </div>

          <div className="cartActions">
            <button className="btn" onClick={onClear}>Clear</button>
            <button className="btn btnPrimary" onClick={() => alert("Reserva simulada ✅")}>Reserve</button>
          </div>
        </>
      )}
    </div>
  );
}
