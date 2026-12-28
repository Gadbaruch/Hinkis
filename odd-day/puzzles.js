// One entry per day. `level` runs from 1 (easy) to 4 (hard) and picks the colour. The first four are the answer; `also` lists every other
// honest reading of the drawings (decoys) so validate.mjs can prove that the
// board still splits exactly one way.
const PUZZLES = [{
  no: 1,
  // Opening layout, set by hand: decoys sit together, real groups are scattered.
  layout: ['saw', 'hammer', 'toaster', 'beast', 'piano', 'comb', 'cactus', 'match', 'teapot', 'flower', 'gear', 'stool', 'snowman', 'tripod', 'boot', 'zip'],
  groups: [
    { mark: '●', level: 1, name: 'all teeth, no bite', items: ['comb', 'saw', 'zip', 'gear'] },
    { mark: '▲', level: 3, name: 'exactly three legs', items: ['stool', 'tripod', 'piano', 'beast'] },
    { mark: '■', level: 4, name: 'a head, but no brain', items: ['match', 'hammer', 'flower', 'snowman'] },
    { mark: '✚', level: 2, name: 'sticking its tongue out', items: ['boot', 'toaster', 'cactus', 'teapot'] }
  ],
  also: {
    'all teeth, no bite': ['beast', 'piano'],
    'tools': ['saw', 'hammer', 'gear'],
    'hot things': ['match', 'toaster', 'teapot'],
    'plants': ['flower', 'cactus'],
    'kitchen': ['toaster', 'teapot', 'match'],
    'clothing': ['boot', 'zip'],
    'has arms': ['match', 'snowman', 'cactus'],
    'has a handle': ['saw', 'hammer', 'teapot'],
    'round': ['gear', 'beast', 'teapot'],
    'open mouth': ['gear']
  }
}, {
  no: 2,
  layout: ['gear', 'cheese', 'pram', 'fan', 'skate', 'saw', 'umbrella', 'button', 'doughnut', 'bike', 'snowman', 'plane', 'deckchair', 'sock', 'trolley', 'stool'],
  groups: [
    { mark: '●', level: 1, name: 'runs on wheels', items: ['skate', 'trolley', 'bike', 'pram'] },
    { mark: '▲', level: 2, name: 'full of holes', items: ['cheese', 'doughnut', 'button', 'sock'] },
    { mark: '■', level: 3, name: 'folds up', items: ['umbrella', 'plane', 'fan', 'deckchair'] },
    { mark: '✚', level: 4, name: 'fast asleep', look: 'asleep', items: ['gear', 'saw', 'snowman', 'stool'] }
  ],
  also: { 'full of holes': ['gear', 'saw'], 'runs on wheels': ['gear'], 'folds up': ['pram'], 'sit on it': ['deckchair', 'stool', 'bike'], 'round': ['doughnut', 'button', 'gear'], 'food': ['cheese', 'doughnut'], 'clothes': ['sock', 'button'] }
}, {
  no: 3,
  layout: ['piano', 'padlock', 'rooster', 'plane', 'kite', 'clock', 'car', 'hammer', 'door', 'bee', 'egg', 'hourglass', 'watch', 'rocket', 'chest', 'balloon'],
  groups: [
    { mark: '●', level: 2, name: 'leaves the ground', items: ['balloon', 'kite', 'bee', 'rocket'] },
    { mark: '▲', level: 4, name: 'wants a key', items: ['padlock', 'chest', 'door', 'car'] },
    { mark: '■', level: 3, name: 'knows what time it is', items: ['hourglass', 'clock', 'watch', 'rooster'] },
    { mark: '✚', level: 1, name: 'has a moustache', look: 'moustache', items: ['piano', 'plane', 'hammer', 'egg'] }
  ],
  also: { 'leaves the ground': ['plane', 'rooster'], 'wants a key': ['piano'], 'animals': ['bee', 'rooster'], 'gets you there': ['car', 'rocket', 'balloon'], 'string': ['kite', 'balloon'] }
}, {
  no: 4,
  layout: ['egg', 'snail', 'balloon', 'sock', 'umbrella', 'glass', 'clam', 'iceskate', 'mitten', 'turtle', 'bulb', 'doughnut', 'vase', 'tripod', 'flipflop', 'peanut'],
  groups: [
    { mark: '●', level: 3, name: 'one drop and it\'s over', items: ['egg', 'bulb', 'vase', 'glass'] },
    { mark: '▲', level: 4, name: 'lost its other half', items: ['sock', 'mitten', 'flipflop', 'iceskate'] },
    { mark: '■', level: 1, name: 'comes in a shell', items: ['snail', 'turtle', 'peanut', 'clam'] },
    { mark: '✚', level: 2, name: 'only has one eye', look: 'cyclops', items: ['tripod', 'balloon', 'doughnut', 'umbrella'] }
  ],
  also: { 'comes in a shell': ['egg'], 'one drop and it\'s over': ['balloon', 'tripod'], 'food': ['egg', 'peanut', 'doughnut', 'clam'], 'animals': ['snail', 'turtle', 'clam'], 'weather gear': ['umbrella', 'mitten', 'flipflop'] }
}, {
  no: 5,
  layout: ['kite', 'mouse', 'candle', 'rooster', 'balloon', 'guitar', 'whale', 'pencil', 'soap', 'comet', 'bulb', 'yoyo', 'cat', 'hourglass', 'teabag', 'toiletroll'],
  groups: [
    { mark: '●', level: 4, name: 'uses itself up', items: ['candle', 'pencil', 'soap', 'toiletroll'] },
    { mark: '▲', level: 3, name: 'has a string', items: ['guitar', 'yoyo', 'teabag', 'kite'] },
    { mark: '■', level: 2, name: 'has a tail', items: ['mouse', 'whale', 'comet', 'cat'] },
    { mark: '✚', level: 1, name: 'upside down', look: 'flipped', items: ['hourglass', 'balloon', 'rooster', 'bulb'] }
  ],
  also: { 'has a string': ['balloon'], 'has a tail': ['kite', 'rooster'], 'uses itself up': ['hourglass', 'teabag', 'bulb'], 'gives light': ['candle', 'bulb', 'comet'], 'in the sky': ['kite', 'comet', 'balloon'], 'bathroom': ['soap', 'toiletroll'], 'animals': ['mouse', 'whale', 'cat', 'rooster'] }
}, {
  no: 6,
  layout: ['bee', 'rooster', 'igloo', 'drum', 'bell', 'deckchair', 'candycane', 'penguin', 'onion', 'zebra', 'whistle', 'icecream', 'snowman', 'trumpet', 'clock', 'lighthouse'],
  groups: [
    { mark: '●', level: 1, name: 'freezing cold', items: ['igloo', 'penguin', 'icecream', 'snowman'] },
    { mark: '▲', level: 2, name: 'makes a racket', items: ['bell', 'drum', 'trumpet', 'whistle'] },
    { mark: '■', level: 3, name: 'stripy', items: ['zebra', 'bee', 'candycane', 'lighthouse'] },
    { mark: '✚', level: 4, name: 'in floods of tears', look: 'crying', items: ['onion', 'rooster', 'clock', 'deckchair'] }
  ],
  also: { 'makes a racket': ['rooster', 'clock', 'bee'], 'stripy': ['deckchair'], 'animals': ['bee', 'zebra', 'penguin', 'rooster'], 'food': ['icecream', 'candycane', 'onion'], 'black and white animals': ['zebra', 'penguin'], 'seaside': ['deckchair', 'lighthouse', 'icecream'] }
}, {
  no: 7,
  layout: ['doughnut', 'crown', 'fork', 'umbrella', 'needle', 'moon', 'pencil', 'tophat', 'partyhat', 'button', 'hedgehog', 'pizza', 'candle', 'scissors', 'headphones', 'record'],
  groups: [
    { mark: '●', level: 2, name: 'perfectly round', items: ['pizza', 'record', 'button', 'moon'] },
    { mark: '▲', level: 3, name: 'will poke you', items: ['scissors', 'hedgehog', 'needle', 'fork'] },
    { mark: '■', level: 1, name: 'goes on your head', items: ['crown', 'tophat', 'headphones', 'partyhat'] },
    { mark: '✚', level: 4, name: 'has no face', look: 'blank', items: ['doughnut', 'umbrella', 'candle', 'pencil'] }
  ],
  also: { 'perfectly round': ['doughnut'], 'will poke you': ['pencil', 'umbrella', 'crown', 'partyhat'], 'goes on your head': ['umbrella'], 'birthday': ['partyhat', 'candle', 'pizza'], 'sewing': ['needle', 'button', 'scissors'], 'music': ['record', 'headphones'], 'food': ['pizza', 'doughnut'] }
}];
if (typeof module !== 'undefined') module.exports = { PUZZLES };
