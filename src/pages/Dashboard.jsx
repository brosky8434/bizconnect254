import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) navigate("/login");
      else setUser(u);
    });
    return () => unsub();
  }, [navigate]);

  const fetchServices = async () => {
    const snap = await getDocs(collection(db, "services"));
    setServices(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  };

  useEffect(() => { if (user) fetchServices(); }, [user]);

  const addService = async (e) => {
    e.preventDefault();
    if (!name || !price) return;
    await addDoc(collection(db, "services"), { name, price });
    setName(""); setPrice("");
    fetchServices();
  };

  const removeService = async (id) => {
    await deleteDoc(doc(db, "services", id));
    fetchServices();
  };

  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  if (!user) return <p className="container">Loading...</p>;

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 className="section-title">Dashboard</h2>
        <button className="btn" onClick={logout}>Logout</button>
      </div>
      <p>Logged in as <strong>{user.email}</strong></p>

      <div className="card" style={{ marginTop: "1.5rem" }}>
        <h3>Add a Service</h3>
        <form onSubmit={addService} style={{ marginTop: "1rem" }}>
          <div className="form-group">
            <label>Service Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Haircut" />
          </div>
          <div className="form-group">
            <label>Price (KSh)</label>
            <input value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g. 300" />
          </div>
          <button className="btn" type="submit">Add Service</button>
        </form>
      </div>

      <h3 style={{ marginTop: "2rem" }}>Your Services</h3>
      <div className="services-grid">
        {services.map((s) => (
          <div key={s.id} className="card">
            <h3>{s.name}</h3>
            <p>KSh {s.price}</p>
            <button className="btn" style={{ marginTop: "0.7rem", background: "#c0392b" }}
                    onClick={() => removeService(s.id)}>Delete</button>
          </div>
        ))}
        {services.length === 0 && <p>No services yet. Add one above.</p>}
      </div>
    </div>
  );
}