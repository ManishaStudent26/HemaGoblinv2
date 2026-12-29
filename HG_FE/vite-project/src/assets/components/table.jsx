import Box from '@mui/material/Box';
import { DataGrid, GridActionsCell, GridCellEditStopReasons} from '@mui/x-data-grid';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat' 
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { createContext, useContext } from 'react';
import { delValueByID } from '../../Firebase/routes/valueRoutes';
dayjs.extend(localizedFormat);

function ActionsCell(props) { 
  return(
    <GridActionsCell{...props}>
    
   {/*} <GridActionCellItem
    icon={<EditIcon/>}/
    label="Edit"
  onClick={()=>editValue(//props.id)}/>*/}
    </GridActionsCell>
  )
};

export default function TableView({dataCollection}){
const columns =[
  
    {field:'id', headerName:'ID', width:200},
    {field:'testdate',
    headerName:'Date',
    type:'date',
    width:130,
  valueGetter:(value)=>value.toDate(),
  valueFormatter:value=>dayjs(value).format('ll')},
    {field:'valuetype',
    headerName:'Valuetype',
    width:90},
    {field:'value',
        headerName:"Amount",width:90,
              type:'number'},
      {field:'actions',
        type:'actions',
        width:80,
        getActions:(params)=>[
          <GridActionsCellItem
    icon={<DeleteIcon/>}
    label="Delete"
    onClick={delValueByID(params.id)}/>
        ]
      }
]

  

const rows=dataCollection

return(
    <Box sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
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