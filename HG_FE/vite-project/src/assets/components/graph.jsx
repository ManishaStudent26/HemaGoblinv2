import { AllCommunityModule, ModuleRegistry } from 'ag-charts-community';
import {AgCharts} from 'ag-charts-react';
import { useState } from 'react';
import { Container } from '@mui/system';


export default function ValueCharts({dataCollection}){
ModuleRegistry.registerModules([AllCommunityModule]);

    
    //place holders to function as filters
    const eGFRvalues=dataCollection.filter(record=>record.valuetype==="eGFR")
    const TSHvalues=dataCollection.filter(record=>record.valuetype==="TSH")
    const CalValues=dataCollection.filter(record=>record.valuetype==="Calcium")
    const LitValues=dataCollection.filter(record=>record.valuetype==="Lithium")

    const eGFRdata=eGFRvalues.map(({testdate, value})=>(
        {date:testdate.toDate(),value}));
    const TSHdata=TSHvalues.map(({testdate, value})=>(
        {date:testdate.toDate(),value}))
    const Caldata= CalValues.map(({testdate, value})=>(
        {date:testdate.toDate(),value}))
    const Litdata= LitValues.map(({testdate, value})=>(
        {date:testdate.toDate(),value}))

    const EGFRChart= () => {
    const [options, setOptions] = useState({
    title: {text: "eGFR in mL/min/1.73m²",},

    data: eGFRdata.sort((a, b) => a.date - b.date),
    series: [

      {type: "line",

        xKey: "date",

        yKey: "value",

        yName: "eGFR",

      },
      {
    axes: {
        x: {
            type: 'time',
        },
    },
}

    ],

    }); return <AgCharts options={options} />;};


    const TSHChart= () => {
    const [options, setOptions] =({
    title: {text: "TSH mU/L",},

    data: TSHdata.sort((a, b) => a.date - b.date),
    series: [

      {type: "line",

        xKey: "date",

        yKey: "value",

        yName: "TSH",

      },
      {
    axes: {
        x: {
            type: 'time',
        },
    },
}

    ],

    });
     return <AgCharts options={options} />;};
    const CalChart = () => {
    const [options, setOptions] = useState({
    title: {text: "Calcium in mmol/L",},

    data: Caldata.sort((a, b) => a.date - b.date),
    series: [

      {type: "line",

        xKey: "date",

        yKey: "value",

        yName: "Calcium",

      },
      {
    axes: {
        x: {
            type: 'time',
        },
    },
}

    ],

    });


  return <AgCharts options={options} />;};

    const LitChart= () => {
    const [options, setOptions] = useState({
    title: {text: "Lithium in mmol/L",},

    data: Litdata.sort((a, b) => a.date - b.date),
    series: [

      {type: "line",

        xKey: "date",

        yKey: "value",

        yName: "Lithium",

      },
      {
    axes: {
        x: {
            type: 'time',
        },
    },
}

    ],

    }); return <AgCharts options={options} />;};
return<Container>
    <EGFRChart/>
    <hr/>
    <TSHChart/>
    <hr/>
    <CalChart/>
    <hr/>
    <LitChart/>
</Container>
}