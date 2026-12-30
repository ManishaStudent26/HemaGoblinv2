import Box from '@mui/material/Box';
import { DataGrid, GridActionsCellItem} from '@mui/x-data-grid';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat' 
import DeleteIcon from '@mui/icons-material/Delete';
import { delValueByID, updateValue, getBase } from '../../Firebase/routes/valueRoutes'
dayjs.extend(localizedFormat);


export default function TableView({dataCollection}){
const columns =[
  
    {field:'id', headerName:'ID', width:200},
    {field:'testdate',
    headerName:'Date',
    type:'date',
    width:130,
  valueGetter:(value)=>value.toDate(),
  valueFormatter:value=>dayjs(value).format('ll'),
  editable: true},
    {field:'valuetype',
    headerName:'Valuetype',
    width:90},
    {field:'value',
        headerName:"Amount",width:90,
              type:'number',
            editable:true},
      {field:'actions',
        type:'actions',
        width:80,
        getActions:(params)=>[
          <GridActionsCellItem
    icon={<DeleteIcon/>}
    label="Delete"
    onClick={()=>delValueByID(params.id)}/>
        ]
      }
]

  

const rows=dataCollection

return(
    <Box sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        processRowUpdate={(updatedRow, originalRow) =>
        { if (updatedRow.value!=originalRow.value){
          const base=getBase(updateRow.valuetype)
          if(updatedRow.value<base.hardmax && updatedRow.value>base.hardmin){
          updateValue(updatedRow.id, 'value', updatedRow.value)
        return updatedRow}
          else{console.log("Value amount not in realistic range")
            return originalRow
          }
        }
        else if (updatedRow.testdate!=originalRow.testdate){
      updateValue(updatedRow.testdate, 'testdate', updatedRow.testdate)
        return updatedRow
        }
      else{console.log("Nothing to change")
        return originalRow
      }}}
      
      initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }}
        pageSizeOptions={[5]}/>
        </Box>
);

}