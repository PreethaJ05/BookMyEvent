import axios from "axios";
import { useEffect, useState } from "react";

function MyRegistrations() {
  const [events, setEvents] = useState([]);
  const email = localStorage.getItem("user");

  useEffect(() => {
    axios.get(`http://localhost:8080/api/register/my?email=${email}`)
      .then(res => setEvents(res.data))
      .catch(err => console.log(err));
  }, [email]);

  return (
    <div>
      <h2>My Registered Events</h2>
      {events.length === 0 && <p>No registered events yet.</p>}
      {events.map(e => (
        <div key={e.id}>
          <h3>{e.name}</h3>
          <p>{e.date} - {e.venue}</p>
        </div>
      ))}
    </div>
  );
}

export default MyRegistrations;