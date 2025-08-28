
function MoreRandom(val1, val2) {
var newnum = (val1 * Math.floor(Math.random() * 300)) + (val2 + Math.floor(Math.random() * 300));
if (val1 > val2) {
    do {
        newnum -= val1;
    }
    while (newnum > val1);
    do {
        newnum += val2;
    }
    while (newnum < val2);
    if (newnum > val1) {
        newnum = newnum - val1 + val2;
    }
}
else if (val1 < val2) {
    do {
        newnum -= val2;
    }
    while (newnum > val2);
    do {
        newnum += val1;
    }
    while (newnum < val1);
    if (newnum > val2) {
        newnum = newnum - val2 + val1;
    }
}
return newnum;
};