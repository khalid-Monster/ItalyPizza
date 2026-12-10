import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where
    } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "AIzaSyBxDDWhtNOjl94uCKJtPgfynbbkourcfOo",
    authDomain: "m-menu-8145e.firebaseapp.com",
    projectId: "m-menu-8145e",
    storageBucket: "m-menu-8145e.firebasestorage.app",
    messagingSenderId: "474385945524",
    appId: "1:474385945524:web:46d29cd0c4b2922408d8e1"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);


export {
    db,
    collection,
    getDocs,
    doc,
    getDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where
  };




  /*
  
    -- 1. السماح بقراءة وعرض الصور (SELECT)
    create policy "ItalyPizza_select_v2"
    on storage.objects for select
    to anon
    using (bucket_id = 'ItalyPizza');

    -- 2. السماح برفع الصور (INSERT)
    create policy "ItalyPizza_insert_v2"
    on storage.objects for insert
    to anon
    with check (bucket_id = 'ItalyPizza');

    -- 3. السماح بتعديل الصور (UPDATE)
    create policy "ItalyPizza_update_v2"
    on storage.objects for update
    to anon
    using (bucket_id = 'ItalyPizza')
    with check (bucket_id = 'ItalyPizza');

    -- 4. السماح بحذف الصور (DELETE)
    create policy "ItalyPizza_delete_v2"
    on storage.objects for delete
    to anon
    using (bucket_id = 'ItalyPizza');
  
  
  */