function dateToSeconds(days, hours, minutes, seconds) {
	let dateToSeconds = days * 24 + hours * 60 + minutes * 60 + seconds;
	return dateToSeconds;
}

console.log(dateToSeconds(0, 1, 3, 2));
console.log(dateToSeconds(1, 68, 2, 87));
