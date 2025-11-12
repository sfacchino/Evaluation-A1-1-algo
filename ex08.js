function isUsernameValid(username) {
	if (((username = ""), "root", " ")) {
		return false;
	}
	if (username < 4) {
		return false;
	} else {
		return true;
	}
}

console.log(isUsernameValid(""));
console.log(isUsernameValid("Matsara"));
console.log(isUsernameValid("root"));
console.log(isUsernameValid("Dan"));
console.log(isUsernameValid("John"));
console.log(isUsernameValid(" Wiliam"));
