import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import db from "./db";

function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function loadContact() {
      const snapshot = await getDoc(doc(db, "contacts", id));

      if (snapshot.exists()) {
        const contact = snapshot.data();

        setFirstName(contact.firstName);
        setLastName(contact.lastName);
        setEmail(contact.email);
      }
    }

    loadContact();
  }, [id]);

  async function handleUpdate(e) {
    e.preventDefault();

    await updateDoc(doc(db, "contacts", id), {
      firstName: firstName,
      lastName: lastName,
      email: email
    });

    navigate("/contacts/" + id);
  }

  async function handleDelete() {
    await deleteDoc(doc(db, "contacts", id));

    navigate("/");
  }

  return (
    <div>
      <h1>Edit Contact</h1>

      <form onSubmit={handleUpdate}>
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

        <button type="submit">Update Contact</button>
      </form>

      <p>
        <button onClick={handleDelete}>Delete Contact</button>
      </p>

      <Link to={"/contacts/" + id}>Cancel</Link>
    </div>
  );
}

export default EditContact;