const { useState } = React;

export function EventRSVPForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [attendees, setAttendees] = useState(1);
  const [dietaryPreferences, setDietoryPreferences] = useState();
  const [guests, setGuests] = useState(false)
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true)
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Number of Attendees:
          <input
            type="number"
            min="1"
            onChange={(e) => setAttendees(e.target.value)}
            value={attendees}
            required
          />
        </label>
        <label>
          Dietary Preferences:
          <input
            type="checkbox"
            value={dietaryPreferences}
            onChange={(e) => setDietoryPreferences(e.target.value)}
            required
          />
        </label>
        <label>
          Bringing additional guests:
          <input
            type="text"
            onChange={(e) => setGuests(e.target.checked)}
            required

          />
        </label>

          <button type="submit">Submit RSVP</button>
      </form>

      {submitted && (
        <div>
        <h2>RSVP Submitted!</h2>
          <p>Name: {name}</p>
          <p>Email: {email}</p>
          <p>Number of Attendees: {attendees}</p>
          <p>Dietary Preferences: {dietaryPreferences} || "None"</p>
          <p>Bringing Others: "Yes" || "No"</p>
        </div>
      )}
    </div>
  );
}
