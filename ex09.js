function execute(username, steps, operation) {
	{
		return username + steps + operation;
	}

	function forward(username, steps) {
		if ((operation = forward)) {
			return "avance de" + steps;
		}
	}

	function backward(username, steps) {
		if ((operation = backward)) {
			return "recule de" + steps;
		}
	}
}

console.log(execute("BenBest", 1, forward));
console.log(execute("KingStar", 10, backward));
