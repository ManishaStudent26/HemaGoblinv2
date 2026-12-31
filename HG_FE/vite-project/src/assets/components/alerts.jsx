import { useState } from "react";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import { useAlerts, updateRead } from "../../Firebase/routes/alertRoutes";
import Button from "@mui/material/Button";
import dayjs from "dayjs";
import { Container } from "@mui/material";



export default function AlertsList({uid}){
    //Icon: indicates if read or not
    //Title: Value Type + date
    //Subtitle: Message
    //if read: false show button otherwise show read
const alerts=useAlerts(uid)
const unreadList=alerts.filter(alert=> alert.read === false);
const readList=alerts.filter(alert=>alert.read===true)

const unreadItems=unreadList.map(alert=>
    <li key={alert.id}>
        
        <ErrorIcon color= 'error'/>
        <p>
        <b>{alert.valuetype} alert from {dayjs(alert.messagedate.toDate()).format('DD MMM YYYY')}</b>
        </p>
        <p>{alert.message}</p>
        <Button size="small" onClick={() => updateRead(alert.id)}>Mark Read</Button>
        <hr/>

    </li>
)

const readItems=readList.map(alert=>
<li key={alert.id}>
        <CheckCircleIcon color="success"/>
        <p>
        <b>{alert.valuetype} alert from {dayjs(alert.messagedate.toDate()).format('DD MMM YYYY')}</b>
        </p>
        <p>{alert.message}</p>
        <Button size="small" disabled>Read</Button>
        <hr/>
</li>
)
return (<Container>
<ul>{unreadItems}</ul>
<ul>{readItems}</ul>
</Container>)
}