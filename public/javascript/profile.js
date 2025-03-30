const usernameElement = document.getElementById('username-text');
const percentageElement = document.getElementById('percent-complete-text');
const overviewNodesElement = document.getElementById('overview-nodes-text');
const overviewFriendsElement = document.getElementById('overview-friends-text');
const overviewItemsElement = document.getElementById('overview-items-text');
const planetNodesElement = document.getElementById('planet-nodes-text');
const planetFriendsElement = document.getElementById('planet-friends-text');
const planetItemsElement = document.getElementById('planet-items-text');
const planetNameElement = document.getElementById('planet-name-text');
const planetPercentageElement = document.getElementById(
  'planet-percentage-text',
);

let progressData = {};

onPageLoad = () => {
  fetch('/api/profile/getinfo', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
  })
    .then(async (response) => {
      const data = await response.json();
      if (response.status === 200) {
        progressData = data;
        changeElements();
        updatePlanetInfo('earth');
      } else {
        console.log(response.status);
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

changeElements = () => {
  nodeSummary = summariseData(progressData.progress, 'nodes');
  itemsSummary = summariseData(progressData.progress, 'items');
  friendsSummary = summariseData(progressData.progress, 'friends');

  // change elements
  usernameElement.innerText = progressData.username;
  percentageElement.innerText = `${generatePercentage(nodeSummary)}% completed`;
  overviewNodesElement.innerText = nodeSummary.complete;
  overviewItemsElement.innerText = itemsSummary.complete;
  overviewFriendsElement.innerText = friendsSummary.complete;
};

summariseData = (progress, propertyName) => {
  const Summary = {complete: 0, total: 0};
  for (const key in progress) {
    if (Object.prototype.hasOwnProperty.call(progress, key)) {
      Summary.complete += progress[key][propertyName].complete;
      Summary.total += progress[key][propertyName].total;
    }
  }
  return Summary;
};

generatePercentage = (nodeSummary) => {
  return Math.round((nodeSummary.complete / nodeSummary.total) * 100);
};

updatePlanetInfo = (planetName) => {
  planetNameElement.innerText =
    planetName.charAt(0).toUpperCase() + planetName.slice(1);
  planetPercentageElement.innerText = `${generatePercentage(
    progressData.progress[planetName].nodes,
  )}% completed`;
  planetNodesElement.innerText = `${progressData.progress[planetName].nodes.complete}/${progressData.progress[planetName].nodes.total}`;
  planetItemsElement.innerText = `${progressData.progress[planetName].items.complete}/${progressData.progress[planetName].items.total}`;
  planetFriendsElement.innerText = `${progressData.progress[planetName].friends.complete}/${progressData.progress[planetName].friends.total}`;
};

onPageLoad();
