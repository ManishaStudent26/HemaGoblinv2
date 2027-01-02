import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { getAuth, signOut } from 'firebase/auth';
import { deleteUser } from 'firebase/auth';
import { removeAlerts } from '../../Firebase/routes/alertRoutes';
import { removeUser } from '../../Firebase/routes/userRoutes';
import { delValuebyUser } from '../../Firebase/routes/valueRoutes';
import { withdrawConsent } from '../../Firebase/routes/GDPR_Routes';

export default function Settings ({uid, dataCollection, alerts}){
const [anchorEl, setAnchorEl] = React.useState(null);
const auth=getAuth();
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };


  const handleLogOut=async()=>{signOut(auth)};
  const handleDelete=async()=>{
    await removeAlerts(alerts);
    await delValuebyUser(dataCollection);
    await withdrawConsent(uid);
    await removeUser(uid);
    await deleteUser(auth.currentUser);}
  const handleReminder=async()=>{ await window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&text=BLOODTEST')}
  //const handlePassword=async()=>{}
 return (
    <div>
      <IconButton
        aria-label="more"
        id="long-button"
        aria-controls={open ? 'long-menu' : undefined}
        aria-expanded={open ? 'true' : undefined}
        aria-haspopup="true"
        onClick={handleClick}
      >
        <MoreVertIcon />
      </IconButton>
      <Menu
        id="menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            style: {
              width: '30ch',
            },
          },
          list: {
            'aria-labelledby': 'long-button',
          },
        }}
      >
          <MenuItem onClick={handleReminder}>Set Reminder
          </MenuItem>
          {/*<MenuItem onClick={handlePassword}>
          Change password
          </MenuItem>*/}
          <MenuItem onClick={handleLogOut}>
            Log Out
          </MenuItem>
          <MenuItem onClick={handleDelete}>
          Delete User&Withdraw Consent
          </MenuItem>
          
      </Menu>
    </div>


    )

}