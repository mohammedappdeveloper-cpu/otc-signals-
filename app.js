const enableButton =
  document.getElementById("enableNotifications");

const testButton =
  document.getElementById("testNotification");

const statusText =
  document.getElementById("notificationStatus");

const soundEnabled =
  document.getElementById("soundEnabled");

async function enableNotifications() {

  if (!("Notification" in window)) {
    statusText.textContent =
      "المتصفح لا يدعم الإشعارات";
    return;
  }

  if ("serviceWorker" in navigator) {
    await navigator.serviceWorker.register("./sw.js");
  }

  const permission =
    await Notification.requestPermission();

  if (permission === "granted") {
    statusText.textContent =
      "تم السماح بالإشعارات على هذا الجهاز";
  } else {
    statusText.textContent =
      "لم يتم السماح بالإشعارات";
  }
}

function playSound() {

  if (!soundEnabled.checked) return;

  const AudioContext =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContext) return;

  const audio = new AudioContext();
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();

  oscillator.frequency.value = 880;
  gain.gain.value = 0.15;

  oscillator.connect(gain);
  gain.connect(audio.destination);

  oscillator.start();

  oscillator.stop(audio.currentTime + 0.4);
}

async function sendTestNotification() {

  if (Notification.permission !== "granted") {
    statusText.textContent =
      "يجب تفعيل الإشعارات أولاً";
    return;
  }

  playSound();

  const registration =
    await navigator.serviceWorker.ready;

  await registration.showNotification(
    "OTC SIGNALS",
    {
      body:
        "هذا إشعار تجريبي لنظام تنبيهات التداول.",
      tag: "test-notification"
    }
  );

  addSignal(
    "EUR/USD OTC",
    "CALL",
    "تجريبية"
  );
}

function addSignal(symbol, direction, type) {

  const container =
    document.getElementById("signals");

  const empty =
    container.querySelector(".empty");

  if (empty) empty.remove();

  const signal = document.createElement("div");
  signal.className = "signal";

  const title = document.createElement("strong");
  title.className =
    direction === "CALL" ? "call" : "put";

  title.textContent =
    symbol + " — " + direction;

  const detail = document.createElement("p");
  detail.textContent =
    "مدة الصفقة: 5 دقائق | " + type;

  signal.append(title, detail);
  container.prepend(signal);
}

enableButton.addEventListener(
  "click",
  enableNotifications
);

testButton.addEventListener(
  "click",
  sendTestNotification
);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js")
    .catch(console.error);
}