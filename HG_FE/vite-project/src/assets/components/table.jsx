import Box from '@mui/material/Box';
import { DataGrid} from '@mui/x-data-grid';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat' 
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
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
        headerName:"Amount",width:90}
    {field:'In Range'
      type:'singleSelect'
    }
]

const ActionHandlersContext = React.createContext({
  deleteUser: () => {},
  toggleAdmin: () => {},
  duplicateUser: () => {},
});

function ActionsCell(props) {
  const { deleteUser, toggleAdmin, duplicateUser } =
    React.useContext(ActionHandlersContext);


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