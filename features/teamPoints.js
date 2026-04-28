function getTeamPoints(drivers) {
  const teamPoints = {};

  for (let driver of drivers) {
    if (teamPoints[driver.team] === undefined) {
      teamPoints[driver.team] = 0;
    }

    teamPoints[driver.team] += driver.points;
  }

  return teamPoints;
}

module.exports = getTeamPoints;