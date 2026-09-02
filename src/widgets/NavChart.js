import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";
import { mockNavData} from "../lib/mockData";
export default function NavChart({ config }) {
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