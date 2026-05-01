function getDriversByMinPoints(drivers, team, minPoints){
    let result = [];
    for(let driver of drivers){
        if(driver.team === team && driver.points > minPoints){
            result.push(driver);

        }

    }
    return result;
}

module.exports = getDriversByMinPoints;