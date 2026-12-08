import {createUserWithEmailAndPassword, signInWithEmailAndPassword} from 'firebase/auth';
import FirebaseStart from './firebaseauth'
import NewUser from './routes/userRoutes';


//Login
export async function signInWithCredentials(email, password) {
  try {
    return setPersistence(firebaseAuth, browserSessionPersistence).then(async () => {
      const userCredential = await signInWithEmailAndPassword(
        FirebaseStart,
        email,
        password,
      );
      return {
        success: true,
        user: userCredential.user,
        error: null,
      };
    });
  } catch (error) {
    return {
      success: false,
      user: null,
      error: error.message || 'Failed to sign in with email/password',
    };
  }
}

// Sign out
export const firebaseSignOut = async () => {
  try {
    await signOut(firebaseAuth);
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
  const addUser =await NewUser(newUser.uid, firstname, lastname);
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