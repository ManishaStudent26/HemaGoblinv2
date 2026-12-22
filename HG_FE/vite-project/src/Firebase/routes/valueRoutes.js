import {db} from "../firebaseauth"
import { doc, addDoc, getDocs, getDoc, collection} from "firebase/firestore"
import { useState } from "react";

//Adding value(C in CRUD)
export async function NewValue({uid}, testdate, valuetype,value){

    try{
        const valueRef= await addDoc(collection(db, "bloodvalues"),{
            uid:uid,
            testdate: testdate,
            valuetype: valuetype,
            value: value

        });
        console.log("New value was saved");
        return {success:true};
    }
    catch(e){
        console.error("Error adding new value to Firestore:", e)
        return {success:false}
    }
}

//Getting base values
export function getBase(baseid){
    const [baseValue, setBaseValue]=useState({
        baseid:'',
            min:'',
            max:'',
            hardmin:'',
            hardmax:'',
            measurement:''
    })
    getDoc(doc(db,"basevalues",baseid))
    {
       getDoc(doc(db,"users", uid))
    .then(document => {if (document.exists()){
        setBaseValue({
            baseid:document.data().id,
            min:document.data().min,
            max:document.data().max,
            hardmin:document.data().hardMin,
            hardmax:document.data().hardMax,
            measurement:document.data().measurement
        })
    }
},[baseid])}
return baseValue;
    } 
    
//Getting value by user(R in CRUD)(TBD)

//Edit values by valueid(U in CRUD)(TBD)

//Delete values by valueid(D in CRUD)(TBD)