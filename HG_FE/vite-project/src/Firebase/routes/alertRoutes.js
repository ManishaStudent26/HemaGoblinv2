import { getBase } from "./valueRoutes";
import { db} from "../firebaseauth";
import { addDoc, getCountFromServer } from "firebase/firestore";
import dayjs from "dayjs";

async function newAlert(uid, message){
    try{
        const valueRef= await addDoc(collection(db, "alerts"),{
            uid:uid,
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
//1.Function for Min & Max
//1.1 If value for this valuetype<MIN write message valuetype is too low
//1.2 Elif value for this valuetype>Max write message valuetype is too high
export async function checkAnomoly(valuetype, amount, uid, testdate){
const baseValues=getBase(valuetype)
const count= valueCount(uid, valuetype).valuesCounted
const anomalyDate=dayjs(testdate).format('ll')
if(amount<baseValues.min){
const alertmessage1="Your"+valuetype + "on"+ anomalyDate + "was lower than the minimum of" +baseValues.min+baseValues.measurement+" recommended. Please reach out to your GP to see if any actions need to be taken" ;
create= await newAlert(uid, alertmessage1)}
else if(amount>baseValues.max){
const alertmessage2="Your"+valuetype + "on"+ anomalyDate + "was higher than the maximum of" +baseValues.max +baseValues.measurement+" recommended. Please reach out to your GP to see if any actions need to be taken" ;
create= await newAlert(uid, alertmessage2)}
else{console.log("Value is in range")}
if (count>=3){
if (testdate<lastdate){}
else{console.log("Valu}t value")}
}
else{console.log("No enough values recorded to indicate a consistent decrease or increase")}
}

//2.Consistent decrease/increase minimum of 3 values including new value
//2.1 if number of values of this type is over 3 or more-
///2.1.1 for eGFR & Lithium check if consistent decrease-> message for consistent decrease
//2.1.2.Gradual increase TSH, Calcium and Lithium-> message for 