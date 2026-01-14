// Countdown ends at the start of April 26, 2026 (local time)
const sailDateISO = "2026-04-26T00:00:00";

const sailDate = new Date(sailDateISO);
const pad2 = (n) => String(n).padStart(2, "0");

function formatLocalDate(d) {
  return d.toLocaleString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function tick() {
  const now = new Date();
  const ms = sailDate.getTime() - now.getTime();
  const status = document.getElementById("status");

  if (Number.isNaN(sailDate.getTime())) {
    if (status) status.textContent = "Invalid date format";
    return;
  }

  if (ms <= 0) {
    setText("days", "0");
    setText("hours", "00");
    setText("mins", "00");
    setText("secs", "00");
    if (status) status.textContent = "🚢 It’s cruise time!";
    return;
  }

  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  setText("days", String(days));
  setText("hours", pad2(hours));
  setText("mins", pad2(mins));
  setText("secs", pad2(secs));

  if (status) status.textContent = "Next up: check-in, docs, packing list ✅";
}

setText("year", String(new Date().getFullYear()));
setText("sailDateText", formatLocalDate(sailDate));

tick();
setInterval(tick, 1000);
