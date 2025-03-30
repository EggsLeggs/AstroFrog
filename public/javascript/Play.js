const gameTextElement = document.getElementById('game-text');
const gameDivElement = document.getElementById('game-div');
const itemsListElement = document.getElementById('items-ul');
const friendsListElement = document.getElementById('friends-ul');
const optionButtonsElement = document.getElementById('game-buttons');
const isLoggedIn =
  document.getElementById('master-game-div').dataset.isloggedin;

let delay = 25;

startGame = async () => {
  fetch('/api/game/startgame', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
  })
    .then(async (response) => {
      const data = await response.json();
      if (response.status === 200) {
        changeElements(data);
      } else {
        console.log(response.status);
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

changeElements = async (node) => {
  while (optionButtonsElement.firstChild) {
    optionButtonsElement.removeChild(optionButtonsElement.firstChild);
  }
  while (itemsListElement.firstChild) {
    itemsListElement.removeChild(itemsListElement.firstChild);
  }
  while (friendsListElement.firstChild) {
    friendsListElement.removeChild(friendsListElement.firstChild);
  }
  node.items.forEach((item) => {
    const listItem = document.createElement('li');
    listItem.innerText = item;
    itemsListElement.appendChild(listItem);
  });
  node.friends.forEach((friend) => {
    const listFriend = document.createElement('li');
    listFriend.innerText = friend;
    friendsListElement.appendChild(listFriend);
  });
  delay = 25;
  gameTextElement.innerText = '';
  await typeSentence(node.text);
  if (node.gameEnd && isLoggedIn === 'false') {
    const button = document.createElement('button');
    button.innerText = 'Sign in or Sign up';
    button.classList.add('game-button');
    button.addEventListener('click', () => signinOption());
    optionButtonsElement.appendChild(button);
  }
  node.options.forEach((option) => {
    const button = document.createElement('button');
    button.innerText = option.text;
    button.classList.add('game-button');
    button.addEventListener('click', () => selectOption(option.id));
    optionButtonsElement.appendChild(button);
  });
};

selectOption = (optionId) => {
  fetch('/api/game/nextTurn', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({optionId: optionId}),
  })
    .then(async (response) => {
      const data = await response.json();
      if (response.status === 200) {
        changeElements(data);
      } else {
        console.log(response.status);
      }
    })
    .catch((err) => {
      console.log(err);
    });
};

signinOption = () => {
  fetch('/api/game/sigin', {
    method: 'POST',
  })
    .then(async (response) => {
      window.location.href = response.url;
    })
    .catch((err) => {
      console.log(err);
    });
};

gameDivElement.onclick = function () {
  delay = 6;
};

typeSentence = async (sentence) => {
  const letters = sentence.split('');
  let i = 0;
  while (i < letters.length) {
    await waitForMs(delay);
    gameTextElement.append(letters[i]);
    i++;
  }
  return;
};

waitForMs = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

startGame();
