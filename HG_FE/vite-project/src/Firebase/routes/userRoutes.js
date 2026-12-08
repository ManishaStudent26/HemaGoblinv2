import {db} from "../firebaseauth"
import { collection, addDoc } from "firebase/firestore"

//Add new user to the data-base
export async function NewUser(uid, firstname, lastname){
 try{   
    const docRef =await setDoc(collection(db, "users"),{
        uid: uid,
        firstname:firstname,
        lastname:lastname
    });
    console.log("New User recorded with ID:", docRef.id)
}
catch(e){
    console.error("Error adding new user to Firestore:", e)
}
}