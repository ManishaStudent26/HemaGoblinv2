import { AllCommunityModule, ModuleRegistry } from 'ag-charts-community';
import {AgCharts} from 'ag-charts-react';


export default function ValueCharts(dataCollection){
    
    //place holders to function as filters
    const eGFRvalues=dataCollection.filter(record=>record.valuetype==="eGFR")
    const TSHvalues=dataCollection.filter(record=>record.valuetype==="TSH")
    const CalValues=dataCollection.filter(record=>record.valuetype==="Calcium")
    const LitValues=dataCollection.filter(record=>record.valuetype==="Lithium")

    const eGFRdata=eGFRvalues.map(({testdate, value})=>
        {date:testdate.toDate(),value})
    const TSHdata=TSHvalues.map(({testdate, value})=>
        {date:testdate.toDate(),value})
    const Caldata= Calvalues.map(({testdate, value})=>
        {date:testdate.toDate(),value})
    const Litdata= Litvalues.map(({testdate, value})=>
        {date:testdate.toDate(),value})



}