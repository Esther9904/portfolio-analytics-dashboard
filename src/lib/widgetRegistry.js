import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { mockNavData, calculateVar } from "./mockData";
function NavChart({ config }) {
    const history = mockNavData[config.portfolioId]
    return (
        <LineChart width={300} height={150} data={history}>
            <XAxis dataKey="date" />
            <YAxis />
            <Line dataKey= "value" stroke="#8884d8" />
            <Tooltip />
        </LineChart>
    )
}

function VarGauge({ config }) {
    const history = mockNavData[config.portfolioId]
    const percent = calculateVar(history) * 100
    const varPercent = Math.round(percent * 100)/100;
    
    return (
        <p>{varPercent}%</p>
    )
}

export const widgetRegistry = {
    "nav-chart": NavChart,
    "var-gauge": VarGauge
}