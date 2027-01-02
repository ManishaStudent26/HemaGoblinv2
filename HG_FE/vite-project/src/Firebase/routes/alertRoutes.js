
import { db} from "../firebaseauth";
import { addDoc, getCountFromServer, orderBy, collection, query, where, getDocs, limit, onSnapshot, Timestamp, updateDoc, deleteDoc, doc} from "firebase/firestore";
import dayjs from "dayjs";
import { useState, useEffect } from "react";


async function newAlert(uid, valuetype, message){
    try{
        const date= Timestamp.now();
        const valueRef= await addDoc(collection(db, "alerts"),{
            uid:uid,
            messagedate:date,
            valuetype: valuetype,
            message: message,
            read:false
        });
        console.log("New value was saved");
        return {success:true};
    }
    catch(e){
        console.error("Error adding new value to Firestore:", e)
        return {success:false}
    }

}

async function valueCount(uid, valuetype)
{const y=query(collection(db, "bloodvalues"),
where("uid","==", uid),
where("valuetype","==", valuetype),);
const snapshot=getCountFromServer(y)
const valuesCounted=(await snapshot).data().count
return valuesCounted
}

async function getThreeValues(uid, valuetype){
    const z=query(collection(db, "bloodvalues"), where("uid","==", uid),
where("valuetype","==", valuetype),orderBy("testdate", "desc"), limit(3));

const QuerySnapshot=await getDocs(z);
 const threevalues=[]
QuerySnapshot.forEach((doc)=>{
   threevalues.push({id:doc.id,...doc.data()})}
)
return threevalues
}
//1.Function for Min & Max
//1.1 If value for this valuetype<MIN write message valuetype is too low
//1.2 Elif value for this valuetype>Max write message valuetype is too high
export async function checkAnomoly(valuetype, amount, uid, testdate, min, max, measurement){
const count= await valueCount(uid, valuetype)
const anomalyDate=dayjs(testdate).format('ll')
if(amount<min){
const alertmessage1="Your "+valuetype + " on"+ anomalyDate + "was lower than the minimum of" +min+measurement+" recommended. Please reach out to your GP to see if any actions need to be taken" ;
await newAlert(uid, valuetype, alertmessage1)}

else if(amount>max){
const alertmessage2="Your "+valuetype + " on"+ anomalyDate + "was higher than the maximum of" +max +measurement+" recommended. Please reach out to your GP to see if any actions need to be taken" ;

await newAlert(uid, valuetype, alertmessage2)}
else{console.log("Value is in range")}

if (count>=3){
    const threevalues=await getThreeValues(uid, valuetype)
    const unixtoDate=(threevalues[0].testdate).toDate()
    const lastdateinll=dayjs(unixtoDate).format('ll')
if (anomalyDate==lastdateinll){
    if(valuetype=="eGFR"){
        if(threevalues[2].value>threevalues[1].value && threevalues[1].value>threevalues[0].value){
            const alertmessage3="As per the "+ anomalyDate+ " eGFR is showing a consistent decreasing trend which could be a bad indicator for your health. It is recommended to discuss this with your GP to see if any action is needed.";
          await newAlert(uid,alertmessage3)
        }
        //consistent decrease
        else{console.log("No unusual decrease for the new eGFR value")}
    }
    else if(valuetype=="Lithium")
    {//consistent decrease & increase
        if (threevalues[2].value>threevalues[1].value && threevalues[1].value>threevalues[0].value){
            const alertmessage4="As per the "+ anomalyDate+ " Lithium is showing a consistent decreasing trend which could be a bad indicator for your health. It is recommended to discuss this with your GP to see if any action is needed.";
            await newAlert(uid,valuetype,alertmessage4)
        }
        else if(threevalues[2].value<threevalues[1].value && threevalues[1].value<threevalues[0].value){
             const alertmessage5="As per the "+ anomalyDate+ " Lithium is showing a consistent increasing trend which could be a bad indicator for your health. It is recommended to discuss this with your GP to see if any action is needed.";
            await newAlert(uid,valuetype,alertmessage5)
        }
        else{console.log("No unusual increase or decrease for the new Lithium value")}
    }
    else if(threevalues[2].value<threevalues[1].value && threevalues[1].value<threevalues[0].value){
        const alertmessage6="As per the "+ anomalyDate+ " "+ valuetype+ " is showing a consistent increasing trend which could be a bad indicator for your health. It is recommended to discuss this with your GP to see if any action is needed."
        await newAlert(uid,valuetype, alertmessage6)}
    else{console.log("No unsual increase in new "+valuetype+ " value")}
}
else{console.log("Values is not the last recoded value. Consistent decrease and increase are not calculated")}
}
else{console.log("No enough values recorded to indicate a consistent decrease or increase")};
}

export function useAlerts(uid)
{  const[userAlerts, setUserAlerts]=useState([])
    useEffect(()=>{ if(!uid) return;
        const x=query(collection(db, "alerts"), where ("uid", "==", uid));
        const unsubscribe=onSnapshot(x,(QuerySnapshot)=>
            {const valuecollection=[]
            QuerySnapshot.forEach((doc)=>{
            valuecollection.push({id:doc.id,...doc.data()});})
            setUserAlerts(valuecollection)}
        )
        return()=>unsubscribe();
    
    },[uid]);
    return userAlerts
    };

export async function countUnread(uid){
const b=query(collection(db,"alerts"), where('uid','==',uid), where ('read', '==', false))
const snapshot=getCountFromServer(b)
const unreadcounted=(await snapshot).data().count
return unreadcounted
} 

export async function updateRead(id){
const readref=doc(db, 'alerts', id)
await updateDoc(readref,{
    read:true
})}


//2.Consistent decrease/increase minimum of 3 values including new value
//2.1 if number of values of this type is over 3 or more-
///2.1.1 for eGFR & Lithium check if consistent decrease-> message for consistent decrease
//2.1.2.Gradual increase TSH, Calcium and Lithium-> message for consistent increase

export async function removeAlerts(userAlerts)
{
    const allAlerts= userAlerts
    for (const savedAlert of allAlerts){await deleteDoc(doc(db, 'alerts', savedAlert.id))};
}