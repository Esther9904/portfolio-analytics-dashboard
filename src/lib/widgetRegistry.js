import NavChart from "../widgets/NavChart";
import VarGauge from "../widgets/VarGauge";
import DrawdownChart from "../widgets/DrawdownChart";
import CorrelationMatrix from "../widgets/CorrelationMatrix";

export const widgetRegistry = {
    "nav-chart": NavChart,
    "var-gauge": VarGauge,
    "drawdown-chart": DrawdownChart,
    "correlation-matrix": CorrelationMatrix
}
