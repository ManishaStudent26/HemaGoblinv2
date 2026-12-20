import {db} from "../firebaseauth"
import { doc, setDoc, getDocs, getDoc} from "firebase/firestore"
import { addDoc } from "firebase/firestore";

//Adding value(C in CRUD)
export async function NewValue(uid, testdate, valuetype,value){

    try{
        const valueRef= await addDoc((db, "bloodvalues"),{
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

//Getting base values
export function getBase(baseid){
    const [baseValue, setBaseValue]=useState
    getDoc(doc(db,"basevalues",baseid))
    {
       getDoc(doc(db,"users", uid))
    .then(document => {if (document.exists()){
        setBaseValue({
            baseid:document.data().id,
            min:document.data().min,
            max:document.data().max,
            measurement:document.data().measurement
        })
    }
},[baseid])}
return baseValue;
    } 
    
//Getting value by user(R in CRUD)(TBD)

//Edit values by valueid(U in CRUD)(TBD)

//Delete values by valueid(D in CRUD)(TBD)