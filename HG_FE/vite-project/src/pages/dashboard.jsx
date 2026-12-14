import { useTheme } from "@emotion/react";
import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import AutoGraphSharpIcon from '@mui/icons-material/AutoGraphSharp';
import TableViewSharpIcon from '@mui/icons-material/TableViewSharp';
import AddSharpIcon from '@mui/icons-material/AddSharp';
import Container from "@mui/material/Container";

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

const theme= useTheme
const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };


return(
//Open with Hi Name!
<Container><h1> Hi USERFIRSTNAME</h1>
//tabs to graph view, table view & values and notifications(table and graphs to be done in in components)
<Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">

      <Tab icon={<TableViewSharpIcon />} label="TABLE VIEW"> 
      <p>Table goes here</p>
      </Tab>
      <Tab icon={<AutoGraphSharpIcon />} label="GRAPH VIEW">
      <p>Graph goes here</p>
      </Tab>
      <Tab icon={<AddSharpIcon/>} label="ADD VALUES">
      <p>Form goes here</p>
    </Tab>
    </Tabs>
    </Container>

);

}





