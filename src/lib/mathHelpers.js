export function average(numbers) {
    const sum = numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
    const avg = sum/numbers.length;
    return avg
}

function deviation(numbers) {
    const deviation =[];
    const avg = average(numbers)
    for(let i=0; i < numbers.length; i++) {
        const difference = avg - numbers[i];
        const squared = difference ** 2;
        deviation.push(squared);
    }
    return deviation
}

function variance(numbers) {
    const dev = deviation(numbers);
    const avg = average(dev);
    return avg;
}

export function standardDeviation(numbers) {
    const varianceResult = variance(numbers);
    const result = Math.sqrt(varianceResult);
    return result;
}

export function covariance(returnsA, returnsB) {
    const averageA = average(returnsA);
    const averageB = average(returnsB);
    const deviatedProduct = [];

    for(let i = 0; i < returnsA.length; i++) {
        let deviationA = averageA - returnsA[i];
        let deviationB = averageB - returnsB[i];
        const product = deviationA * deviationB;
        deviatedProduct.push(product);
    }
    const result = average(deviatedProduct);
    return result;
}

export function correlation(returnsA, returnsB) {
    const covarianceResult = covariance(returnsA, returnsB);
    const stanA = standardDeviation(returnsA);
    const stanB = standardDeviation(returnsB);
    const product = stanA * stanB;
    const result = covarianceResult/product;
    return result;
}

