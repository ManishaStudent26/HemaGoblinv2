import { AllCommunityModule, ModuleRegistry } from 'ag-charts-community';
import {AgCharts} from 'ag-charts-react';
import { createRoot } from "react-dom/client";
import {AgChartOptions,CategoryAxisModule,LegendModule, LineSeriesModule,
ModuleRegistry,NumberAxisModule,} from "ag-charts-community";


export default function ValueCharts(dataCollection){
ModuleRegistry.registerModules([CategoryAxisModule,LegendModule,LineSeriesModule,
    NumberAxisModule,]);

    
    //place holders to function as filters
    const eGFRvalues=dataCollection.filter(record=>record.valuetype==="eGFR")
    const TSHvalues=dataCollection.filter(record=>record.valuetype==="TSH")
    const CalValues=dataCollection.filter(record=>record.valuetype==="Calcium")
    const LitValues=dataCollection.filter(record=>record.valuetype==="Lithium")

    const eGFRdata=eGFRvalues.map(({testdate, value})=>
        {date:testdate.toDate(),value});
    const TSHdata=TSHvalues.map(({testdate, value})=>
        {date:testdate.toDate(),value})
    const Caldata= CalValues.map(({testdate, value})=>
        {date:testdate.toDate(),value})
    const Litdata= LitValues.map(({testdate, value})=>
        {date:testdate.toDate(),value})

    const eGFRChart= () => {}


    const TSHChart= () => {}
    const CalChart = () => {}
    const LitChart= () => {}

}