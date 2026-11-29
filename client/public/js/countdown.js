// Holiday sale countdown, from my Xenoblade Countdown.jsx.
// React version: useState held the time left and useEffect ran setInterval.
// Plain JS version: setInterval calls showTimeLeft() every second and
// writes the text straight into the page.

const countdown = document.getElementById("sale-countdown");

// The sale ends January 1st at midnight. The date comes from the server
// (server/config/sale.js) in the data-ends attribute, so the countdown and the
// sale prices always end at the same moment.
const saleEnd = new Date(countdown.dataset.ends);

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

const showTimeLeft = () => {
  const timeLeft = getTimeLeft(saleEnd);
  if (!timeLeft) {
    countdown.textContent = "The holiday sale has ended.";
    clearInterval(timer);
    return;
  }
  countdown.textContent = `${timeLeft.days}d ${timeLeft.hours}h ${timeLeft.minutes}m ${timeLeft.seconds}s`;
};

const timer = setInterval(showTimeLeft, 1000);
showTimeLeft();
