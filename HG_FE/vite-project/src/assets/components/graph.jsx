import { AllCommunityModule, ModuleRegistry } from 'ag-charts-community';
import {AgCharts} from 'ag-charts-react';
import {AgChartOptions,CategoryAxisModule,LegendModule, LineSeriesModule,
ModuleRegistry,NumberAxisModule,} from "ag-charts-community";
import { Container } from '@mui/system';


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

    const eGFRChart= () => {
    const [options, setOptions] = useState<AgChartOptions>({
    title: {text: "eGFR in mL/min/1.73m²",},

    data: eGFRdata,
    series: [

      {type: "line",

        xKey: "date",

        yKey: "value",

        yName: "eGFR",

      },

    ],

    });


  return <AgCharts options={options} />;};


    const TSHChart= () => {}
    const CalChart = () => {}
    const LitChart= () => {}
return<Container>
    <eGFRChart/>
    <hr/>
    <TSHChart/>
    <hr/>
    <CalChart/>
    <LitChart/>
</Container>
}