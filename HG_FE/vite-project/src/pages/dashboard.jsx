import { useTheme } from "@emotion/react";
import * as React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import AutoGraphSharpIcon from '@mui/icons-material/AutoGraphSharp';
import TableViewSharpIcon from '@mui/icons-material/TableViewSharp';
import AddSharpIcon from '@mui/icons-material/AddSharp';
import Container from "@mui/material/Container";
import { GetUser } from "../Firebase/routes/userRoutes";
import { Navigate } from "react-router";
import { useAuth } from "../Firebase/authContext";
import valueForm from "../assets/components/valueForm";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}


//To add uid as variable for this function
export default function Dashboard(){
const {userLogin}=useAuth();
const{currentUser}=useAuth();
const theme= useTheme();
const handleChange = (event, newValue) => {
    setValue(newValue);
  };
const [value, setValue] = React.useState(0);
  const userInfo=GetUser(currentUser?.uid)




return(
//Open with Hi Name!
<Container>
  {!userLogin &&(<Navigate to={'/login'} replace={true} />)}
  <h1> Hi {userInfo.firstname}</h1>
<Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">

      <Tab icon={<TableViewSharpIcon />} label="TABLE VIEW" {...a11yProps(0)} />
      <Tab icon={<AutoGraphSharpIcon />} label="GRAPH VIEW"{...a11yProps(1)} />
      <Tab icon={<AddSharpIcon/>} label="ADD VALUES" {...a11yProps(2)} />
    </Tabs>
    <TabPanel value={value} index={0}>
        Table View goes here
      </TabPanel>
      <TabPanel value={value} index={1}>
        Graph goes here
      </TabPanel>
      <TabPanel value={value} index={2}>
        <valueForm uid={currentUser.uid}></valueForm>
        </TabPanel>
    </Container>
);

}





