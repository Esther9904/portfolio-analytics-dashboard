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

export const mockSectorData = [
    {
        sector: "Technology",
        portfolioWeight: 0.25,
        benchmarkWeight: 0.20,
        portfolioReturn: 0.09,
        benchmarkReturn: 0.05
    },
    {
        sector: "Healthcare",
        portfolioWeight: 0.20,
        benchmarkWeight: 0.19,
        portfolioReturn: 0.03,
        benchmarkReturn: 0.07
    },
    {
        sector: "Finance",
        portfolioWeight: 0.30,
        benchmarkWeight: 0.25,
        portfolioReturn: 0.09,
        benchmarkReturn: 0.08
    },
    {
        sector: "Energy",
        portfolioWeight: 0.32,
        benchmarkWeight: 0.29,
        portfolioReturn: 0.08,
        benchmarkReturn: 0.07
    }
]

export function calculateAllocationEffect(sectorData) {
    const allocatedArray = []
    for(let i = 0; i < sectorData.length; i++) {
        let allocated = (sectorData[i].portfolioWeight - sectorData[i].benchmarkWeight) * sectorData[i].benchmarkReturn;
        allocated = Math.round(allocated * 100)/100;
        allocatedArray.push({
            sector: sectorData[i].sector,
            allocationEffect: allocated
        })
    }
    return allocatedArray;
}

export function calculateSelectionEffect(sectorData) {
    const selectedArray = [];
    for(let i = 0; i < sectorData.length; i++) {
        let selectedEffect = sectorData[i].benchmarkWeight * (sectorData[i].portfolioReturn - sectorData[i].benchmarkReturn);
        selectedEffect = Math.round(selectedEffect * 100)/100
        selectedArray.push({
            sector: sectorData[i].sector,
            selectionEffect: selectedEffect
        })
    }
    return selectedArray;
}