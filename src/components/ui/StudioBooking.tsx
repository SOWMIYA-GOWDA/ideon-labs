function RoomPlan() {
  return (
    <svg className="booking-plan" viewBox="0 0 200 72" aria-hidden="true">
      <path d="M0 18h200M0 36h200M0 54h200M20 0v72M40 0v72M60 0v72M80 0v72M100 0v72M120 0v72M140 0v72M160 0v72M180 0v72"
        fill="none" stroke="#b99a7c" opacity=".45" />
      <path d="M18 12h164v48H18z M66 12v48m74-48v48m-74-16H18m122 0h42"
        fill="none" stroke="#60422f" strokeWidth="2" />
      <rect x="67" y="13" width="72" height="46" fill="#e8ceB5" />
      <path d="M89 27h28v18H89z M84 30h3v12h-3zm35 0h3v12h-3zM95 22h16v3H95zm0 25h16v3H95z"
        fill="none" stroke="#753417" strokeWidth="2" />
      <circle cx="131" cy="20" r="3" fill="#9e4a24" />
    </svg>
  );
}


import { useReducer } from "react";
import { studioBookingFixture, type StudioRoom } from "../../content/studioBooking";
import { DemoReset } from "./ProjectDemoControls";

const { days, hours, occupied } = studioBookingFixture;
type Booking = { room: StudioRoom; slot: number | null; confirmed: number | null };
type BookingEvent = { type: "room"; room: StudioRoom } | { type: "slot"; slot: number } | { type: "confirm" } | { type: "reset" };
const initialBooking: Booking = { room: "02", slot: null, confirmed: null };
const label = (slot: number) => `${days[slot % 3]} · ${hours[Math.floor(slot / 3)]}`;

function reserve(state: Booking, event: BookingEvent): Booking {
  switch (event.type) {
    case "room": return { ...initialBooking, room: event.room };
    case "slot": return state.confirmed === null ? { ...state, slot: event.slot } : state;
    case "confirm": return state.confirmed === null && state.slot !== null && !occupied[state.room].includes(state.slot)
      ? { ...state, confirmed: state.slot } : state;
    case "reset": return initialBooking;
  }
}

export function StudioBooking() {
  const [state, dispatch] = useReducer(reserve, initialBooking);
  const { room, slot, confirmed } = state;
  const reserved = occupied[room];
  const conflict = slot !== null && reserved.includes(slot);
  const alternative = conflict ? hours.map((_, index) => index * 3 + slot % 3)
    .find(index => index > slot && !reserved.includes(index)) : undefined;
  const message = confirmed !== null ? "Sample reservation confirmed"
    : conflict ? "Booking conflict" : slot !== null ? "Ready to reserve" : "Select a slot to check availability.";
  return (
    <div className="booking-preview" data-demo="studio-booking">
      <div className="booking-context">
        <label className="booking-room">
          <span className="preview-eyebrow">Campus studios · 19–21 May</span>
          <select className="demo-control" aria-label="Studio" value={room}
            onChange={event => dispatch({ type: "room", room: event.currentTarget.value === "04" ? "04" : "02" })}>
            <option value="02">Studio 02</option><option value="04">Studio 04</option>
          </select>
        </label>
        <DemoReset onReset={() => dispatch({ type: "reset" })} />
      </div>
      <div className="booking-layout">
        <div className="booking-calendar">
          <table>
            <caption>Room availability · Local time</caption>
            <thead><tr><th scope="col">Time</th>{days.map(day => <th key={day} scope="col">{day}</th>)}</tr></thead>
            <tbody>{hours.map((hour, row) => (
              <tr key={hour}><th scope="row">{hour}</th>{days.map((day, col) => {
                const index = row * days.length + col;
                const name = confirmed === index ? "Booked" : reserved.includes(index) ? "Reserved" : "Open";
                return <td key={day}><button type="button" className="booking-slot demo-control"
                  data-status={slot === index && conflict ? "conflict" : name.toLowerCase()}
                  data-slot={index} aria-label={`${day} ${hour}, ${name}`} aria-pressed={slot === index}
                  aria-disabled={confirmed !== null} onClick={() => dispatch({ type: "slot", slot: index })}
                >{name}</button></td>;
              })}</tr>
            ))}</tbody>
          </table>
        </div>
        <div className="booking-summary">
          <p className="preview-eyebrow">Reservation summary</p>
          <RoomPlan />
          <dl><div><dt>Room</dt><dd>Studio {room}</dd></div><div><dt>Selected</dt><dd>{slot === null ? "None" : label(slot)}</dd></div></dl>
          <p className={`booking-result${conflict ? " booking-conflict" : ""}`} role="status"><strong>{message}</strong></p>
          {conflict
            ? alternative === undefined
              ? <p className="booking-action-slot">Try another day.</p>
              : <button className="demo-control booking-action-slot" onClick={() => dispatch({ type: "slot", slot: alternative })}>Use {label(alternative)}</button>
            : <button className="demo-control booking-action-slot" aria-disabled={slot === null || confirmed !== null}
                onClick={() => dispatch({ type: "confirm" })}>Confirm sample booking</button>}
        </div>
      </div>
      <p className="booking-policy"><strong>Fixture check</strong> Reserved slots are predefined. A real API needs an atomic transaction and a database constraint.</p>
    </div>
  );
}
