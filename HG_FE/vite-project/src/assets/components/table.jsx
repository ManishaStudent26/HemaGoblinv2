import Box from '@mui/material/Box';
import { DataGrid, GridActionsCell} from '@mui/x-data-grid';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat' 
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { createContext, useContext } from 'react';
import { delValueByID } from '../../Firebase/routes/valueRoutes';
dayjs.extend(localizedFormat);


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
        headerName:"Amount",width:90},
      {field:"In Range"},
      {field:'actions',
        type:'actions',
        width:80,
        renderCell:(params)=><ActionsCell{...params}/>
      }
]

const ActionHandlersContext = createContext({
  deleteUser: () => {},
  toggleEdit: () => {}
});

function ActionsCell(props) {
  const { deleteUser, toggleEdit} =
    useContext(ActionHandlersContext);

  return(
    <GridActionsCell{...props}>
    <GridActionCellItem
    icon={<DeleteIcon/>}
    label="Delete"
    onClick={()=>delValueByID(props.id)}/>
    <GridActionCellItem
    icon={<EditIcon/>}
    label="Edit"
    onClick={()=>editValue(props.id)}/>
    </GridActionsCell>
  )
}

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