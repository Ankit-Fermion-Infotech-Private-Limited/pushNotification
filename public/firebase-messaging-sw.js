importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js");
importScripts(
  "https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js"
);

const firebaseConfig = {
  apiKey:import.meta.env.API_KEY,
  authDomain:import.meta.env.AUTH_DOMAIN,
  projectId:import.meta.env.PROJECT_ID,
  storageBucket:import.meta.env.STROAGE_BUCKET,
  messagingSenderId:import.meta.env.MESSAGING_SENDERID,
  appId:import.meta.env.APP_ID,
  measurementId:import.meta.env.MEASUREMENT_ID
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// if you want to show notification...
// messaging.onBackgroundMessage((payload) => {
//   console.log(
//     "[firebase-messaging-sw.js] Received background message ",
//     payload
//   );
//   const notificationTitle = payload.notification.title;
//   const notificationOptions = {
//     body: payload.notification.body,
//     icon: payload.notification.image,
//   };

//   self.registration.showNotification(notificationTitle, notificationOptions);
// });
