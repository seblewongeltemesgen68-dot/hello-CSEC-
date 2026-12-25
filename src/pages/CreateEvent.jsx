import { useState } from "react";
import { useNavigate } from "react-router";

function CreateEvent({ onAddEvent }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    date: "",
    location: "",
    description: ""
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    const today = new Date().toISOString().split("T")[0];

    if (!form.name.trim()) newErrors.name = "Event name is required";
    if (!form.date) {
      newErrors.date = "Date is required";
    } else if (form.date < today) {
      newErrors.date = "Date cannot be in the past";
    }
    if (!form.location.trim()) newErrors.location = "Location is required";
    if (!form.description.trim()) newErrors.description = "Description is required";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onAddEvent(form);
    navigate("/");
  }

  return (
    <section>
      <h2>Create a New Event</h2>
      <form onSubmit={handleSubmit} className="event-form" noValidate>
        <div className="form-group">
          <label htmlFor="name">Event Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p role="alert" className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
          />
          {errors.date && <p role="alert" className="error">{errors.date}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
          />
          {errors.location && <p role="alert" className="error">{errors.location}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
          />
          {errors.description && (
            <p role="alert" className="error">{errors.description}</p>
          )}
        </div>

        <button type="submit" className="btn">Publish Event</button>
      </form>
    </section>
  );
}

export default CreateEvent;