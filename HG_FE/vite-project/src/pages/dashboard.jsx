import { useTheme } from '@mui/material/styles';
import * as React from 'react';
import PropTypes from 'prop-types';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography'
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import AutoGraphSharpIcon from '@mui/icons-material/AutoGraphSharp';
import TableViewSharpIcon from '@mui/icons-material/TableViewSharp';
import AddSharpIcon from '@mui/icons-material/AddSharp';
import MailIcon from '@mui/icons-material/Mail';
import { Badge } from '@mui/material';
import Container from "@mui/material/Container";
import { GetUser } from "../Firebase/routes/userRoutes";
import { Navigate } from "react-router";
import { useAuth } from "../Firebase/authContext";
import ValueForm from "../assets/components/valueForm";
import TableView from '../assets/components/table';
import { getValuesbyUser } from '../Firebase/routes/valueRoutes';
import { countUnread } from '../Firebase/routes/alertRoutes';
import AlertsList from '../assets/components/alerts';
import ValueCharts from '../assets/components/graph';
import { useConsent } from '../Firebase/routes/GDPR_Routes';
import Settings from '../assets/components/menu';
import { useAlerts } from '../Firebase/routes/alertRoutes';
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
const currentStatus=useConsent(currentUser?.uid)
const dataCollection=getValuesbyUser(currentUser?.uid);
const alerts=useAlerts(currentUser?.uid)
const theme= useTheme();
const handleChange = (event, newValue) => {
    setValue(newValue);
  };
const [value, setValue] = React.useState(0);
const userInfo=GetUser(currentUser?.uid)
const [unreadCount, setUnreadCount]=React.useState()
React.useEffect(()=>{if (!currentUser){return;}
countUnread(currentUser?.uid).then(count => setUnreadCount(count))
}, [currentUser?.uid, alerts]);



return(
<Container>
  {!userLogin &&(<Navigate to={'/login'} replace={true} />)}
  {currentStatus === false &&(<Navigate to={'/consent'} replace={true}/>)}
  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><h1> Hi {userInfo.firstname}</h1>
  <Settings uid={currentUser?.uid} dataCollection={dataCollection} alerts= {alerts}/></Box>
<Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">

      <Tab icon={<TableViewSharpIcon />} label="TABLE VIEW" {...a11yProps(0)} />
      <Tab icon={<AutoGraphSharpIcon />} label="GRAPH VIEW"{...a11yProps(1)} />
      <Tab icon={<AddSharpIcon/>} label="ADD VALUES" {...a11yProps(2)} />
      <Tab icon={<Badge badgeContent={unreadCount}> <MailIcon/></Badge>} label="ALERTS"{...a11yProps(3)}/>
    </Tabs>
    <TabPanel value={value} index={0}>
        <TableView dataCollection={dataCollection}/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <ValueCharts dataCollection={dataCollection}/>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <ValueForm uid={currentUser?.uid}></ValueForm>
        </TabPanel>
      <TabPanel value={value} index={3}>
        <AlertsList alerts={alerts}/>
      </TabPanel>
      
    </Container>
);

}





