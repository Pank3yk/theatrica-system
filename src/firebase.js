import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore"



const firebaseConfig = {
  apiKey: "AIzaSyA5a-yvXbhFDPADvDdfeeR12GIQhJPMysY",
  authDomain: "theatrica-b1ae3.firebaseapp.com",
  projectId: "theatrica-b1ae3",
  storageBucket: "theatrica-b1ae3.appspot.com", 
  messagingSenderId: "322781107549",
  appId: "1:322781107549:web:01480253339e4c831584b4"
};



const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)


export async function register(email, password) {
  try {
    const userCred = await createUserWithEmailAndPassword(auth, email, password)
    await setDoc(doc(db, "users", userCred.user.uid), {
      email,
      name: "",
      phone: "",
      addr: ""
    })
    return { ok: true, user: userCred.user }
  } catch (err) {
    return { ok: false, msg: err.message }
  }
}

// Login existing user
export async function login(email, password) {
  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password)
    // Pull profile from Firestore
    const snap = await getDoc(doc(db, "users", userCred.user.uid))
    const profile = snap.exists() ? snap.data() : {}
    return { ok: true, user: { ...userCred.user, ...profile } }
  } catch (err) {
    return { ok: false, msg: err.message }
  }
}

// Save/update profile info
export async function saveProfile(uid, profile) {
  try {
    await setDoc(doc(db, "users", uid), profile, { merge: true })
    return { ok: true }
  } catch (err) {
    return { ok: false, msg: err.message }
  }
}

// Logout
export async function logout() {
  try {
    await signOut(auth)
    return { ok: true }
  } catch (err) {
    return { ok: false, msg: err.message }
  }
}