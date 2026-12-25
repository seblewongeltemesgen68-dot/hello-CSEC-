import { useParams, useNavigate, Link } from "react-router";

function EventDetail({ events, loading }) {
  const { id } = useParams();
  const navigate = useNavigate();

  if (loading) return <p>Loading event...</p>;

  const event = events.find((item) => String(item.id) === id);

  if (!event) {
    return (
      <section>
        <h2>Event not found</h2>
        <p>We could not find an event with that ID.</p>
        <Link to="/" className="btn">Back to Events</Link>
      </section>
    );
  }

  return (
    <section className="detail-card">
      <h2>{event.name}</h2>
      <p className="meta"><strong>Date:</strong> {event.date}</p>
      <p className="meta"><strong>Location:</strong> {event.location}</p>
      <p>{event.description}</p>
      <button onClick={() => navigate("/")} className="btn">
        Back to Events
      </button>
    </section>
  );
}

export default EventDetail;