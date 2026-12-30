import { db } from "../../Firebase/firebaseauth";
import {setDoc, getDoc, query, where, Timestamp, updateDoc} from Firestore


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
        const valueRef= await setDoc(collection(db, "userconsent", uid),{
            consentname:fullName,
            consentversion:'v1',
            ip:currentIP,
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

export async function useConsent(uid){
const[consentState, setConsentState]=useState(false)
useInsertionEffect(()=>{
    getDoc(doc(db,"userconsent",uid))
    .then(document=>{if (document.exists()){
        setConsentState(document.date().consentstatus)
    }})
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