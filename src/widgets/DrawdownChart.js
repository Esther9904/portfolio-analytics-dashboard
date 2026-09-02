import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { mockNavData, calculateDrawDown } from "../lib/mockData";

export default function DrawdownChart({ config }) {
    const history= mockNavData[config.portfolioId];
    const down= calculateDrawDown(history);
    return (
        <LineChart width={300} height={150} data={down}>
            <XAxis dataKey="date" />
            <YAxis />
            <Line dataKey="drawdown" stroke="#8884d8" />
            <Tooltip />
        </LineChart>
    )
}