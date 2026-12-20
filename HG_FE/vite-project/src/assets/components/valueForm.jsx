import { FormControl, } from "@mui/material"
import { NewValue } from "../../Firebase/routes/valueRoutes";

export default function ValueForm(uid)
{
    // for alert when submitted succesfully const handleOpen =async (event)=>{}
    const handleSubmit= async (event)=> {
            event.preventDefault();
            const formData=new FormData(event.currentTarget)
            const formJson = Object.fromEntries(formData.entries());
            const saveValue=await NewValue(uid,formJson.testdate, formJson.valuetype, formJson.value);
               if (NewValue.success==true){
                    }
              else
              {errorMessage}
            
        }
    return(
    <Container>
    
    <form onSubmit={handleSubmit} id="value-form">    
    <DateField label="Testdate" />
    <TextField
            select
            label="valuetype"
            defaultValue={20}
            variant="standard"
            sx={{ m: 1, width: '25ch' }}
            slotProps={{
              select: { native: true, startAdornment: infoStartAdornment },
            }}
          >
            <option value="Lithium">Lithium</option>
            <option value="Calcium">Calcium</option>
            <option value="eGFR">eGFR</option>
            <option value="TSH">TSH</option>
          </TextField>

 <TextField id="standard-basic" label="bloodvalue" variant="standard" />
 <Button type="submit" form ="value-form">Submit</Button>
 </form>
</Container>)
}