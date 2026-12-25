import { Link } from "react-router";

function Home({ events, loading, error }) {
  if (loading) return <p>Loading events...</p>;
  if (error) return <p className="error">{error}</p>;
  if (events.length === 0) return <p>No events yet. Create one!</p>;

  return (
    <section>
      <h2>Upcoming Events</h2>
      <div className="event-grid">
        {events.map((event) => (
          <article key={event.id} className="event-card">
            <h3>{event.name}</h3>
            <p className="meta">
              {event.date} • {event.location}
            </p>
            <p>{event.description}</p>
            <Link to={`/events/${event.id}`} className="btn">
              View Details
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Home;