/* Indiana Permit Quest: real traffic sign pictures.
 * Each sign is a real MUTCD sign picture (public-domain artwork from
 * Wikimedia Commons), shown exactly as it appears on the road, words
 * and numbers included. Files live in signs/ and are named by sign key.
 * Referenced by questions via q.sign = key. */
var SIGNS = {
"stop": '<img src="signs/stop.svg" alt="Stop sign" role="img" aria-label="Stop sign">',
"yield": '<img src="signs/yield.svg" alt="Yield sign" role="img" aria-label="Yield sign">',
"do-not-enter": '<img src="signs/do-not-enter.svg" alt="Do not enter sign" role="img" aria-label="Do not enter sign">',
"no-u-turn": '<img src="signs/no-u-turn.svg" alt="No U-turn sign" role="img" aria-label="No U-turn sign">',
"no-left-turn": '<img src="signs/no-left-turn.svg" alt="No left turn sign" role="img" aria-label="No left turn sign">',
"no-right-turn": '<img src="signs/no-right-turn.svg" alt="No right turn sign" role="img" aria-label="No right turn sign">',
"one-way": '<img src="signs/one-way.svg" alt="One way sign, arrow pointing right" role="img" aria-label="One way sign, arrow pointing right">',
"speed-limit-55": '<img src="signs/speed-limit-55.svg" alt="Speed limit 55 sign" role="img" aria-label="Speed limit 55 sign">',
"railroad-ahead": '<img src="signs/railroad-ahead.svg" alt="Railroad crossing ahead sign" role="img" aria-label="Railroad crossing ahead sign">',
"merge": '<img src="signs/merge.svg" alt="Merge sign" role="img" aria-label="Merge sign">',
"lane-ends": '<img src="signs/lane-ends.svg" alt="Lane ends sign" role="img" aria-label="Lane ends sign">',
"curve-right": '<img src="signs/curve-right.svg" alt="Curve to the right sign" role="img" aria-label="Curve to the right sign">',
"winding-road": '<img src="signs/winding-road.svg" alt="Winding road sign" role="img" aria-label="Winding road sign">',
"slippery-when-wet": '<img src="signs/slippery-when-wet.svg" alt="Slippery when wet sign" role="img" aria-label="Slippery when wet sign">',
"bicycle": '<img src="signs/bicycle.svg" alt="Bicycle crossing sign" role="img" aria-label="Bicycle crossing sign">',
"pedestrian": '<img src="signs/pedestrian.svg" alt="Pedestrian crossing sign" role="img" aria-label="Pedestrian crossing sign">',
"stop-ahead": '<img src="signs/stop-ahead.svg" alt="Stop ahead sign" role="img" aria-label="Stop ahead sign">',
"signal-ahead": '<img src="signs/signal-ahead.svg" alt="Traffic signal ahead sign" role="img" aria-label="Traffic signal ahead sign">',
"narrow-bridge": '<img src="signs/narrow-bridge.svg" alt="Narrow bridge sign" role="img" aria-label="Narrow bridge sign">',
"divided-highway-begins": '<img src="signs/divided-highway-begins.svg" alt="Divided highway begins sign" role="img" aria-label="Divided highway begins sign">',
"no-passing-pennant": '<img src="signs/no-passing-pennant.svg" alt="No passing zone sign" role="img" aria-label="No passing zone sign">',
"school": '<img src="signs/school.svg" alt="School crossing sign" role="img" aria-label="School crossing sign">',
"crossbuck": '<img src="signs/crossbuck.svg" alt="Railroad crossbuck" role="img" aria-label="Railroad crossbuck">',
"slow-moving-vehicle": '<img src="signs/slow-moving-vehicle.svg" alt="Slow moving vehicle emblem" role="img" aria-label="Slow moving vehicle emblem">',
"interstate-shield": '<img src="signs/interstate-shield.svg" alt="Interstate highway shield" role="img" aria-label="Interstate highway shield">'
};
