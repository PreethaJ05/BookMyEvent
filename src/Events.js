import axios from "axios";
import { useEffect, useState } from "react";


function Events() {
  const [events, setEvents] = useState([]);
 

  useEffect(() => {
    axios.get("http://localhost:8080/api/events")
      .then(res => setEvents(res.data));
  }, []);

  const register = (id) => {
    const email = prompt("Enter your email"); // or use logged-in user email
    if (!email) return alert("Email is required");
    axios.post(`http://localhost:8080/api/register?eventId=${id}&email=${email}`)
      .then(res => alert(res.data))
      .catch(err => alert("Error registering"));
  };
  return (
    <div>
      <h2>Events</h2>

      {events.map(e => (
        <div key={e.id} style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
          <h3>{e.name}</h3>
          <p>{e.date} - {e.venue}</p>
          <button onClick={() => register(e.id)}>Register</button>
        </div>
      ))}
    </div>
  );
}

export default Events;