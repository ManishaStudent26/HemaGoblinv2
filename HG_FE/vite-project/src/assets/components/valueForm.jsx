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

export default function ValueForm(uid)
{
    // for alert when submitted succesfully const handleOpen =async (event)=>{}
    const theme = useTheme();
    const[errorMessage, setErrorMessage]=useState(false);
    const[selectedValue, setSelectedValue]=useState('Lithium')
    const[baseMeasurement, setBaseMeasurement]=useState(null)
    const[hardMin, setHardMin]=useState(null)
    const[hardMax, setHardMax]=useState(null)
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
    useEffect(()=> {
      let ignore =false;
      setBaseMeasurement(null);
      setHardMax(null);
      setHardMin(null);
      getBase(selectedValue).then(baseresult=>{
        if(!ignore){
          setBaseMeasurement(baseresult.measurement)
          setHardMin(baseresult.hardmin)
          setHardMax(baseresult.hardmax)
        }
      });
      return()=>{
        ignore=true;
      }
    },[selectedValue])
    return(
    <div>
    
    <form onSubmit={handleSubmit} id="value-form">    
    <LocalizationProvider dateAdapter={AdapterDayjs}><DateField label="Testdate" name="testdate"/></LocalizationProvider>
    <Select
            label="Valuetype"
            name="valuetype"
            defaultValue={Lithium}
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
          </Select>

 <TextField id="standard-basic" label="Amount" name="value" variant="standard"   
              slotProps={{input:{endAdornment:<InputAdornment position="end">{baseMeasurement}</InputAdornment>}}}/>
 <Button type="submit" form ="value-form">Submit</Button>
 </form>
</div>)
}