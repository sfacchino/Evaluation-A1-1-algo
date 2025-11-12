function isBetween(n, min, max) {
	if (n >= min && n <= max) {
		return true;
	} else {
		return false;
	}
}

console.log(isBetween(1, 3, 4));
console.log(isBetween(0, 0, 10));
console.log(isBetween(-2, -4, -2));
