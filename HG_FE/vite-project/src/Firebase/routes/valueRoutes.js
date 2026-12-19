import {db} from "../firebaseauth"
import { doc, setDoc, getDocs} from "firebase/firestore"

//Adding value(C in CRUD)
export async function NewValue(uid, testdate, valuetype,value){

    try{
        const valueRef= await setDoc (doc(db, "bloodvalues"),{
            uid:uid,
            testdate: testdate,
            valuetype: valuetype,
            value: value

        });
        console.log("New value was saved")
    }
    catch(e){
        console.error("Error adding new user to Firestore:", e)
    }
}

//Getting value by user(R in CRUD)(TBD)