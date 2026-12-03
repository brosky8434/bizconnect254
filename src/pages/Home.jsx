import { Link } from "react-router-dom";

const services = [
  { title: "Barbershops & Salons", text: "Let clients book appointments online." },
  { title: "Restaurants & Food Vendors", text: "Receive orders via WhatsApp instantly." },
  { title: "Clothing Shops", text: "Showcase your products with a catalog." },
  { title: "Phone & Electronics", text: "List devices, prices, and enquiries." },
  { title: "Car Washes", text: "Take bookings and manage slots." }
];

export default function Home() {
  return (
    <div className="container">
      <div className="hero">
        <h1>Take Your Kenyan Business Online 🚀</h1>
        <p>Receive orders and bookings through WhatsApp — simple, fast, and free to start.</p>
        <Link to="/booking" className="btn btn-white">Make a Booking</Link>
      </div>

      <h2 className="section-title" style={{ marginTop: "2.5rem" }}>Who We Serve</h2>
      <div className="services-grid">
        {services.map((s, i) => (
          <div key={i} className="card">
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}