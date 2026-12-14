import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import db from "./db";

function AddContact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const newContact = await addDoc(collection(db, "contacts"), {
      firstName: firstName,
      lastName: lastName,
      email: email
    });

    navigate("/contacts/" + newContact.id);
  }

  return (
    <div>
      <h1>New Contact</h1>

      <form onSubmit={handleSubmit}>
        <p>
          <label>First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </p>

        <p>
          <label>Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </p>

        <p>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </p>

        <button type="submit">Add Contact</button>
      </form>

      <Link to="/">Back to Contacts</Link>
    </div>
  );
}

export default AddContact;