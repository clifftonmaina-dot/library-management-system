import { useState } from 'react';

function SpaceBookingPage() {
  const [space, setSpace] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const today = new Date().toLocaleDateString('en-CA');

  const handleSubmit = (event) => {
    event.preventDefault();

    setMessage('');
    setError('');

    if (endTime <= startTime) {
      setError('End time must be later than start time.');
      return;
    }

    setMessage(
      'Your booking details have been validated. A space-booking API still needs to be added to save this booking.'
    );
  };

  return (
    <main className="booking-page">
      <form className="booking-form" onSubmit={handleSubmit}>
        <h1>Book a Library Space</h1>
        <p>Choose a space and your preferred booking time.</p>

        {error && <p className="error-message">{error}</p>}
        {message && <p className="success-message">{message}</p>}

        <label htmlFor="space">Select a space</label>
        <select
          id="space"
          value={space}
          onChange={(event) => setSpace(event.target.value)}
          required
        >
          <option value="">Choose a space</option>
          <option value="Study Room 1">Study Room 1</option>
          <option value="Study Room 2">Study Room 2</option>
          <option value="Discussion Room">Discussion Room</option>
          <option value="Computer Lab">Computer Lab</option>
        </select>

        <label htmlFor="date">Booking date</label>
        <input
          id="date"
          type="date"
          min={today}
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />

        <label htmlFor="startTime">Start time</label>
        <input
          id="startTime"
          type="time"
          value={startTime}
          onChange={(event) => setStartTime(event.target.value)}
          required
        />

        <label htmlFor="endTime">End time</label>
        <input
          id="endTime"
          type="time"
          value={endTime}
          onChange={(event) => setEndTime(event.target.value)}
          required
        />

        <button type="submit">Submit Booking Request</button>
      </form>
    </main>
  );
}

export default SpaceBookingPage;