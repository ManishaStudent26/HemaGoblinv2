import List from "@mui/material/List";
import { ListItemIcon, ListItemButton } from "@mui/material";
import { useState } from "react";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import { useAlerts } from "../../Firebase/routes/alertRoutes";

export default function AlertsList(uid){
    //Icon: indicates if read or not
    //Title: Value Type + date
    //Subtitle: Message
    //if read: false show button otherwise show read

const alerts=useAlerts(uid)
const unreadList=alerts.filter(alert=> alert.read === false);
const readList=alerts.filter(alert=>alert.read===true)

return ()
}