import { useState, useEffect } from "react";
import {db} from "../firebaseauth"
import { doc, setDoc, getDoc, deleteDoc} from "firebase/firestore"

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



export function GetUser(uid){
    const [userinfo, setuserinfo]=useState({
        firstname:'',
        lastname:''
    })

    useEffect(()=>{
    if(!uid)return;
    getDoc(doc(db,"users", uid))
    .then(document => {if (document.exists()){
        setuserinfo({
            firstname:document.data().firstname,
            lastname:document.data().lastname
        })
    }
    })
},[uid])
return userinfo;
    }

export async function removeUser(uid){
try{
    const deleteUser=await deleteDoc(doc(db, "users",uid))
    console.log("User deleted")
    return{success:true}
}
catch(e){
  console.error("Error deleting user from Firestore:", e)
        return {success:false}   
}

}