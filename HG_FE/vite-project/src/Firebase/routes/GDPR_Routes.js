import { db } from "../../Firebase/firebaseauth";
import {addDoc, getDoc, query, where, Timestamp, updateDoc} from Firestore


export async function setConsent({uid}, {fullName}) {
const url="https://api.ipify.org?format=jsonp&callback=getIP";
const [currentIP, setCurrentIP]=useState('')
const date =Timestamp.now()
try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result)
    setCurrentIP(result)
    ;
  }
catch (error) {
    console.error(error.message);}
try{
        const date= Timestamp.now();
        const valueRef= await addDoc(collection(db, "userconsent"),{
            uid:uid,
            consentname:fullName,
            consentversion:'v1',
            ip:currentIP,
            lastupdated:date,
            consentstatus:true
        });
        console.log("New value was saved");
        return {success:true};
    }
    catch(e){
        console.error("Error adding new value to Firestore:", e)
        return {success:false}
    }

}

export async function useConsent(uid){
const[consentState, setConsentState]=useState(false)
useInsertionEffect(()=>{
    getDoc(doc(db,"userconsent", uid))
    .then(document=>{if (document.exists()){
        setConsentState(document.date().consentstatus)
    }})
},[uid])
return consentState
}

export async function withdrawConsent(uid){
    
}