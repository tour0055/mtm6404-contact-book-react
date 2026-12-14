import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import db from "./db";

function ContactDetails() {
  const { id } = useParams();
  const [contact, setContact] = useState(null);

  useEffect(() => {
    async function loadContact() {
      const snapshot = await getDoc(doc(db, "contacts", id));

      if (snapshot.exists()) {
        setContact(snapshot.data());
      }
    }

    loadContact();
  }, [id]);

  if (!contact) {
    return <p>Loading contact...</p>;
  }

  return (
    <div>
      <h1>Contact Details</h1>

      <p>First Name: {contact.firstName}</p>
      <p>Last Name: {contact.lastName}</p>
      <p>Email: {contact.email}</p>

      <p>
        <Link to={"/edit/" + id}>Edit Contact</Link>
      </p>

      <Link to="/">Back to Contacts</Link>
    </div>
  );
}

export default ContactDetails;