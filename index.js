const drivers = require("./data/drivers");
const getTeamPoints = require("./features/teamPoints");

const result = getTeamPoints(drivers);

console.log(result);