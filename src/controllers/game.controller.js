const {verifyToken} = require('../middlewares/authJWT');
const storyNodes = require('../configs/story.config.js');
const db = require('../models');
const UserProgress = db.userProgress;

exports.startGame = (req, res) => {
  // if session.continuegame is true, then the user is continuing the game
  // else overwite the session with a new game
  if (!req.session.continuegame) {
    req.session.state = {
      currentNodeId: 1,
      nodeHistory: [1],
      items: {},
      friends: {},
      misc: {},
    };
  }
  req.session.continuegame = false;
  //return node
  return res
    .status(200)
    .send(JSON.stringify(generateClientJSON(req.session.state)));
};

exports.nextTurn = (req, res) => {
  // get last node
  const currentTextNode = storyNodes.find(
    (textNode) => textNode.id === req.session.state.currentNodeId,
  );
  // generate array of valid options from last node
  const validOptions = [];
  currentTextNode.options.forEach((option) => {
    if (showOption(option, req.session.state)) {
      validOptions.push({
        id: currentTextNode.options.indexOf(option),
        nextNode: option.nextNode,
        setState: option.setState,
      });
    }
  });
  // Get option object at index of client id
  const option = validOptions.find((option) => option.id === req.body.optionId);
  if (option !== undefined) {
    if (option.nextNode < 0) {
      if (verifyToken(req, res) === 200) {
        addProgress(req.session.userId, req.session.state);
      }
      return this.startGame(req, res);
    }
    // if state is set, set state
    if (option.setState !== undefined) {
      // eslint-disable-next-line guard-for-in
      for (const key in option.setState) {
        req.session.state[key] = Object.assign(
          req.session.state[key],
          option.setState[key],
        );
      }
    }
    // update current node and node history
    req.session.state.nodeHistory.push(option.nextNode);
    req.session.state.currentNodeId = option.nextNode;
    // return next node
    return res
      .status(200)
      .send(JSON.stringify(generateClientJSON(req.session.state)));
  }
  const error = new Error('That was not an option that was available!');
  error.code = '400';
  throw error;
};

exports.signInGame = (req, res) => {
  // set continuegame to true then redirect to sign in page
  req.session.continuegame = true;
  if (verifyToken(req, res) !== 200) {
    req.session.route = '/play';
    return res.redirect('/auth?loginmethod=signin');
  }
  return res.redirect('/play');
};

generateClientJSON = (state) => {
  // generate a JSON object that the client can use to render the game
  // the JSON object contains information about the current node, the options available, and the state of the game
  const textNode = storyNodes.find(
    (textNode) => textNode.id === state.currentNodeId,
  );
  const clientOptions = [];
  let gameEnd = false;
  textNode.options.forEach((option) => {
    if (showOption(option, state)) {
      const text = option.text;
      const index = textNode.options.indexOf(option);
      if (option.nextNode < 0) {
        gameEnd = true;
      }
      clientOptions.push({
        text: text,
        id: index,
      });
    }
  });
  return {
    text: textNode.text,
    options: clientOptions,
    friends: getTrueKeys(state.friends),
    items: getTrueKeys(state.items),
    gameEnd: gameEnd,
  };
};

showOption = (option, state) => {
  // check if option is available based on state
  return option.requiredState == null || option.requiredState(state);
};

getTrueKeys = (dictionary) => {
  // get all keys in dictionary that are true
  return Object.keys(dictionary)
    .filter(function (k) {
      return dictionary[k];
    })
    .map(String);
};

addProgress = async (userId, state) => {
  // add progress to user's progress document
  const currentProgress = await UserProgress.findOne({user_id: userId})
    .then((result) => {
      return result;
    })
    .catch((err) => {
      const error = new Error(err);
      error.code = '500';
      throw error;
    });
  if (currentProgress === null) {
    const userProfile = new UserProgress({
      user_id: userId,
      nodes: state.nodeHistory,
      items: getTrueKeys(state.items),
      friends: getTrueKeys(state.friends),
    });
    return await userProfile.save((err, userProfile) => {
      if (err) {
        const error = new Error(err);
        error.code = '500';
        throw error;
      }

      userProfile.save((err) => {
        if (err) {
          const error = new Error(err);
          error.code = '500';
          throw error;
        }
      });
    });
  }
  return await UserProgress.findOneAndUpdate(
    {user_id: userId},
    {
      $push: {
        nodes: {
          $each: state.nodeHistory.filter(
            (item) => !currentProgress.nodes.includes(item),
          ),
        },
        items: {
          $each: getTrueKeys(state.items).filter(
            (item) => !currentProgress.items.includes(item),
          ),
        },
        friends: {
          $each: getTrueKeys(state.friends).filter(
            (item) => !currentProgress.friends.includes(item),
          ),
        },
      },
    },
  ).catch((err) => {
    const error = new Error(err);
    error.code = '500';
    throw error;
  });
};
