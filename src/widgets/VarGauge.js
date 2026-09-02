import { mockNavData, calculateVar} from "../lib/mockData";

export default function VarGauge({ config }) {
    const history = mockNavData[config.portfolioId]
    const percent = calculateVar(history) * 100
    const varPercent = Math.round(percent * 100)/100;
    
    return (
        <p>{varPercent}%</p>
    )
}