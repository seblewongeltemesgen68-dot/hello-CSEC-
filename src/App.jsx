import { useState, useEffect } from "react";
import { Routes, Route, NavLink } from "react-router";
import Home from "./pages/Home";
import EventDetail from "./pages/EventDetail";
import CreateEvent from "./pages/CreateEvent";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const INITIAL_EVENTS = [
  {
    id: 1,
    name: "Tech Meetup 2027",
    date: "2027-01-15",
    location: "Main Auditorium",
    description: "A casual meetup to share projects and learn about web development."
  },
  {
    id: 2,
    name: "React Study Jam",
    date: "2027-01-22",
    location: "Lab Room 204",
    description: "Hands-on session practicing hooks, routing, and forms together."
  },
  {
    id: 3,
    name: "Open Source Hackathon",
    date: "2027-02-05",
    location: "Innovation Hub",
    description: "Team up for a day to build useful tools and fix beginner-friendly bugs."
  }
];

function App() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem("events");
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  function addEvent(newEvent) {
    const eventWithId = {
      ...newEvent,
      id: Date.now()
    };
    setEvents((prevEvents) => [eventWithId, ...prevEvents]);
  }

  return (
    <div className="app">
      <header className="navbar">
        <h1>EventHub</h1>
        <nav>
          <NavLink to="/" end>Events</NavLink>
          <NavLink to="/create">Create Event</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={<Home events={events} loading={loading} error={error} />}
          />
          <Route
            path="/events/:id"
            element={<EventDetail events={events} loading={loading} />}
          />
          <Route
            path="/create"
            element={<CreateEvent onAddEvent={addEvent} />}
          />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;