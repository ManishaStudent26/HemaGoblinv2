import {createUserWithEmailAndPassword, signInWithEmailAndPassword} from 'firebase/auth';
import {auth} from './firebaseauth'
import {NewUser} from './routes/userRoutes';
import { setPersistence, browserSessionPersistence } from 'firebase/auth';


//Login
export async function signInWithCredentials(email, password) {
  try {
    return setPersistence(auth, browserSessionPersistence).then(async () => {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      )}
    );
  }
  catch (error) {
      const errorCode=error.code;
      const errorMessage= error.message
    };
}

// Sign out
export const firebaseSignOut = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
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