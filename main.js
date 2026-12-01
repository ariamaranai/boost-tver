Math.abs = n => n < 0 ? -n : n;
Math.floor = n => n ^ 0;
Math.round = n => n ? n + (n < 0 ? -.5 : .5) ^ 0 : n;
Object.prototype.hasOwnProperty = function (a) { return a in this };
Object.prototype.hasOwnProperty.call = (a, b) => b in a;
document.lastChild.className = "dark";