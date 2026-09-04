function generateNavHistory(startValue, days) {
    const history = [];
    let currentValue = startValue;
    let currentDate = new Date();
    

    for(let i = 0; i < days; i++) {
        const percentChange = (Math.random() * 0.04) - 0.02;
        currentValue = currentValue * (1 + percentChange)

        history.push({
            date: currentDate.toISOString().split("T")[0],
            value: Math.round(currentValue * 100)/100,
        });

        currentDate.setDate(currentDate.getDate() + 1);
    }
    return history;
}

export function calculateReturns(history) {
    const varDifference = [];
    for(let i = 1; i <= history.length - 1; i++) {
        const difference = (history[i].value - history[i-1].value)/history[i-1].value;
        varDifference.push(difference);
    }
    return varDifference;
}

export function calculateVar(history) {
    const varDifference = calculateReturns(history);
    return Math.min(...varDifference);
}

export function calculateDrawDown(history) {
    const drawdowns = [];
    let peak = history[0].value;

    for(let i = 0; i < history.length;i++) {
        if(history[i].value > peak) {
            peak = history[i].value;
        }
        const dayDrawdown = (history[i].value - peak) / peak;
        drawdowns.push({
            date: history[i].date,
            drawdown: dayDrawdown
        })
    }
    return drawdowns

}

export const mockNavData = {
    A: generateNavHistory(100,180),
    B: generateNavHistory(250,180)
}

