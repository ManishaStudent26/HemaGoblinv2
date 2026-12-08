import {db} from "../firebaseauth"
import { doc, setDoc } from "firebase/firestore"

//Add new user to the data-base
export async function NewUser(uid, firstname, lastname){
 try{   
    const docRef =await setDoc (doc(db, "users",uid),{
        firstname:firstname,
        lastname:lastname
    });
    console.log("New User recorded with ID:", uid)
}
catch(e){
    console.error("Error adding new user to Firestore:", e)
}
}