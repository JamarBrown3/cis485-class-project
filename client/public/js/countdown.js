// Weekly sale countdown, from my Xenoblade Countdown.jsx.
// React version: useState held the time left and useEffect ran setInterval.
// Plain JS version: setInterval calls showTimeLeft() every second and
// writes the text straight into the page.

// The sale ends at the coming Sunday midnight, so it restarts every week
const getSaleEnd = () => {
  const end = new Date();
  end.setDate(end.getDate() + ((7 - end.getDay()) % 7) + 1); // the day after Sunday...
  end.setHours(0, 0, 0, 0); // ...at 12:00 AM = Sunday midnight
  return end;
};

// Same math as getTimeLeft() in Countdown.jsx
const getTimeLeft = (endsAt) => {
  const diff = endsAt.getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
};

const countdown = document.getElementById("sale-countdown");
let saleEnd = getSaleEnd();

const showTimeLeft = () => {
  let timeLeft = getTimeLeft(saleEnd);
  if (!timeLeft) {
    saleEnd = getSaleEnd(); // this week's sale ended, start next week's
    timeLeft = getTimeLeft(saleEnd);
  }
  countdown.textContent = `${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s`;
};

showTimeLeft();
setInterval(showTimeLeft, 1000);
