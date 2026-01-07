export default function Activities({ cityName, activities, selectedIds, onAdd }) {
  return (
    <div>
      <h2 className="h2">Activities in {cityName}</h2>
      <p className="p">
        Select the activities you want to do for a day in Figueres.
      </p>

      <div className="activitiesGrid">
        {activities.map((a) => {
          const selected = selectedIds.includes(a.id);
          return (
            <article key={a.id} className="activity">
              <div className="activityTop">
                <h3 className="activityTitle">{a.title}</h3>
                <span className="tag">{a.minutes} min · {a.price}€</span>
              </div>

              <p className="activityDesc">{a.desc}</p>

              <button className={`btn ${selected ? "" : "btnPrimary"}`} onClick={() => onAdd(a.id)} disabled={selected}>
                {selected ? "Added" : "Add to cart"}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
