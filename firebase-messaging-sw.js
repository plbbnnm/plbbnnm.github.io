importScripts('https://www.gstatic.com/firebasejs/12.11.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.11.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyD3MQWSjZ6ie78R4C50led6lszWik7fUCo",
  authDomain: "college-de6c8.firebaseapp.com",
  databaseURL: "https://college-de6c8-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "college-de6c8",
  storageBucket: "college-de6c8.firebasestorage.app",
  messagingSenderId: "861971217667",
  appId: "1:861971217667:web:0db8cf6fa388e030f2fd36"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[SW] Фоновое сообщение:', payload);

  const title =
    payload.notification?.title || payload.data?.title || 'Новое уведомление';
  const options = {
    body: payload.notification?.body || payload.data?.body || '',
    icon: '/icon-192x192.png',
    data: { url: payload.data?.url || '/' }
  };

  self.registration.showNotification(title, options);
});