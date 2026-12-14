import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import db from "./db";
import ContactDetails from "./ContactDetails";
import AddContact from "./AddContact";
import EditContact from "./EditContact";
import "./App.css";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadContacts() {
      const q = query(collection(db, "contacts"), orderBy("lastName"));
      const snapshot = await getDocs(q);

      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));

      setContacts(list);
    }

    loadContacts();
  }, []);

  const filteredContacts = contacts.filter((contact) =>
    (contact.firstName + " " + contact.lastName)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>My Contact Book</h1>

      <Link to="/add">+ New Contact</Link>

      <p>
        <input
          type="text"
          placeholder="Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </p>

      {filteredContacts.map((contact) => (
        <p key={contact.id}>
          <Link to={"/contacts/" + contact.id}>
            {contact.firstName} {contact.lastName}
          </Link>
        </p>
      ))}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Contacts />} />
        <Route path="/contacts/:id" element={<ContactDetails />} />
        <Route path="/add" element={<AddContact />} />
        <Route path="/edit/:id" element={<EditContact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;