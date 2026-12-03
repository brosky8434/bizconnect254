import { useState } from "react";

const WHATSAPP_NUMBER = "254712345678"; // ← replace with business owner's number

const serviceOptions = [
  "Haircut — KSh 300",
  "Shave — KSh 150",
  "Hair Dye — KSh 800",
  "Full Package — KSh 1000"
];

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: serviceOptions[0],
    date: "",
    time: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleBook = (e) => {
    e.preventDefault();
    const msg = `Hello, I'd like to book:
Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Date: ${form.date}
Time: ${form.time}`;
    const url = `https://wa.me/${2540111841537}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="container">
      <h2 className="section-title">Book an Appointment</h2>
      <form onSubmit={handleBook} className="card">
        <div className="form-group">
          <label>Your Name</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input name="phone" value={form.phone} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Service</label>
          <select name="service" value={form.service} onChange={handleChange}>
            {serviceOptions.map((s, i) => (
              <option key={i}>{s}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Time</label>
          <input type="time" name="time" value={form.time} onChange={handleChange} required />
        </div>
        <button className="btn btn-whatsapp" type="submit">
          Send via WhatsApp
        </button>
      </form>
    </div>
  );
}