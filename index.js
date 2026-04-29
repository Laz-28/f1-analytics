const drivers = require("./data/drivers");
const getTeamPoints = require("./features/teamPoints");

const result = getTeamPoints(drivers);

console.log(result);

//Full display
for(let driver of drivers){
    console.log(driver.name+ " - "+ driver.team +" - "+ driver.points)
}

//Displaying Hamilton and Russel only

for (let driver of drivers) {
  if (
    (driver.team === "Ferrari" && driver.points < 34) || (driver.team === "Mercedes" &&
    driver.points > 50)
  ) {
    console.log(driver.name + " - " + driver.team);
  }
}


