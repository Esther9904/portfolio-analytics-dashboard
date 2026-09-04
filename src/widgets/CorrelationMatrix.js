import { mockNavData, calculateReturns } from "../lib/mockData";
import { correlation } from "../lib/mathHelpers";

export default function CorrelationMatrix(){
    const returnsA = calculateReturns(mockNavData.A);
    const returnsB = calculateReturns(mockNavData.B);
    const correlationResult = correlation(returnsA, returnsB);
    const result = Math.round(correlationResult * 100)/100;
    return(
        <p>correlation: {result}</p>
    )
}