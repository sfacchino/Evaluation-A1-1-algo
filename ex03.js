function max3(a, b, c) {
	if (a > b && c) {
		return a;
	}
	if (b > a && c) {
		return b;
	}
	if (c > a && b) {
		return c;
	}
}
console.log(max3(1, 3, 4));
console.log(max3(-1, -2, -3));
