import {createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut} from 'firebase/auth';
import {auth} from './firebaseauth'
import {NewUser} from './routes/userRoutes';
import { setPersistence, browserSessionPersistence } from 'firebase/auth';


//Login
export async function signInWithCredentials(email, password) {
setPersistence(firebaseAuth, browserSessionPersistence)
 try{await signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    const user = userCredential.user;
  return{succes:true}
  })}
catch(error){
  return{
    success: false,
    error: error.message
  }
}}

// Sign out
export const firebaseSignOut = async () => {
signOut(auth).then(() => {
  // Sign-out successful.
}).catch((error) => {
  const errorCode = error.code;
  const errorMessage = error.message;
});

};

//Sign up

export const firebaseSignUp =async (email, password, firstname, lastname)=>{ try
         {
  const newUser=await createUserWithEmailAndPassword(auth, email, password);
  await NewUser(newUser.user.uid, firstname, lastname);
  return{success:true}
    }
    catch(error){
        return{
            success:false,
            error: error.message,
        }
    }
    
};

// Auth state observer
export const onAuthStateChanged = (callback) => {
  return firebaseAuth.onAuthStateChanged(callback);
};