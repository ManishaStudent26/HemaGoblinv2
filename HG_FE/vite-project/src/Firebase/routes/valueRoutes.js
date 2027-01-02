import {db} from "../firebaseauth"
import { doc, addDoc, getDoc, collection, query, deleteDoc, updateDoc, onSnapshot, QuerySnapshot, where} from "firebase/firestore"
import { useState, useEffect } from "react";

//Adding value(C in CRUD)
export async function NewValue(uid, testdate, valuetype,value){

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
    useEffect(()=>{
    getDoc(doc(db,"basevalues",baseid))
    .then(document => {if (document.exists()){
        setBaseValue({
            baseid:document.id,
            min:document.data().min,
            max:document.data().max,
            hardmin:document.data().hardMin,
            hardmax:document.data().hardMax,
            measurement:document.data().measurement
        })
    }
})
},[baseid])
return baseValue}
    
//Getting value by user(R in CRUD)(TBD)
export function getValuesbyUser(uid){
const[userValues, setUserValues]=useState([])
useEffect(()=>{
    if(!uid)return;
    const x=query(collection(db, "bloodvalues"), where ("uid", "==", uid));
    const unsubscribe=onSnapshot(x,(QuerySnapshot)=>
        {const valuecollection=[]
        QuerySnapshot.forEach((doc)=>{
        valuecollection.push({id:doc.id,...doc.data()});})
        setUserValues(valuecollection)}
    )
    return()=>unsubscribe();

},[uid]);
return userValues
};

//Edit values by valueid(U in CRUD)(TBD)
export async function updateValue(id, updateField, updateContent){
   
    try{
    const updateRef =doc(db, "bloodvalues", id);
    const updateValueField= await updateDoc(updateRef,{[updateField]: updateContent})
    console.log("Value updated")
        return {success:true};
    }
    catch
    (e){
        console.error("Error updating value in Firestore:", e)
        return {success:false} }
}

//Delete values by valueid(D in CRUD)(TBD)
export async function delValueByID(id)
{
    try{
        const deleteValue= await deleteDoc(doc(db, "bloodvalues", id));
        console.log("Value deleted")
        return {success:true};
    }
    catch
    (e){
        console.error("Error deleting value from Firestore:", e)
        return {success:false} }
}
//Delete by uid(D in CRUD)

export async function delValuebyUser(dataCollection){
    const userValues=dataCollection;
    for (const userValue of userValues){await delValueByID(userValue.id)};
}