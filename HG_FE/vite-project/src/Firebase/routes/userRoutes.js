import {db} from "../firebaseauth"
import { doc, setDoc, getDocs} from "firebase/firestore"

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



export async function GetUser(uid){
    const userRef= doc(db,"users", uid);
    const userSnapshot=await getDoc(userRef)
    return{
        firstname:userSnapshot.firstname,
        lastname:userSnapshot.lastname
    }
}