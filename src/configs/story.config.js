/* eslint max-len: 0 */ // --> OFF
/* eslint quotes: 0 */ // --> OFF

module.exports = [
  {
    id: 1,
    text: 'In a universe far far away, a new species of frog have finally been birthed - unique for the fact that they can breathe in space!',
    options: [
      {
        text: '>>>',
        nextNode: 2,
      },
    ],
    location: 'earth',
  },
  {
    id: 2,
    text: "Most refer to the extraordinary species as AstroFrogs and you, you are one of them!\n\nIt's always been a dream of yours to travel to space, and at long last your time has come. You look up at the stars and see your whole life ahead of you.",
    options: [
      {
        text: '>>>',
        nextNode: 3,
      },
    ],
    location: 'earth',
  },
  {
    id: 3,
    text: 'After narrowing your choice to three objects, you try and decide what to take on your journey - knowing that your choice could change fate forever.',
    options: [
      {
        text: 'A bottle of water',
        setState: {items: {'Water Bottle': true}},
        nextNode: 4,
      },
      {
        text: 'Your trusty calculator',
        setState: {items: {Calculator: true}},
        nextNode: 4,
      },
      {
        text: 'A small toolbox',
        setState: {items: {Toolbox: true}},
        nextNode: 4,
      },
    ],
    location: 'earth',
  },
  {
    id: 4,
    text: 'Finally, the fated day has arrived. You hopped courageously onto your shuttle and began launch preparations...\n\n3\n\n2\n\n1\n\nLift off...',
    options: [
      {
        text: '>>>',
        nextNode: 5,
      },
    ],
    location: 'earth',
  },
  {
    id: 5,
    text: "Your space ship blasts through the clouds, revealing the stunning expanse of space.\n\nAfter a while you see a small white spec in the distance - it's the moon!",
    options: [
      {
        text: 'Divert your course and land',
        nextNode: 7,
      },
      {
        text: 'Continue through space',
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
  {
    id: 6,
    text: 'After leaving the moon behind, you begin to witness the red glow of mars engulf you shuttle. You look down and see the cities bustling with life. You consider whether to land your shuttle and explore.',
    options: [
      {
        text: 'Explore the red planet',
        nextNode: 39,
      },
      {
        text: 'Decide to ignore it',
        nextNode: 9,
      },
    ],
    location: 'mars',
  },
  {
    id: 7,
    text: "The sound of roaring engines fade into the void of space as the shuttle comes to an abrupt halt on the moon's silvery surface",
    options: [
      {
        text: 'Frolick',
        nextNode: 14,
      },
      {
        text: 'Investigate',
        nextNode: 15,
      },
      {
        text: 'Depart',
        nextNode: 16,
      },
    ],
    location: 'moon',
  },
  {
    id: 8,
    text: 'Similar to before you look around to see what options are present to you on this planet and try and decide what to do next!',
    options: [
      {
        text: 'Follow the map',
        requiredState: (currentState) => currentState.items['Mysterious Map'],
        nextNode: 32,
      },
      {
        text: 'Search for water',
        nextNode: 33,
      },
      {
        text: 'Sunbathe',
        nextNode: 34,
      },
      {
        text: 'Depart',

        nextNode: 51,
      },
    ],
    location: 'mars',
  },
  {
    id: 9,
    text: 'Your engines ramp up as you hurtle deeper into space. A subtle beeping noise signifies your fuel tank is low and so you decide your next planet will be your last.',
    options: [
      {
        text: '>>>',
        nextNode: 10,
      },
    ],
    location: 'saturn',
  },
  {
    id: 10,
    text: 'The rings of Saturn loomed in the distance and the surface bulged up and down. As you approach, you see a station rising above the gaseous surface, thoroughly battered by the winds rising off the planet. You see a small landing pad just asking for you to visit.',
    options: [
      {
        text: 'Steer the ship towards the station',
        nextNode: 11,
      },
      {
        text: 'Ignore the pad',
        nextNode: 12,
      },
    ],
    location: 'saturn',
  },
  {
    id: 11,
    text: 'You carefully manoeuvre yourself towards the planet, being careful to control the thrust as you descend.',
    options: [
      {
        text: '>>>',
        nextNode: 45,
      },
    ],
    location: 'saturn',
  },
  {
    id: 12,
    text: 'You decide your journey has finally come to a close as you observe your fuel bar approaching zero. You turn your shuttle around and begin heading home.',
    options: [
      {
        text: '>>>',
        nextNode: 13,
      },
    ],
    location: 'earth',
  },
  {
    id: 13,
    text: 'Upon your return to Earth you are met with a warm welcome and hugs from all your friends back home.',
    options: [
      {
        text: 'Restart',
        nextNode: -1,
      },
    ],
    location: 'earth',
  },
  {
    id: 14,
    text: 'The low gravity made the perfect environment for some light hearted hopping! You hop up and down the moon surface for hours until you finally find yourself physically exhausted and decide to rest.',
    options: [
      {
        text: '>>>',
        nextNode: 17,
      },
    ],
    location: 'moon',
  },
  {
    id: 15,
    text: 'The first thing any good explorer, such as yourself, should do is to assess their surroundings. You scan the environment carefully and notice a polling red light in the distance and curiously head over to it.',
    options: [
      {
        text: '>>>',
        nextNode: 25,
      },
    ],
    location: 'moon',
  },
  {
    id: 16,
    text: 'While your stay was short, it was a great experience and you will look back on it fondly. You start heading back onto the shuttle and just before leaving you decide to take a small souvenir to remember your brief visit.',
    options: [
      {
        text: '>>>',
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
  {
    id: 17,
    text: "As you lay on your back, you noticed a small fish swimming in the sky just above you. It's scales were tinted brown and it almost looked like it was covered in dirt.\n\nYou decide to approach the fish to say hi.",
    options: [
      {
        text: '>>>',
        nextNode: 18,
      },
    ],
    location: 'moon',
  },
  {
    id: 18,
    text: "After trying to commune with the fish, you find that the fish can't speak your language. This doesn't stop you from wanting to hang out though!",
    options: [
      {
        text: 'Douse with water',
        nextNode: 19,
        requiredState: (currentState) => currentState.items['Water Bottle'],
        setState: {items: {'Water Bottle': false, 'Empty Bottle': true}},
      },
      {
        text: 'Ignore them',
        nextNode: 20,
        requiredState: (currentState) => !currentState.items['Water Bottle'],
      },
      {
        text: 'Keep them company',
        nextNode: 22,
      },
      {
        text: 'Ignore Them',
        nextNode: 24,
        requiredState: (currentState) => currentState.items['Water Bottle'],
      },
    ],
    location: 'moon',
  },
  {
    id: 19,
    text: 'Upon dousing the small creating in water you noticed its scales light up a radiant green, bouncing the light of the sun into a prism of beautiful colours.\n\nThe small swam around you as if to say thanks and continued to follow you, occasionally splashing you with refreshing air currents.',
    options: [
      {
        text: '>>>',
        setState: {friends: {'Olivia The Fish': true}},
        nextNode: 21,
      },
    ],
    location: 'moon',
  },
  {
    id: 20,
    text: "While you wish that you could have made friends with the fish, you know it would've been rude to disturb the little creature. Maybe next time! ",
    options: [
      {
        text: 'Investigate the surface',
        nextNode: 15,
      },
      {
        text: 'Leave the planet',
        nextNode: 16,
      },
    ],
    location: 'moon',
  },
  {
    id: 21,
    text: "As you stepped up the ramp of your shuttle, the small fish shook its fins and a beautiful scale fell into your hand. As you left you knew you'd made a friend for life.",
    options: [
      {
        text: '>>>',
        setState: {items: {"Olivia's Scale": true}},
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
  {
    id: 22,
    text: "While you can do little to help the little fishy's condition, you stay with them and keep them company. This seems to raise their morale and they affectionately nuzzle your face.",
    options: [
      {
        text: '>>>',
        nextNode: 23,
      },
    ],
    location: 'moon',
  },
  {
    id: 23,
    text: "When they begin to look a little happier, you start heading back to your ship as the sun was setting. While you couldn't physically help them, you did the best you could to make their day a little better.",
    options: [
      {
        text: '>>>',
        setState: {friends: {'Olivia The Fish': true}},
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
  {
    id: 24,
    text: "You have concerns about running out of water and without being able to communicate with the creature you don't want to accidently hurt them. Therefore you avoid pouring your water over their dry scales, at least this is what you told yourself.\n\nFeeling a little guilty, you head back to the shuttle and prepare for launch.",
    options: [
      {
        text: '>>>',
        nextNode: 5,
      },
    ],
    location: 'moon',
  },
  {
    id: 25,
    text: 'Upon approaching the flashing light, you see a crashed space ship which has been rigged into some sort of housing. The lights seem to be off and the door looks eerily sealed.',
    options: [
      {
        text: 'Press on',
        nextNode: 27,
      },
      {
        text: 'Run away',
        nextNode: 26,
      },
    ],
    location: 'moon',
  },
  {
    id: 26,
    text: 'You follow your brains urge to avoid the scary space craft and scamper back to your ship.',
    options: [
      {
        text: '>>>',
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
  {
    id: 27,
    text: 'Though terrifying, you press on and with a hefty ribbit you force the door open.',
    options: [
      {
        text: '>>>',
        nextNode: 99,
      },
    ],
    location: 'moon',
  },
  {
    id: 28,
    text: "For the next 20 years you settle down in your new home and have many great days with your now old friend. Who would have thought you'd find another AstroFrog!",
    options: [
      {
        text: 'Restart',
        nextNode: -1,
      },
    ],
    location: 'moon',
  },
  {
    id: 29,
    text: "A glimmer of light shines in the AstroFrog's eyes. For the next couple days you work on expanding their base and add a couple new rooms for your friend to inhabit.\n\nAt the end of the final day your friend proposes an idea, would you like to stay and live with them for a while?",
    options: [
      {
        text: 'Agree to stay',
        nextNode: 43,
      },
      {
        text: 'Politely decline',
        nextNode: 47,
      },
    ],
    location: 'moon',
  },
  {
    id: 30,
    text: 'You collect yourself, and let out a squeeky `hiiiiii`. You both burst out laughing and the frog hops up to you to give you a warm embrace.\n\nAfter the frog explained their condition you realise their home could do with an upgrade, you look down at ur belly and see if you can help.',
    options: [
      {
        text: 'Agree to help',
        nextNode: 29,
        requiredState: (currentState) => currentState.items['Toolbox'],
        setState: {friends: {'Morgana The Frog': true}},
      },
      {
        text: 'Make an excuse for not helping',
        nextNode: 101,
        requiredState: (currentState) => currentState.items['Toolbox'],
      },
      {
        text: 'Apologise that you have nothing that can help',
        nextNode: 100,
        requiredState: (currentState) => !currentState.items['Toolbox'],
      },
    ],
    location: 'moon',
  },
  {
    id: 31,
    text: 'The realisation that you have just broken into their home occurs to you and in a split second you begin frantically hopping back to your ship. You start up the engines, flustered, and try to calm down so you can take off safely.',
    options: [
      {
        text: '>>>',
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
  {
    id: 32,
    text: "You pull out the map your friend had given you and after a lot of rotating you realise it was a map of mars and upon inspection you see an enticing 'x' on the map. \n\nYou set off to see what you can find! It's not long though until you see a golden shine on the horizen. It doesn't seem to match the map but it could be something important. Should you go check it out?",
    options: [
      {
        text: 'Follow the map',
        nextNode: 35,
      },
      {
        text: 'Follow the shimmer',
        nextNode: 49,
      },
    ],
    location: 'mars',
  },
  {
    id: 33,
    text: 'You head over to the water in the distance and to your surprise you find a giant oasis. There were tall trees and an abundance of fresh grace on an otherwise red planet!',
    options: [
      {
        text: 'Scoop up water',
        requiredState: (currentState) => currentState.items['Empty Bottle'],
        nextNode: 52,
      },
      {
        text: 'Dive into the water',
        nextNode: 53,
      },
    ],
    location: 'mars',
  },
  {
    id: 34,
    text: 'You lie down and decide to sunbathe. The warm heat of the sun quickly sends you to sleep but upon waking up you notice your back has started getting sun burnt and you quickly rush back to your ship to cool off. You decide this planet is too hot for you and start to take off.',
    options: [
      {
        text: '>>>',
        nextNode: 9,
      },
    ],
    location: 'mars',
  },
  {
    id: 35,
    text: 'You decide to ignore the shimmer and trust your navigation skills, your curiosity trumped your greed.\n\nAfter another hour of trekking you finally reach the x. It seems to lead to a dark cave with a haunting purple glow.',
    options: [
      {
        text: 'Explore deeper',
        setState: {items: {'Mysterious Map': false}},
        nextNode: 37,
      },
      {
        text: 'Head back',
        setState: {items: {'Mysterious Map': false}},
        nextNode: 38,
      },
    ],
    location: 'mars',
  },
  {
    id: 36,
    text: 'After a bit of awkward silence, the axolotl explains that they can send you to a location of your choice as a reward for finding them. You think hard about where you want to go...',
    options: [
      {
        text: 'Go home',
        setState: {items: {'Magic Dust': true}},
        nextNode: 41,
      },
      {
        text: 'Visit Saturn',
        setState: {items: {'Magic Dust': true}},
        nextNode: 42,
      },
      {
        text: 'Visit Olivia',
        requiredState: (currentState) =>
          !currentState.friends['Olivia The Fish'],
        setState: {items: {'Magic Dust': true}},
        nextNode: 46,
      },
      {
        text: 'Visit Morgana',
        requiredState: (currentState) =>
          !currentState.friends['Morgana The Frog'],
        setState: {items: {'Magic Dust': true}},
        nextNode: 48,
      },
      {
        text: 'Politely decline',
        nextNode: 44,
      },
    ],
    location: 'mars',
  },
  {
    id: 37,
    text: 'You cautiously enter the cave and follow the path downwards. You here the sound of running water and as you turn the corner you see a robbed animal floating above the rocks!',
    options: [
      {
        text: '>>>',
        nextNode: 40,
      },
    ],
    location: 'mars',
  },
  {
    id: 38,
    text: 'You scamper back to where you landed and try to decide what paths are a bit less scary.',
    options: [
      {
        text: '>>>',
        nextNode: 8,
      },
    ],
    location: 'mars',
  },
  {
    id: 39,
    text: "You start to prepare for landing and engage your landing gears. With a light thud you land on the red planet's surface and with the puff of depressurisation the doors open.",
    options: [
      {
        text: '>>>',
        nextNode: 8,
      },
    ],
    location: 'mars',
  },
  {
    id: 40,
    text: 'The haunted figure turns to look at you and suddenly your fears disperse. Its an adorable little axolotl...\n\nYou suddenly hear a voice in your head and it describes how the creature infront of you is Abu the magical genie axolotl. They warmly introduce themselves and you do the same.',
    options: [
      {
        text: '>>>',
        setState: {friends: {'Mysterious Axolotl': true}},
        nextNode: 36,
      },
    ],
    location: 'mars',
  },
  {
    id: 41,
    text: 'You decide that you have had enough of space and miss your friends. You ask the genie to send you home and in a split second you find yourself landing back on Earth!',
    options: [
      {
        text: '>>>',
        nextNode: 13,
      },
    ],
    location: 'mars',
  },
  {
    id: 42,
    text: 'You decide to speed up your trip to the next planet and request to be taken to Saturn along with your ship. In a poof of smoke you look around and find yourself on the landing pad of the gas giant.',
    options: [
      {
        text: '>>>',
        nextNode: 45,
      },
    ],
    location: 'mars',
  },
  {
    id: 43,
    text: 'You are taken back by their offer but you have loved being around them. You say yes and give them a big hug to show how thankful you are.',
    options: [
      {
        text: '>>>',
        nextNode: 28,
      },
    ],
    location: 'moon',
  },
  {
    id: 44,
    text: 'You politely decline, you are sceptical of the safety of the operation and quickly hop back up to the surface.',
    options: [
      {
        text: '>>>',
        nextNode: 8,
      },
    ],
    location: 'mars',
  },
  {
    id: 45,
    text: 'When you look around you see two main buildings. A derelict building with three floors and a control centre for a giant solar wind farm. The only question is where to explore first!',
    options: [
      {
        text: 'Walk up to the control room',
        nextNode: 55,
      },
      {
        text: 'Walk into the other building',
        nextNode: 56,
      },
      {
        text: 'Decide to take off',
        nextNode: 68,
      },
    ],
    location: 'saturn',
  },
  {
    id: 46,
    text: 'A bit of a weird request, you decide you want to be able to talk to fish. The axolotl agrees though and with a wave of their hand you find yourself gliding along the currents with you friend from the moon!',
    options: [
      {
        text: 'Restart',
        nextNode: -1,
      },
    ],
    location: 'mars',
  },
  {
    id: 47,
    text: 'You politely decline the offer and the frog understands that you still have a life of adventure ahead.\n\nOn your way out the frog passes you not only a mysterious map but also a luminescent shard of a star. You gasp knowing just how rare these are and thank them profusely.',
    options: [
      {
        text: '>>>',
        setState: {items: {'Mysterious Map': true, 'Star Shard': true}},
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
  {
    id: 48,
    text: 'You feel like your adventurous life has now come to a close and want to live out the rest of your life with your close friend back on the moon. With a quick gurgle from the axolotl, you find youself flying back through space.',
    options: [
      {
        text: '>>>',
        nextNode: 28,
      },
    ],
    location: 'moon',
  },
  {
    id: 49,
    text: "You get to the shimmer and find a mysterious golden token on a pedestal, glistening in the light of the sun. You go to pick it up, enticed by it's beauty.",
    options: [
      {
        text: '>>>',
        nextNode: 50,
      },
    ],
    location: 'mars',
  },
  {
    id: 50,
    text: 'SCRRRRRRRRRRRRRRRRRRRRRRRRECH\n\nA giant gaping hole appears underneath you!\n\nIts a trap!\n\nYou try to escape but its too late and you are left plummeting into darkness for your greed...',
    options: [
      {
        text: 'Restart',
        nextNode: -1,
      },
    ],
    location: 'mars',
  },
  {
    id: 51,
    text: 'After looking around for a bit, you decide you are done with this planet for now and with a flick of a switch the shuttle roars to life...',
    options: [
      {
        text: '>>>',
        nextNode: 9,
      },
    ],
    location: 'mars',
  },
  {
    id: 52,
    text: 'You lean down to the oasis and scoop up water in your empty bottle.',
    options: [
      {
        text: '>>>',
        setState: {items: {'Water Bottle': true, 'Empty Bottle': false}},
        nextNode: 54,
      },
    ],
    location: 'mars',
  },
  {
    id: 53,
    text: 'You dive head first into the refreshing water and splash around for a bit in the cool oasis.',
    options: [
      {
        text: '>>>',
        setState: {misc: {dived: true}},
        nextNode: 54,
      },
    ],
    location: 'mars',
  },
  {
    id: 54,
    text: 'You try and think to yourself if there is anything else you want to do while your at the oasis.',
    options: [
      {
        text: 'Fill Bottle',
        requiredState: (currentState) => currentState.items['Empty Bottle'],
        nextNode: 52,
      },
      {
        text: 'Go Diving',
        requiredState: (currentState) => !currentState.misc['dived'],
        nextNode: 53,
      },
      {
        text: 'Sunbathe',
        nextNode: 34,
      },
      {
        text: 'Follow the map',
        requiredState: (currentState) => currentState.items['Mysterious Map'],
        nextNode: 32,
      },
      {
        text: 'Leave Mars',
        nextNode: 51,
      },
    ],
    location: 'mars',
  },
  {
    id: 55,
    text: 'You step into the control room and see a central console. You start hopping up to it and as u do it jumps to life. A large company logo flashes up before glitching into a distorted face.',
    options: [
      {
        text: '>>>',
        setState: {misc: {'visit computer': true}},
        nextNode: 82,
      },
    ],
    location: 'saturn',
  },
  {
    id: 56,
    text: 'You step into the old, dilapidated building and notice a stair case leading upstairs and downstairs. You nervously approach them and try and decide where to go first.',
    options: [
      {
        text: 'Head downstairs',
        requiredState: (currentState) => !currentState.misc['visit crab'],
        nextNode: 57,
      },
      {
        text: 'Head upstairs',
        requiredState: (currentState) => !currentState.misc['visit fish'],
        nextNode: 58,
      },
    ],
    location: 'saturn',
  },
  {
    id: 57,
    text: 'You walk downstairs, noticing a shimmer along the wall.',
    options: [
      {
        text: '>>>',
        nextNode: 59,
      },
    ],
    location: 'saturn',
  },
  {
    id: 58,
    text: 'You head upstairs, hearing a quiet mumbling.',
    options: [
      {
        text: '>>>',
        nextNode: 72,
      },
    ],
    location: 'saturn',
  },
  {
    id: 59,
    text: "As you turned the corner you saw the where the twinkling lights were coming from, it was a cute little crab shown in glitter. Boastfully the crab burst out: 'Welcome to Tamatoa's Layer! Surrender your shiny things!'",
    options: [
      {
        text: 'Hand over the scale',
        requiredState: (currentState) => currentState.items["Olivia's Scale"],
        setState: {items: {"Olivia's Scale": false}},
        nextNode: 60,
      },
      {
        text: 'Say hi',
        nextNode: 62,
      },
      {
        text: 'Hop away',
        nextNode: 61,
      },
    ],
    location: 'saturn',
  },
  {
    id: 60,
    text: "You reluctantly hand over your friend's scale in fear and back away slowly.\n\nThe eyes of the crab sparkled as it has finally been seen as intimidating. It apologised for scaring you and handed you back your scale as well as a treasure of theirs to say thank you for playing along.",
    options: [
      {
        text: '>>>',
        setState: {
          items: {"Olivia's Scale": true},
          friends: {'Tamatoa The Crab': true},
        },
        nextNode: 67,
      },
    ],
    location: 'saturn',
  },
  {
    id: 61,
    text: 'You run away screaming, up the stairs you came from and out across the walkway.',
    options: [
      {
        text: '>>>',
        nextNode: 68,
      },
    ],
    location: 'saturn',
  },
  {
    id: 62,
    text: "You nervously say hi and crouch down to eye level with the little crustacean. You ask them what they're doing and they tell u they love shiny things.",
    options: [
      {
        text: 'Hand them the scale.',
        requiredState: (currentState) => currentState.items["Olivia's Scale"],
        setState: {
          items: {"Olivia's Scale": false},
          friends: {'Tamatoa The Crab': true},
        },
        nextNode: 63,
      },
      {
        text: 'Admire the treasure',
        setState: {friends: {'Tamatoa The Crab': true}},
        nextNode: 64,
      },
    ],
    location: 'saturn',
  },
  {
    id: 63,
    text: 'You look into your pocket and see a the small green scale your friend on the moon left you. You know the crab would appreciate it more and so you go to pass over the scale to them. They are taken aback and look like they are about to cry tears of joy.',
    options: [
      {
        text: '>>>',
        nextNode: 65,
      },
    ],
    location: 'saturn',
  },
  {
    id: 64,
    text: 'You look over and see a pile of treasure, most of it just metal bolts which you find amusing. How cute. You compliment Tamatoa and they seem happy that you commented.',
    options: [
      {
        text: '>>>',
        nextNode: 65,
      },
    ],
    location: 'saturn',
  },
  {
    id: 65,
    text: 'You ask to take a souvenir and the crab looks happy that you would want one of their treasures. They scuttle through the pile and pass out a small, shiny bolt.',
    options: [
      {
        text: '>>>',
        setState: {
          items: {'Shiny Bolt': true},
          misc: {'visit crab': true},
        },
        nextNode: 67,
      },
    ],
    location: 'saturn',
  },
  {
    id: 67,
    text: 'You hang out with Tamatoa for a while longer to entertain them. After a while you leave and decide what to do next.',
    options: [
      {
        text: 'Go to the control room',
        requiredState: (currentState) => !currentState.misc['visit computer'],
        nextNode: 55,
      },
      {
        text: 'Go upstairs',
        requiredState: (currentState) => !currentState.misc['visit fish'],
        nextNode: 58,
      },
      {
        text: 'Return to ship',
        nextNode: 70,
      },
    ],
    location: 'saturn',
  },
  {
    id: 68,
    text: 'The wobbly metal platforms make you weary of the structural integrity of the station and you quickly scamper back to your shuttle. ',
    options: [
      {
        text: '>>>',
        nextNode: 12,
      },
    ],
    location: 'saturn',
  },
  {
    id: 70,
    text: 'You head back to the ship, slightly confused and a little worn out.',
    options: [
      {
        text: '>>>',
        nextNode: 12,
      },
    ],
    location: 'saturn',
  },
  {
    id: 72,
    text: "In the centre of the room you see a bowl lit by a spotlight, inside the bowl is a well dressed fish mumbling phrases such as `...someday..., we'll medicate fish experience right out of the fish experience.'.\n\nYou approach the bowl to speak to them.",
    options: [
      {
        text: 'Gossip',
        setState: {
          misc: {'visit fish': true},
          friends: {'Dr. Fish': true},
        },
        nextNode: 74,
      },
      {
        text: 'Ask about Olivia',
        requiredState: (currentState) =>
          !currentState.friends['Olivia The Fish'],
        setState: {
          misc: {'visit fish': true},
          friends: {'Dr. Fish': true},
        },
        nextNode: 76,
      },
    ],
    location: 'saturn',
  },
  {
    id: 73,
    text: "As you leave you think back to a quote the fish said: `Calling it lunacy makes it easier to explain away the things we don't understand.`",
    options: [
      {
        text: 'Go to the control room',
        requiredState: (currentState) => !currentState.misc['visit computer'],
        nextNode: 55,
      },
      {
        text: 'Hop downstairs',
        requiredState: (currentState) => !currentState.misc['visit crab'],
        nextNode: 57,
      },
      {
        text: 'Head back to the ship',
        nextNode: 79,
      },
    ],
    location: 'saturn',
  },
  {
    id: 74,
    text: 'After gossiping to the fish for a while you find out that it can both speak English and its a psychiatrist, how weird.',
    options: [
      {
        text: '>>>',
        nextNode: 73,
      },
    ],
    location: 'saturn',
  },
  {
    id: 75,
    text: 'You scoop up the fish in your bottle and head back to the Moon to hang out with Olivia.',
    options: [
      {
        text: '>>>',
        nextNode: -1,
      },
    ],
    location: 'saturn',
  },
  {
    id: 76,
    text: 'You ask if they know the fish you talked to back on the Moon and to your surprise they do. You gossip a while and get to know each other more.',
    options: [
      {
        text: 'Ask to visit Olivia',
        nextNode: 75,
      },
      {
        text: 'Gossip about life',
        nextNode: 73,
      },
    ],
    location: 'saturn',
  },
  {
    id: 79,
    text: 'You head back to the ship, a little more enlightened then before.',
    options: [
      {
        text: '>>>',
        nextNode: 12,
      },
    ],
    location: 'saturn',
  },
  {
    id: 81,
    text: 'The computer reveals that the real reason they needed the calculation was to travel to a new galaxy where computers and humans coexisted equally. They offer to take you with them as a thank you for helping tem.',
    options: [
      {
        text: 'Explore the galaxy with them',
        nextNode: 97,
      },
      {
        text: 'Say goodbyes',
        nextNode: 98,
      },
    ],
    location: 'saturn',
  },
  {
    id: 82,
    text: "You decide it is polite to introduce yourself and type 'greetings' on the keyboard. Upon doing so you see a block of text appear and upon closely reading it you realise the computer seems upset and had a lot of problems it was stressed about.",
    options: [
      {
        text: 'Console them',
        nextNode: 83,
      },
      {
        text: 'Walk away',
        nextNode: 84,
      },
    ],
    location: 'saturn',
  },
  {
    id: 83,
    text: 'Upon reading the text you notice that the computer is stressed about not being able to solve their calculation because their processor was damaged. You try to console the computer and try to think about how you can help.',
    options: [
      {
        text: 'Help Calculate',
        requiredState: (currentState) => currentState.items['Calculator'],
        setState: {friends: {'Solar Computer': true}},
        nextNode: 87,
      },
      {
        text: 'Repair them',
        requiredState: (currentState) => currentState.items['Toolbox'],
        setState: {friends: {'Solar Computer': true}},
        nextNode: 88,
      },
      {
        text: 'Give them a hug',
        setState: {friends: {'Solar Computer': true}},
        nextNode: 89,
      },
      {
        text: 'Distract them',
        setState: {friends: {'Solar Computer': true}},
        nextNode: 90,
      },
    ],
    location: 'saturn',
  },
  {
    id: 84,
    text: "'This seems weird' you think to yourself as you back away, not wanting to get involved.",
    options: [
      {
        text: '>>>',
        nextNode: 93,
      },
    ],
    location: 'saturn',
  },
  {
    id: 86,
    text: 'You have seen enough and the home sickness is getting a little too much. You start up your engines for the last time and start leaving atmosphere.',
    options: [
      {
        text: '>>>',
        nextNode: 12,
      },
    ],
    location: 'saturn',
  },
  {
    id: 87,
    text: 'You suddenly remember that you bought your own calculator from home! You plug in the values and like magic you find the answer the computer wanted. The computer hummed with excitement!',
    options: [
      {
        text: '>>>',
        nextNode: 81,
      },
    ],
    location: 'saturn',
  },
  {
    id: 88,
    text: 'You attempt to repair processor but you realise you are missing the essential tools and knowledge for such a complicated job. You look around for other options and you notice a transfer port you can repair instead.',
    options: [
      {
        text: 'Repair the transfer port',
        nextNode: 95,
      },
      {
        text: "Don't risk damaging them",
        nextNode: 96,
      },
    ],
    location: 'saturn',
  },
  {
    id: 89,
    text: 'You awkwardly wrap your little frogs legs around the computer and squeeze them tight to reassure them that everything will be ok.',
    options: [
      {
        text: '>>>',
        nextNode: 91,
      },
    ],
    location: 'saturn',
  },
  {
    id: 90,
    text: 'You decide to distract the computer from their problems and so you put on the best recreation of princess and the frog that you can. The computer found this quite funny because how bad it was and occasionally let out little beeps of joy.',
    options: [
      {
        text: '>>>',
        nextNode: 92,
      },
    ],
    location: 'saturn',
  },
  {
    id: 91,
    text: 'The computer was so fond of this unfamiliar action that it sucked you into its program and now you spend your days watching the solar winds with them!',
    options: [
      {
        text: 'Restart',
        nextNode: -1,
      },
    ],
    location: 'saturn',
  },
  {
    id: 92,
    text: 'After the computer laughs and seems a little happier. it thanks you and goes sleeps as the weight of the stress has thoroughly exhausted it.',
    options: [
      {
        text: '>>>',
        nextNode: 93,
      },
    ],
    location: 'saturn',
  },
  {
    id: 93,
    text: 'After leaving the building you decide what to do next.',
    options: [
      {
        text: 'Visit the other building',
        requiredState: (currentState) =>
          !currentState.misc['visit crab'] && !currentState.misc['visit fish'],
        nextNode: 56,
      },
      {
        text: 'Head back home',
        nextNode: 12,
      },
    ],
    location: 'saturn',
  },
  {
    id: 95,
    text: "After fixing the transfer port you extract the computer's AI and upload them to your shuttle. You then travel back to Earth and after months of research you finally manage to set you friend free in their own robotic body!",
    options: [
      {
        text: 'Restart',
        nextNode: -1,
      },
    ],
    location: 'saturn',
  },
  {
    id: 96,
    text: "You don't want to risk harming the computer any more than you have so you decide to stop trying to repair them.",
    options: [
      {
        text: '>>>',
        nextNode: 93,
      },
    ],
    location: 'saturn',
  },
  {
    id: 97,
    text: 'You plug in the coordinates and you and your new friend hurtle into the great beyond in search for the new galaxy!',
    options: [
      {
        text: 'Restart',
        nextNode: -1,
      },
    ],
    location: 'saturn',
  },
  {
    id: 98,
    text: 'The computer says its goodbyes and after giving one last beep it launches itself into space.',
    options: [
      {
        text: '>>>',
        nextNode: 93,
      },
    ],
    location: 'saturn',
  },
  {
    id: 99,
    text: 'Suddenly the scent of fresh flowers hits you and a blinding beam of light burst out from the hatch. As your eyes adjusted, you notice the inside of the wrecked shuttle has been outfitted into a paradise. Fairy lights line the walls and a luscious garden frames the centre of the room.\n\nTo your left you notice a startled frog, similar to you but seemingly a different colour from yourself.',
    options: [
      {
        text: 'Say hi',
        nextNode: 30,
      },
      {
        text: 'Hop away',
        nextNode: 31,
      },
    ],
    location: 'moon',
  },
  {
    id: 100,
    text: 'The little red frog looks a little sad but understands that you are unable to help.\n\nAfter staying a little longer, you start heading back to your ship, but as you do your new friend hops after you and places a map in your webbed feet. They nod and start heading back to their lunar home.',
    options: [
      {
        text: '>>>',
        setState: {
          friends: {'Morgana The Frog': true},
          items: {'Mysterious Map': true},
        },
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
  {
    id: 101,
    text: "The frog seems a little hurt that a fellow AstroFrog wouldn't provide their assistance but understands you made need the toolkit for yourself.\n\nAfter an awkward silence you decide to go your seperate ways.",
    options: [
      {
        text: '>>>',
        nextNode: 6,
      },
    ],
    location: 'moon',
  },
];
