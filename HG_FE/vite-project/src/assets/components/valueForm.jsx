import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField'
import Select from '@mui/material/Select';
import { NewValue } from '../../Firebase/routes/valueRoutes';
import { DateField } from '@mui/x-date-pickers/DateField';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import { useTheme } from '@mui/material/styles';
import { useState, useEffect } from 'react';
import { getBase } from '../../Firebase/routes/valueRoutes';
import InputAdornment from '@mui/material/InputAdornment';
import dayjs from 'dayjs';
import { checkAnomoly } from '../../Firebase/routes/alertRoutes';

export default function ValueForm(uid)
{
    // for alert when submitted succesfully const handleOpen =async (event)=>{}
    const theme = useTheme();
    const[errorMessage, setErrorMessage]=useState(false);
    const[selectedValue, setSelectedValue]=useState('Lithium')
      const handleSubmit= async (event)=> {
            event.preventDefault();
            const formData=new FormData(event.currentTarget)
            const formJson = Object.fromEntries(formData.entries());
            const saveValue=await NewValue(uid,dayjs(formJson.testdate).toDate(), formJson.valuetype, Number(formJson.value));
               if (saveValue.success==true){console.log("Value saved: to  be replaced with alert")
                    }
              else
              {return { success: false, error: e.message }

              }
            const createAlerts= await checkAnomoly(formJson.valuetype, Number(formJson.value), {uid}, dayjs(formJson.testdate).toDate(),aseresult.min, baseresult.max, baseresult.measurement);
            if (createAlerts.success==true){console.log("New Values have been checked for alerts")}
              else
              {return { success: false, error: e.message }
        }}
      const baseresult=getBase(selectedValue)
    return(
    <container>
  
    <form onSubmit={handleSubmit} id="value-form">    
    <LocalizationProvider required dateAdapter={AdapterDayjs}><DateField required label="Testdate" name="testdate" type="date" form="YYYY-MM-DD"/></LocalizationProvider>
    <TextField
            select      
            label="Valuetype"
            name="valuetype"
            defaultValue='Lithium'
            value={selectedValue} // ...force the select's value to match the state variable...
            onChange={e => setSelectedValue(e.target.value)}
            variant="standard"
            sx={{ m: 1, width: '25ch' }}
            slotProps={{
              select: { native: true},
            }}
          >
            <option value="Lithium">Lithium</option>
            <option value="Calcium">Calcium</option>
            <option value="eGFR">eGFR</option>
            <option value="TSH">TSH</option>
          </TextField>

 <TextField required id="standard-basic" label="Amount" name="value" variant="standard" type="number"
              slotProps={{input:{endAdornment:<InputAdornment position="end">{baseresult.measurement}</InputAdornment>
}, htmlInput:{min:baseresult.hardmin, max:baseresult.hardmax, step:"0.1"}}}/>
 <Button type="submit" form ="value-form">Submit</Button>
 </form>
</container>)
}