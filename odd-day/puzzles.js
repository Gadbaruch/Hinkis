// One entry per day. `level` runs from 1 (easy) to 4 (hard) and picks the colour.
// `hard` rates the whole puzzle, 1 to 3. `layout` is the opening board: decoys sit
// together, real groups are scattered. `also` lists every other honest reading of the
// drawings, so validate.cjs can prove that the board still splits exactly one way.
const PUZZLES = [{
  no: 1, hard: 2,
  layout: ['saw', 'hammer', 'toaster', 'beast', 'piano', 'comb', 'cactus', 'match', 'teapot', 'flower', 'gear', 'stool', 'snowman', 'tripod', 'boot', 'zip'],
  groups: [
    { mark: '●', level: 1, name: 'all teeth, no bite', items: ['comb', 'saw', 'zip', 'gear'] },
    { mark: '▲', level: 3, name: 'exactly three legs', items: ['stool', 'tripod', 'piano', 'beast'] },
    { mark: '■', level: 4, name: 'a head, but no brain', items: ['match', 'hammer', 'flower', 'snowman'] },
    { mark: '✚', level: 2, name: 'sticking its tongue out', items: ['boot', 'toaster', 'cactus', 'teapot'] }
  ],
  also: { 'all teeth, no bite': ['beast', 'piano'], 'tools': ['saw', 'hammer', 'gear'], 'hot things': ['match', 'toaster', 'teapot'], 'plants': ['flower', 'cactus'], 'kitchen': ['toaster', 'teapot', 'match'], 'clothing': ['boot', 'zip'], 'has arms': ['match', 'snowman', 'cactus'], 'has a handle': ['saw', 'hammer', 'teapot'], 'round': ['gear', 'beast', 'teapot'], 'open mouth': ['gear'] }
}, {
  no: 2, hard: 1,
  layout: ['gear', 'cheese', 'pram', 'fan', 'skate', 'saw', 'umbrella', 'button', 'doughnut', 'bike', 'snowman', 'plane', 'deckchair', 'sock', 'trolley', 'stool'],
  groups: [
    { mark: '●', level: 1, name: 'runs on wheels', items: ['skate', 'trolley', 'bike', 'pram'] },
    { mark: '▲', level: 2, name: 'full of holes', items: ['cheese', 'doughnut', 'button', 'sock'] },
    { mark: '■', level: 3, name: 'folds up', items: ['umbrella', 'plane', 'fan', 'deckchair'] },
    { mark: '✚', level: 4, name: 'fast asleep', look: 'asleep', items: ['gear', 'saw', 'snowman', 'stool'] }
  ],
  also: { 'full of holes': ['gear', 'saw'], 'runs on wheels': ['gear'], 'folds up': ['pram'], 'sit on it': ['deckchair', 'stool', 'bike'], 'round': ['doughnut', 'button', 'gear'], 'food': ['cheese', 'doughnut'], 'clothes': ['sock', 'button'] }
}, {
  no: 3, hard: 2,
  layout: ['torch', 'balloon', 'bubble', 'bomb', 'ruler', 'candle', 'watch', 'bat', 'popcorn', 'lighthouse', 'firework', 'moon', 'thermometer', 'clock', 'hourglass', 'owl'],
  groups: [
    { mark: '●', level: 1, name: 'works the night shift', items: ['owl', 'bat', 'lighthouse', 'torch'] },
    { mark: '▲', level: 2, name: 'goes bang', items: ['bomb', 'firework', 'popcorn', 'balloon'] },
    { mark: '■', level: 3, name: 'measures something', items: ['ruler', 'thermometer', 'watch', 'hourglass'] },
    { mark: '✚', level: 4, name: 'drawn in dotted lines', look: 'dotted', items: ['moon', 'candle', 'clock', 'bubble'] }
  ],
  also: { 'works the night shift': ['moon', 'candle', 'firework'], 'goes bang': ['bubble'], 'measures something': ['clock', 'candle'], 'gives light': ['lighthouse', 'torch', 'firework', 'moon', 'candle'], 'party': ['balloon', 'firework', 'popcorn', 'candle'] }
}, {
  no: 4, hard: 1,
  layout: ['mitten', 'coffee', 'knife', 'cake', 'saw', 'penguin', 'iceskate', 'bottle', 'snowman', 'teapot', 'scissors', 'bucket', 'axe', 'shark', 'snowflake', 'glass'],
  groups: [
    { mark: '●', level: 1, name: 'good at cutting', items: ['scissors', 'saw', 'knife', 'axe'] },
    { mark: '▲', level: 2, name: 'full of something to drink', items: ['coffee', 'bottle', 'glass', 'teapot'] },
    { mark: '■', level: 3, name: 'made for winter', items: ['snowman', 'iceskate', 'snowflake', 'mitten'] },
    { mark: '✚', level: 4, name: 'the wrong way up', look: 'flipped', items: ['penguin', 'shark', 'cake', 'bucket'] }
  ],
  also: { 'made for winter': ['penguin', 'coffee', 'teapot'], 'good at cutting': ['shark'], 'full of something to drink': ['bucket'], 'kitchen': ['knife', 'coffee', 'bottle', 'glass', 'teapot', 'cake', 'bucket', 'scissors'], 'has teeth': ['saw', 'shark'] }
}, {
  no: 5, hard: 3,
  layout: ['present', 'piggybank', 'chest', 'spoon', 'genie', 'ring', 'tophat', 'toiletroll', 'rdoll', 'tyre', 'egg', 'record', 'doughnut', 'crystalball', 'lifebuoy', 'wand'],
  groups: [
    { mark: '●', level: 1, name: 'nothing in the middle', items: ['doughnut', 'toiletroll', 'lifebuoy', 'ring'] },
    { mark: '▲', level: 2, name: 'a little bit magic', items: ['wand', 'genie', 'tophat', 'crystalball'] },
    { mark: '■', level: 4, name: 'hiding something inside', items: ['present', 'rdoll', 'chest', 'egg'] },
    { mark: '✚', level: 3, name: 'crying its eyes out', look: 'crying', items: ['tyre', 'piggybank', 'record', 'spoon'] }
  ],
  also: { 'nothing in the middle': ['tyre', 'record'], 'hiding something inside': ['piggybank', 'genie', 'tophat'], 'a little bit magic': ['ring'], 'round': ['doughnut', 'lifebuoy', 'crystalball', 'tyre', 'record', 'ring', 'egg'], 'valuable': ['ring', 'chest', 'piggybank'], 'floats': ['lifebuoy', 'tyre'] }
}, {
  no: 6, hard: 1,
  layout: ['soap', 'comb', 'toothbrush', 'bee', 'stool', 'spider', 'toilet', 'caterpillar', 'balloon', 'rubberduck', 'cat', 'bathtub', 'swing', 'crab', 'deckchair', 'octopus'],
  groups: [
    { mark: '●', level: 2, name: 'lives in the bathroom', items: ['soap', 'rubberduck', 'toothbrush', 'bathtub'] },
    { mark: '▲', level: 1, name: 'too many legs', items: ['spider', 'octopus', 'crab', 'caterpillar'] },
    { mark: '■', level: 3, name: 'made for bottoms', items: ['stool', 'swing', 'toilet', 'deckchair'] },
    { mark: '✚', level: 4, name: 'wearing sunglasses', look: 'shades', items: ['comb', 'bee', 'cat', 'balloon'] }
  ],
  also: { 'lives in the bathroom': ['toilet', 'comb', 'spider'], 'too many legs': ['bee'], 'animals': ['spider', 'octopus', 'crab', 'caterpillar', 'bee', 'cat'], 'beach': ['deckchair', 'crab', 'octopus'] }
}, {
  no: 7, hard: 3,
  layout: ['target', 'snowman', 'boomerang', 'cone', 'banana', 'icecream', 'record', 'guitar', 'doughnut', 'peanut', 'halfmoon', 'partyhat', 'croissant', 'carrot', 'stump', 'hourglass'],
  groups: [
    { mark: '●', level: 4, name: 'shaped like an eight', items: ['snowman', 'hourglass', 'peanut', 'guitar'] },
    { mark: '▲', level: 1, name: 'bent like a banana', items: ['banana', 'boomerang', 'croissant', 'halfmoon'] },
    { mark: '■', level: 2, name: 'pointy at one end', items: ['icecream', 'partyhat', 'carrot', 'cone'] },
    { mark: '✚', level: 3, name: 'circles inside circles', items: ['target', 'record', 'stump', 'doughnut'] }
  ],
  also: { 'food': ['banana', 'croissant', 'peanut', 'icecream', 'carrot', 'doughnut'], 'music': ['guitar', 'record'], 'cold': ['snowman', 'icecream'], 'stripy': ['cone', 'partyhat'] }
}, {
  no: 8, hard: 1,
  layout: ['comet', 'kangaroo', 'saturn', 'spring', 'bear', 'pencil', 'moon', 'paperclip', 'rabbit', 'rocket', 'frog', 'ufo', 'bell', 'lamp', 'coffee', 'ruler'],
  groups: [
    { mark: '●', level: 1, name: 'jumps', items: ['frog', 'kangaroo', 'rabbit', 'spring'] },
    { mark: '▲', level: 2, name: 'lives on a desk', items: ['pencil', 'ruler', 'lamp', 'paperclip'] },
    { mark: '■', level: 3, name: 'found in outer space', items: ['rocket', 'saturn', 'ufo', 'comet'] },
    { mark: '✚', level: 4, name: 'absolutely furious', look: 'furious', items: ['coffee', 'moon', 'bear', 'bell'] }
  ],
  also: { 'lives on a desk': ['coffee'], 'found in outer space': ['moon'], 'animals': ['frog', 'kangaroo', 'rabbit', 'bear'], 'bent wire': ['paperclip', 'spring'] }
}, {
  no: 9, hard: 3,
  layout: ['bubble', 'peanut', 'piggybank', 'mushroom', 'egg', 'puddle', 'tyre', 'umbrella', 'balloon', 'drum', 'coconut', 'snail', 'pinata', 'rainbow', 'football', 'worm'],
  groups: [
    { mark: '●', level: 2, name: 'turns up after rain', items: ['rainbow', 'puddle', 'snail', 'mushroom'] },
    { mark: '▲', level: 4, name: 'smash it for the good bit', items: ['egg', 'coconut', 'piggybank', 'pinata'] },
    { mark: '■', level: 3, name: 'nothing inside but air', items: ['balloon', 'bubble', 'football', 'tyre'] },
    { mark: '✚', level: 1, name: 'completely cross-eyed', look: 'crosseyed', items: ['umbrella', 'peanut', 'drum', 'worm'] }
  ],
  also: { 'turns up after rain': ['umbrella', 'worm'], 'smash it for the good bit': ['peanut'], 'nothing inside but air': ['drum'], 'round': ['coconut', 'balloon', 'bubble', 'football', 'tyre'], 'animals': ['snail', 'worm'], 'party': ['pinata', 'balloon'] }
}, {
  no: 10, hard: 2,
  layout: ['soap', 'icecream', 'cloud', 'igloo', 'scarf', 'guitar', 'yarn', 'bottle', 'snowman', 'sock', 'candle', 'vase', 'mitten', 'flamingo', 'sheep', 'giraffe'],
  groups: [
    { mark: '●', level: 2, name: 'don\'t leave it in the sun', items: ['snowman', 'icecream', 'candle', 'igloo'] },
    { mark: '▲', level: 3, name: 'made of wool', items: ['yarn', 'sheep', 'scarf', 'mitten'] },
    { mark: '■', level: 1, name: 'has a long neck', items: ['giraffe', 'guitar', 'bottle', 'flamingo'] },
    { mark: '✚', level: 4, name: 'has lost its face', look: 'blank', items: ['vase', 'sock', 'cloud', 'soap'] }
  ],
  also: { 'has a long neck': ['vase'], 'made of wool': ['sock'], 'winter': ['snowman', 'igloo', 'scarf', 'mitten'], 'animals': ['sheep', 'giraffe', 'flamingo'], 'kept in a wardrobe': ['scarf', 'mitten', 'sock'] }
}, {
  no: 11, hard: 3,
  layout: ['snail', 'onion', 'leaf', 'rdoll', 'chameleon', 'snake', 'bat', 'book', 'hedgehog', 'burger', 'banana', 'cake', 'trafficlight', 'tree', 'bear', 'fox'],
  groups: [
    { mark: '●', level: 3, name: 'changes colour', items: ['chameleon', 'trafficlight', 'leaf', 'banana'] },
    { mark: '▲', level: 2, name: 'has a lot of layers', items: ['onion', 'cake', 'burger', 'rdoll'] },
    { mark: '■', level: 4, name: 'sleeps all winter', items: ['bear', 'hedgehog', 'bat', 'snail'] },
    { mark: '✚', level: 1, name: 'having a nap now', look: 'asleep', items: ['tree', 'snake', 'book', 'fox'] }
  ],
  also: { 'sleeps all winter': ['snake', 'tree'], 'changes colour': ['tree'], 'has a lot of layers': ['book'], 'food': ['banana', 'onion', 'cake', 'burger'], 'animals': ['chameleon', 'bear', 'hedgehog', 'bat', 'snail', 'snake', 'fox'], 'has leaves': ['tree', 'leaf', 'book'] }
}, {
  no: 12, hard: 1,
  layout: ['piano', 'padlock', 'rooster', 'plane', 'kite', 'clock', 'car', 'hammer', 'door', 'bee', 'egg', 'hourglass', 'watch', 'rocket', 'chest', 'balloon'],
  groups: [
    { mark: '●', level: 2, name: 'leaves the ground', items: ['balloon', 'kite', 'bee', 'rocket'] },
    { mark: '▲', level: 4, name: 'wants a key', items: ['padlock', 'chest', 'door', 'car'] },
    { mark: '■', level: 3, name: 'knows what time it is', items: ['hourglass', 'clock', 'watch', 'rooster'] },
    { mark: '✚', level: 1, name: 'has a moustache', look: 'moustache', items: ['piano', 'plane', 'hammer', 'egg'] }
  ],
  also: { 'leaves the ground': ['plane', 'rooster'], 'wants a key': ['piano'], 'animals': ['bee', 'rooster'], 'gets you there': ['car', 'rocket', 'balloon'], 'string': ['kite', 'balloon'] }
}, {
  no: 13, hard: 2,
  layout: ['broom', 'bucket', 'soap', 'candle', 'glass', 'snowflake', 'mushroom', 'coconut', 'umbrella', 'sponge', 'apple', 'toothbrush', 'flamingo', 'parachute', 'lollipop', 'leaf'],
  groups: [
    { mark: '●', level: 1, name: 'does the cleaning', items: ['broom', 'sponge', 'toothbrush', 'soap'] },
    { mark: '▲', level: 3, name: 'stands on one leg', items: ['flamingo', 'glass', 'mushroom', 'lollipop'] },
    { mark: '■', level: 2, name: 'falls from above', items: ['leaf', 'snowflake', 'parachute', 'coconut'] },
    { mark: '✚', level: 4, name: 'lying on its side', look: 'sideways', items: ['umbrella', 'apple', 'bucket', 'candle'] }
  ],
  also: { 'does the cleaning': ['bucket'], 'stands on one leg': ['umbrella'], 'falls from above': ['apple'], 'bathroom': ['sponge', 'toothbrush', 'soap'], 'food': ['mushroom', 'lollipop', 'coconut', 'apple'], 'weather': ['snowflake', 'umbrella'] }
}, {
  no: 14, hard: 3,
  layout: ['screw', 'spoon', 'fork', 'puddle', 'clock', 'hanger', 'tap', 'spider', 'key', 'bauble', 'window', 'mirror', 'boomerang', 'swing', 'bulb', 'bat'],
  groups: [
    { mark: '●', level: 3, name: 'you can see yourself in it', items: ['mirror', 'spoon', 'puddle', 'bauble'] },
    { mark: '▲', level: 2, name: 'needs a good twist', items: ['tap', 'screw', 'key', 'bulb'] },
    { mark: '■', level: 4, name: 'just hangs around', items: ['bat', 'hanger', 'swing', 'spider'] },
    { mark: '✚', level: 1, name: 'has three eyes', look: 'threeeyes', items: ['window', 'fork', 'clock', 'boomerang'] }
  ],
  also: { 'you can see yourself in it': ['window'], 'needs a good twist': ['clock'], 'just hangs around': ['bulb', 'bauble', 'mirror'], 'made of metal': ['spoon', 'tap', 'screw', 'key', 'fork'], 'animals': ['bat', 'spider'], 'glass': ['mirror', 'bulb', 'window', 'bauble'] }
}, {
  no: 15, hard: 2,
  layout: ['umbrella', 'kite', 'plane', 'flag', 'piano', 'tape', 'whale', 'web', 'icecream', 'windmill', 'pumpkin', 'sailboat', 'lollipop', 'elephant', 'honey', 'anchor'],
  groups: [
    { mark: '●', level: 3, name: 'useless without wind', items: ['kite', 'windmill', 'sailboat', 'flag'] },
    { mark: '▲', level: 1, name: 'sticky', items: ['honey', 'web', 'tape', 'lollipop'] },
    { mark: '■', level: 2, name: 'far too heavy', items: ['anchor', 'elephant', 'piano', 'whale'] },
    { mark: '✚', level: 4, name: 'wearing a clown nose', look: 'clown', items: ['icecream', 'umbrella', 'pumpkin', 'plane'] }
  ],
  also: { 'useless without wind': ['plane'], 'sticky': ['icecream'], 'far too heavy': ['pumpkin', 'windmill', 'sailboat'], 'at sea': ['sailboat', 'anchor', 'whale'], 'sweet': ['honey', 'lollipop', 'icecream'] }
}, {
  no: 16, hard: 3,
  layout: ['campfire', 'moon', 'sun', 'yoyo', 'rabbit', 'sheep', 'cat', 'grass', 'baby', 'boomerang', 'onion', 'swing', 'tree', 'beard', 'piggybank', 'hand'],
  groups: [
    { mark: '●', level: 4, name: 'you have to feed it', items: ['piggybank', 'campfire', 'cat', 'baby'] },
    { mark: '▲', level: 2, name: 'always comes back', items: ['boomerang', 'yoyo', 'moon', 'swing'] },
    { mark: '■', level: 3, name: 'cut it, it grows back', items: ['sheep', 'grass', 'hand', 'beard'] },
    { mark: '✚', level: 1, name: 'wearing an eyepatch', look: 'eyepatch', items: ['sun', 'tree', 'rabbit', 'onion'] }
  ],
  also: { 'you have to feed it': ['rabbit', 'sheep'], 'always comes back': ['sun', 'cat'], 'cut it, it grows back': ['tree', 'onion'], 'plants': ['grass', 'tree', 'onion'], 'animals': ['cat', 'sheep', 'rabbit'], 'in the sky': ['moon', 'sun'] }
}, {
  no: 17, hard: 2,
  layout: ['egg', 'snail', 'balloon', 'sock', 'umbrella', 'glass', 'clam', 'iceskate', 'mitten', 'turtle', 'bulb', 'doughnut', 'vase', 'tripod', 'flipflop', 'peanut'],
  groups: [
    { mark: '●', level: 3, name: 'one drop and it\'s over', items: ['egg', 'bulb', 'vase', 'glass'] },
    { mark: '▲', level: 4, name: 'lost its other half', items: ['sock', 'mitten', 'flipflop', 'iceskate'] },
    { mark: '■', level: 1, name: 'comes in a shell', items: ['snail', 'turtle', 'peanut', 'clam'] },
    { mark: '✚', level: 2, name: 'only has one eye', look: 'cyclops', items: ['tripod', 'balloon', 'doughnut', 'umbrella'] }
  ],
  also: { 'comes in a shell': ['egg'], 'one drop and it\'s over': ['balloon', 'tripod'], 'food': ['egg', 'peanut', 'doughnut', 'clam'], 'animals': ['snail', 'turtle', 'clam'], 'weather gear': ['umbrella', 'mitten', 'flipflop'] }
}, {
  no: 18, hard: 1,
  layout: ['bee', 'rooster', 'igloo', 'drum', 'bell', 'deckchair', 'candycane', 'penguin', 'onion', 'zebra', 'whistle', 'icecream', 'snowman', 'trumpet', 'clock', 'lighthouse'],
  groups: [
    { mark: '●', level: 1, name: 'freezing cold', items: ['igloo', 'penguin', 'icecream', 'snowman'] },
    { mark: '▲', level: 2, name: 'makes a racket', items: ['bell', 'drum', 'trumpet', 'whistle'] },
    { mark: '■', level: 3, name: 'stripy', items: ['zebra', 'bee', 'candycane', 'lighthouse'] },
    { mark: '✚', level: 4, name: 'in floods of tears', look: 'crying', items: ['onion', 'rooster', 'clock', 'deckchair'] }
  ],
  also: { 'makes a racket': ['rooster', 'clock', 'bee'], 'stripy': ['deckchair'], 'animals': ['bee', 'zebra', 'penguin', 'rooster'], 'food': ['icecream', 'candycane', 'onion'], 'black and white animals': ['zebra', 'penguin'], 'seaside': ['deckchair', 'lighthouse', 'icecream'] }
}, {
  no: 19, hard: 3,
  layout: ['golfball', 'cloud', 'worm', 'wateringcan', 'partyhat', 'spider', 'tent', 'mosquito', 'bathtub', 'mouse', 'fishbowl', 'rabbit', 'pizzaslice', 'shark', 'hanger', 'crocodile'],
  groups: [
    { mark: '●', level: 3, name: 'disappears down holes', items: ['mouse', 'rabbit', 'worm', 'golfball'] },
    { mark: '▲', level: 2, name: 'full of water', items: ['bathtub', 'cloud', 'wateringcan', 'fishbowl'] },
    { mark: '■', level: 1, name: 'has three corners', items: ['tent', 'hanger', 'pizzaslice', 'partyhat'] },
    { mark: '✚', level: 4, name: 'will bite you', items: ['shark', 'crocodile', 'spider', 'mosquito'] }
  ],
  also: { 'will bite you': ['mouse'], 'animals': ['mouse', 'rabbit', 'worm', 'shark', 'crocodile', 'spider', 'mosquito'], 'has teeth': ['shark', 'crocodile', 'rabbit'], 'camping': ['tent', 'mosquito'] }
}, {
  no: 20, hard: 3,
  layout: ['glass', 'snail', 'window', 'book', 'coffee', 'clam', 'rooster', 'airplane', 'ghost', 'comet', 'bubble', 'umbrella', 'clock', 'door', 'sun', 'pencil'],
  groups: [
    { mark: '●', level: 3, name: 'you can see through it', items: ['window', 'glass', 'ghost', 'bubble'] },
    { mark: '▲', level: 2, name: 'leaves a trail', items: ['snail', 'comet', 'airplane', 'pencil'] },
    { mark: '■', level: 1, name: 'opens and shuts', items: ['clam', 'book', 'umbrella', 'door'] },
    { mark: '✚', level: 4, name: 'gets you out of bed', items: ['rooster', 'clock', 'sun', 'coffee'] }
  ],
  also: { 'opens and shuts': ['window'], 'things that fly': ['ghost', 'bubble', 'comet', 'airplane', 'rooster'], 'animals': ['snail', 'clam', 'rooster'], 'in the sky': ['comet', 'airplane', 'sun'], 'drinks': ['glass', 'coffee'] }
}, {
  no: 21, hard: 2,
  layout: ['accordion', 'soap', 'sponge', 'star', 'medal', 'compass', 'tie', 'map', 'lemon', 'snake', 'toothpaste', 'plane', 'necklace', 'lighthouse', 'scarf', 'signpost'],
  groups: [
    { mark: '●', level: 2, name: 'squeeze it', items: ['toothpaste', 'lemon', 'accordion', 'sponge'] },
    { mark: '▲', level: 3, name: 'shows you the way', items: ['compass', 'signpost', 'map', 'lighthouse'] },
    { mark: '■', level: 1, name: 'goes round your neck', items: ['scarf', 'tie', 'medal', 'necklace'] },
    { mark: '✚', level: 4, name: 'wearing lipstick', look: 'lipstick', items: ['snake', 'star', 'soap', 'plane'] }
  ],
  also: { 'squeeze it': ['soap'], 'shows you the way': ['star'], 'goes round your neck': ['snake'], 'bathroom': ['toothpaste', 'sponge', 'soap'], 'travel': ['compass', 'map', 'plane', 'signpost'] }
}, {
  no: 22, hard: 1,
  layout: ['pig', 'balloon', 'candle', 'present', 'carrot', 'tap', 'sheep', 'wateringcan', 'rooster', 'partyhat', 'rubberduck', 'cake', 'clock', 'cloud', 'tractor', 'shower'],
  groups: [
    { mark: '●', level: 1, name: 'birthday party', items: ['cake', 'present', 'partyhat', 'balloon'] },
    { mark: '▲', level: 2, name: 'down on the farm', items: ['sheep', 'pig', 'rooster', 'tractor'] },
    { mark: '■', level: 3, name: 'gets you soaked', items: ['cloud', 'shower', 'wateringcan', 'tap'] },
    { mark: '✚', level: 4, name: 'winking at you', look: 'wink', items: ['candle', 'carrot', 'rubberduck', 'clock'] }
  ],
  also: { 'birthday party': ['candle'], 'down on the farm': ['carrot', 'rubberduck'], 'gets you soaked': ['rubberduck'], 'wakes you': ['rooster', 'clock'], 'garden': ['wateringcan', 'carrot', 'tap'] }
}, {
  no: 23, hard: 3,
  layout: ['panda', 'paperclip', 'needle', 'sock', 'piano', 'skunk', 'domino', 'zip', 'zebra', 'button', 'onion', 'bin', 'ghost', 'cheese', 'penguin', 'nail'],
  groups: [
    { mark: '●', level: 2, name: 'holds things together', items: ['button', 'paperclip', 'nail', 'zip'] },
    { mark: '▲', level: 4, name: 'black and white for real', items: ['zebra', 'penguin', 'panda', 'domino'] },
    { mark: '■', level: 1, name: 'smells awful', items: ['sock', 'cheese', 'skunk', 'bin'] },
    { mark: '✚', level: 3, name: 'white on black', look: 'negative', items: ['piano', 'needle', 'onion', 'ghost'] }
  ],
  also: { 'black and white for real': ['skunk', 'piano'], 'holds things together': ['needle'], 'smells awful': ['onion'], 'clothes': ['button', 'zip', 'sock'], 'sewing': ['button', 'zip', 'needle', 'sock'], 'animals': ['zebra', 'penguin', 'panda', 'skunk'], 'round': ['button', 'onion'] }
}, {
  no: 24, hard: 2,
  layout: ['kite', 'mouse', 'candle', 'rooster', 'balloon', 'guitar', 'whale', 'pencil', 'soap', 'comet', 'bulb', 'yoyo', 'cat', 'hourglass', 'teabag', 'toiletroll'],
  groups: [
    { mark: '●', level: 4, name: 'uses itself up', items: ['candle', 'pencil', 'soap', 'toiletroll'] },
    { mark: '▲', level: 3, name: 'has a string', items: ['guitar', 'yoyo', 'teabag', 'kite'] },
    { mark: '■', level: 2, name: 'has a tail', items: ['mouse', 'whale', 'comet', 'cat'] },
    { mark: '✚', level: 1, name: 'upside down', look: 'flipped', items: ['hourglass', 'balloon', 'rooster', 'bulb'] }
  ],
  also: { 'has a string': ['balloon'], 'has a tail': ['kite', 'rooster'], 'uses itself up': ['hourglass', 'teabag', 'bulb'], 'gives light': ['candle', 'bulb', 'comet'], 'in the sky': ['kite', 'comet', 'balloon'], 'bathroom': ['soap', 'toiletroll'], 'animals': ['mouse', 'whale', 'cat', 'rooster'] }
}, {
  no: 25, hard: 3,
  layout: ['rubberduck', 'ladybird', 'chick', 'heart', 'basketball', 'crocodile', 'fox', 'frog', 'strawberry', 'banana', 'tomato', 'lemon', 'carrot', 'turtle', 'pumpkin', 'cactus'],
  groups: [
    { mark: '●', level: 3, name: 'red, if we had colour', items: ['tomato', 'strawberry', 'ladybird', 'heart'] },
    { mark: '▲', level: 1, name: 'yellow, if we had colour', items: ['banana', 'lemon', 'chick', 'rubberduck'] },
    { mark: '■', level: 4, name: 'orange, if we had colour', items: ['carrot', 'pumpkin', 'fox', 'basketball'] },
    { mark: '✚', level: 2, name: 'green, if we had colour', items: ['frog', 'crocodile', 'cactus', 'turtle'] }
  ],
  also: { 'red, if we had colour': ['fox'], 'green, if we had colour': ['tomato', 'banana', 'lemon'], 'food': ['tomato', 'strawberry', 'banana', 'lemon', 'carrot', 'pumpkin'], 'animals': ['ladybird', 'chick', 'fox', 'frog', 'crocodile', 'turtle'] }
}, {
  no: 26, hard: 1,
  layout: ['toaster', 'saw', 'shark', 'piano', 'octopus', 'elephant', 'egg', 'tape', 'croissant', 'screw', 'crab', 'lighthouse', 'clam', 'whale', 'coffee', 'hammer'],
  groups: [
    { mark: '●', level: 1, name: 'lives in the sea', items: ['shark', 'octopus', 'crab', 'clam'] },
    { mark: '▲', level: 2, name: 'fixes things', items: ['hammer', 'saw', 'tape', 'screw'] },
    { mark: '■', level: 3, name: 'eaten for breakfast', items: ['egg', 'coffee', 'toaster', 'croissant'] },
    { mark: '✚', level: 4, name: 'suspiciously tiny', look: 'tiny', items: ['whale', 'elephant', 'piano', 'lighthouse'] }
  ],
  also: { 'lives in the sea': ['whale'], 'by the sea': ['lighthouse', 'crab'], 'has teeth': ['shark', 'saw'], 'animals': ['shark', 'octopus', 'crab', 'clam', 'whale', 'elephant'], 'eaten for breakfast': ['crab'] }
}, {
  no: 27, hard: 3,
  layout: ['butterfly', 'toiletroll', 'balloon', 'globe', 'candle', 'windmill', 'feather', 'book', 'mosquito', 'pencil', 'trumpet', 'spintop', 'whistle', 'record', 'snowflake', 'stool'],
  groups: [
    { mark: '●', level: 2, name: 'weighs almost nothing', items: ['feather', 'mosquito', 'snowflake', 'butterfly'] },
    { mark: '▲', level: 3, name: 'asks you to blow', items: ['candle', 'trumpet', 'whistle', 'balloon'] },
    { mark: '■', level: 1, name: 'can\'t stop spinning', items: ['record', 'windmill', 'spintop', 'globe'] },
    { mark: '✚', level: 4, name: 'used to be a tree', items: ['pencil', 'stool', 'book', 'toiletroll'] }
  ],
  also: { 'weighs almost nothing': ['balloon'], 'used to be a tree': ['spintop'], 'asks you to blow': ['windmill'], 'round': ['record', 'globe', 'balloon'], 'noise': ['trumpet', 'whistle', 'record'], 'flies': ['butterfly', 'feather', 'balloon', 'mosquito'] }
}, {
  no: 28, hard: 2,
  layout: ['soap', 'toaster', 'door', 'tv', 'tent', 'ring', 'bed', 'mitten', 'iron', 'bulb', 'lamp', 'moon', 'boxglove', 'pram', 'watch', 'deckchair'],
  groups: [
    { mark: '●', level: 1, name: 'goes on your hand', items: ['mitten', 'ring', 'watch', 'boxglove'] },
    { mark: '▲', level: 2, name: 'needs plugging in', items: ['lamp', 'tv', 'iron', 'toaster'] },
    { mark: '■', level: 3, name: 'good for a nap', items: ['bed', 'tent', 'pram', 'deckchair'] },
    { mark: '✚', level: 4, name: 'has a bite out of it', look: 'bitten', items: ['door', 'moon', 'soap', 'bulb'] }
  ],
  also: { 'needs plugging in': ['bulb'], 'has wheels': ['pram'], 'gives light': ['lamp', 'bulb', 'moon'], 'at home': ['lamp', 'tv', 'iron', 'toaster', 'bed', 'door', 'bulb'] }
}, {
  no: 29, hard: 3,
  layout: ['nail', 'dice', 'golfball', 'dart', 'seesaw', 'football', 'yoyo', 'bell', 'plane', 'pinata', 'boomerang', 'drum', 'sheep', 'lift', 'kangaroo', 'thermometer'],
  groups: [
    { mark: '●', level: 2, name: 'made to be thrown', items: ['plane', 'dice', 'dart', 'boomerang'] },
    { mark: '▲', level: 4, name: 'born to be hit', items: ['drum', 'nail', 'pinata', 'golfball'] },
    { mark: '■', level: 3, name: 'up and down all day', items: ['yoyo', 'seesaw', 'thermometer', 'lift'] },
    { mark: '✚', level: 1, name: 'terribly dizzy', look: 'dizzy', items: ['football', 'bell', 'kangaroo', 'sheep'] }
  ],
  also: { 'made to be thrown': ['football', 'golfball'], 'born to be hit': ['football', 'bell'], 'up and down all day': ['kangaroo'], 'playground': ['seesaw', 'yoyo', 'football'], 'round': ['golfball', 'football', 'yoyo'], 'makes a racket': ['drum', 'bell'], 'comes back': ['boomerang', 'yoyo'] }
}, {
  no: 30, hard: 1,
  layout: ['skull', 'lemon', 'trolley', 'apple', 'car', 'pumpkin', 'spider', 'octopus', 'bat', 'strawberry', 'bike', 'banana', 'tractor', 'rocket', 'ghost', 'igloo'],
  groups: [
    { mark: '●', level: 1, name: 'spooky', items: ['ghost', 'spider', 'skull', 'bat'] },
    { mark: '▲', level: 2, name: 'fruit', items: ['banana', 'strawberry', 'lemon', 'apple'] },
    { mark: '■', level: 3, name: 'takes you places', items: ['car', 'tractor', 'trolley', 'bike'] },
    { mark: '✚', level: 4, name: 'madly in love', look: 'lovestruck', items: ['pumpkin', 'rocket', 'octopus', 'igloo'] }
  ],
  also: { 'spooky': ['pumpkin'], 'fruit': ['pumpkin'], 'takes you places': ['rocket'], 'too many legs': ['spider', 'octopus'], 'animals': ['spider', 'bat', 'octopus'] }
}, {
  no: 31, hard: 2,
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
