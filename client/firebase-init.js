<!-- firebase-init.js -->
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js"></script>

<script>
  const firebaseConfig = {
    apiKey: "AIzaSyBSOlHSZi-VqjHAqPbbsBpUqkWrwaujTI",
    authDomain: "moosongrock.firebaseapp.com",
    projectId: "moosongrock",
    storageBucket: "moosongrock.firebasestorage.app",
    messagingSenderId: "996017570227",
    appId: "1:996017570227:web:2154fd8d1640f1e0754bc6",
    measurementId: "G-GQC641M4PD"
  };

  firebase.initializeApp(firebaseConfig);
  window.auth = firebase.auth();
  window.db = firebase.firestore();
</script>
