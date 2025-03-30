const db = require('../models');
const UserProgress = db.userProgress;
const User = db.user;

exports.getStats = async (req, res) => {
  // Get total nodes, total players, and total friends
  // return a json object with the total nodes, total players, and total friends
  const playerCount = await getTotalPlayers();
  const nodeCount = await getTotalOfColumn('nodes');
  const friendCount = await getTotalOfColumn('friends');
  return res
    .status(200)
    .send(
      JSON.stringify(generateStatsJSON(nodeCount, playerCount, friendCount)),
    );
};

generateStatsJSON = (nodesTotal, playersTotal, friendsTotal) => {
  // Generate stats json for client
  return {
    totalNodes: nodesTotal,
    totalPlayers: playersTotal,
    totalFriends: friendsTotal,
  };
};

getTotalOfColumn = async (column) => {
  // Get total of column from userProgress table
  return (
    await UserProgress.aggregate([
      {
        $group: {
          _id: null,
          count: {
            $sum: {$size: `$${column}`},
          },
        },
      },
    ])
  )[0].count;
};

getTotalPlayers = async () => {
  // Get total players from user table
  return await User.countDocuments();
};
