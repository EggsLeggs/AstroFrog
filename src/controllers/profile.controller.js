const storyNodes = require('../configs/story.config.js');
const db = require('../models');
const User = db.user;
const UserProgress = db.userProgress;

exports.getInfo = async (req, res) => {
  // Get username, user's progress, and total progress
  // return a json object with the username, progress, and total progress
  const username = await getUsername(req.session.userId);
  const locationStats = getTotalNodes();
  const userProgress = await getUserProgress(req.session.userId);
  const clientProgress = generateProgressObject(locationStats, userProgress);
  return res
    .status(200)
    .send(JSON.stringify(generateProfileJSON(username, clientProgress)));
};

generateProfileJSON = (username, progressObject) => {
  return {
    username: username,
    progress: progressObject,
  };
};

generateProgressObject = (totalProgress, userProgress) => {
  // Generate progress object for client if userProgress is not null
  // else return empty progress object
  const clientProgress = {};
  if (userProgress !== null) {
    for (const [key, value] of Object.entries(totalProgress)) {
      const planetProgress = {};
      planetProgress['nodes'] = {
        complete: value.nodes.filter(
          (item) => userProgress.nodes.indexOf(item) !== -1,
        ).length,
        total: value.nodes.length,
      };
      planetProgress['items'] = {
        complete: value.items.filter(
          (item) => userProgress.items.indexOf(item) !== -1,
        ).length,
        total: value.items.length,
      };
      planetProgress['friends'] = {
        complete: value.friends.filter(
          (item) => userProgress.friends.indexOf(item) !== -1,
        ).length,
        total: value.friends.length,
      };
      clientProgress[key] = planetProgress;
    }
  }
  return clientProgress;
};

getUsername = async (id) => {
  // Get username from user id
  return await User.findById(id)
    .then((result) => {
      return result.username;
    })
    .catch((err) => {
      const error = new Error(err);
      error.code = '500';
      throw error;
    });
};

getUserProgress = async (id) => {
  // Get user progress from user id
  return await UserProgress.findOne({user_id: id})
    .then((result) => {
      if (result !== null) {
        return result;
      }
      return {nodes: [], items: [], friends: []};
    })
    .catch((err) => {
      const error = new Error(err);
      error.code = '500';
      throw error;
    });
};

getTotalNodes = () => {
  // Get total progress for all planets
  const locationInfo = {
    earth: {
      nodes: [],
      items: [],
      friends: [],
    },
    moon: {
      nodes: [],
      items: [],
      friends: [],
    },
    mars: {
      nodes: [],
      items: [],
      friends: [],
    },
    saturn: {
      nodes: [],
      items: [],
      friends: [],
    },
  };
  storyNodes.forEach((node) => {
    if (node.location === undefined) {
      return;
    }

    locationInfo[node.location].nodes.push(node.id);

    node.options.forEach((option) => {
      if (option.setState !== undefined) {
        for (const key in option.setState) {
          if (key === 'items' || key === 'friends') {
            trueKeys = getTrueKeys(option.setState[key]);
            locationInfo[node.location][key] = locationInfo[node.location][
              key
            ].concat(
              trueKeys.filter(
                (item) => locationInfo[node.location][key].indexOf(item) < 0,
              ),
            );
          }
        }
      }
    });
  });

  return locationInfo;
};

getTrueKeys = (dictionary) => {
  // Get all keys in dictionary that are true
  return Object.keys(dictionary)
    .filter(function (k) {
      return dictionary[k];
    })
    .map(String);
};
