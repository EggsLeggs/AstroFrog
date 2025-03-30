const friendStatText = document.getElementById('friends-stat');
const nodeStatText = document.getElementById('nodes-stat');
const playerStatText = document.getElementById('players-stat');

loadPage = () => {
  fetch('/api/stats/getstats', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
  })
    .then(async (response) => {
      const data = await response.json();
      if (response.status === 200) {
        changeStatElements(data);
      } else {
        console.log(response.status);
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

changeStatElements = (data) => {
  friendStatText.innerText = data.totalFriends;
  nodeStatText.innerText = data.totalNodes;
  playerStatText.innerText = data.totalPlayers;
};

loadPage();
