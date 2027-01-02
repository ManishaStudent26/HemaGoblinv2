import { db } from "../../Firebase/firebaseauth";
import {setDoc, getDoc, Timestamp, updateDoc, doc} from 'firebase/firestore'
import { useState, useEffect } from "react";

export async function setConsent(uid, fullName) {
const url="https://api.ipify.org?format=json";
const date =Timestamp.now()
let result=('');
try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    result = await response.json();
    console.log(result)
    ;
  }
catch (error) {
    console.error(error.message);}
try{
        const date= Timestamp.now();
        const valueRef= await setDoc(doc(db, "userconsent", uid),{
            consentname:fullName,
            consentversion:'v1',
            ip:result.ip,
            consentdate:date,
            consentstatus:true,
            consentwithdrawdate:null
        });
        console.log("New value was saved");
        return {success:true};
    }
    catch(e){
        console.error("Error adding new value to Firestore:", e)
        return {success:false}
    }

}

export function useConsent(uid){
const[consentState, setConsentState]=useState(null)
useEffect(()=>{
    if (!uid) return;
    getDoc(doc(db,"userconsent",uid))
    .then(document=>{if (document.exists()){
        setConsentState(document.data().consentstatus)
    }
 else{setConsentState(false)}})
},[uid])
return consentState
}

export async function withdrawConsent(uid){
    const withdrawdate=Timestamp.now()
    try {
        const withdrawRef= doc(db, "userconsent", uid);
        const logWithdraw= await updateDoc(withdrawRef, {'consentwithdrawdate':withdrawdate, 'consentstatus':false})
    console.log("consent withdrawn")
    return {success:true};
    }
    catch(e){
        console.error("Error withdrawing consent:", e)
        return {success:false}
    }
    
}