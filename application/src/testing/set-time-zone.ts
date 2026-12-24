// Runs once, before any test: they all happen in the same time zone, whatever the machine. It is not UTC and it has
// daylight saving, so a day computed from UTC or from 24 hours shows as wrong.
export default function setTimeZone() {
  process.env.TZ = "Europe/Paris";
}
