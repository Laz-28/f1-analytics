function getDriversByMinpoints(drivers, minPoints){
    let result = [];
    for(let driver of drivers){
        if(driver.points > minPoints){
            result.push(driver.name);

        }

    }
    return result;
}

module.exports = getDriversByMinpoints;