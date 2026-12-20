import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField'
import { NewValue } from '../../Firebase/routes/valueRoutes';
import { DateField } from '@mui/x-date-pickers/DateField';
import {LocalizationProvider} from '@mui/x-date-pickers/LocalizationProvider';
import {AdapterDayjs} from '@mui/x-date-pickers/AdapterDayjs';
import { useTheme } from '@mui/material/styles';
import { useState } from 'react';

export default function ValueForm(uid)
{
    // for alert when submitted succesfully const handleOpen =async (event)=>{}
    const theme = useTheme();
    const[errorMessage, setErrorMessage]=useState(false);
      const handleSubmit= async (event)=> {
            event.preventDefault();
            const formData=new FormData(event.currentTarget)
            const formJson = Object.fromEntries(formData.entries());
            const saveValue=await NewValue(uid,formJson.testdate, formJson.valuetype, formJson.value);
               if (saveValue.success==true){console.log("Value saved: to  be replaced with alert")
                    }
              else
              {return { success: false, error: e.message }

              }
            
        }
    return(
    <div>
    
    <form onSubmit={handleSubmit} id="value-form">    
    <LocalizationProvider dateAdapter={AdapterDayjs}><DateField label="Testdate" name="testdate"/></LocalizationProvider>
    <TextField
            select
            label="Valuetype"
            name="valuetype"
            defaultValue={20}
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

 <TextField id="standard-basic" label="Amount" name="value" variant="standard" />
 <Button type="submit" form ="value-form">Submit</Button>
 </form>
</div>)
}