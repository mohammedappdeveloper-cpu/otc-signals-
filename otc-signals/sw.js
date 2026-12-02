self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", event => {

  let data = {};

  try {
    data = event.data.json();
  } catch (error) {
    data = {
      title: "OTC SIGNALS",
      body: "وصل إشعار جديد"
    };
  }

  const options = {
    body: data.body || "تحققت شروط إشارة جديدة",
    tag: data.signalId || "otc-signal",
    renotify: false
  };

  event.waitUntil(
    self.registration.showNotification(
      data.title || "OTC SIGNALS",
      options
    )
  );
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("/")
  );
});