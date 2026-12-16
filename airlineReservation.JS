const prompt = require('prompt-sync')();
let seats = [false, false, false,false, false, false, false, false, false, false];
for (;;) {
	let choice = prompt("Please type 1 for First Class and please type 2 for Economy: ");
	if (choice === "1") {
		let found = -1;
		for (let number = 0; number < 5; number++) {
			if (seat[number] === false) {
				found = number;
				break;
			}
		}
		if (found !== -1) {
			seats[found] = true;
			console.log("Boarding Pass: Seat" + (found + 1) + "First Class");
		} else {
			let answer = prompt("First Class is full. Can we place you on Economy Class?Type Yes or No: ");
			if (answer == "yes") {
				let found2 = -1;
				for (let number = 5; number < 10; number++) {
					if (seats[number] === false) {
						found2 = number;
						break;
					}
				}
				 if (found2 !== -1) {
				 	seats[found2] = true;
				 	console.log("Boarding Pass: Seat " + (found2 + 1) + " - Economy");
				 } else {
				 	console.log("Next flight leaves in 3 hours.");
				 }
			} else {
				 console.log("Next flight leaves in 3 hours.");
			}
		}
	}
	if (choice === "2") {
		let found = -1;
        for (let number = 5; number < 10; number++) {
        	 if (seats[number] === false) {
        	 	found = number;
                break;
        	 }
        }
	}
	 if (found !== -1) {
		seats[found] = true;
        	console.log("Boarding Pass: Seat " + (found + 1) + " - Economy");
	 } else {
	 	let answer = prompt("Economy is full. Is it okay to place you in First Class? Type Yes or No: ");
	 	if (answer === "yes") {
	 		 let found2 = -1;
                	for (let number = 0; number < 5; number++) {
                		if (seats[number] === false) {
                			found2 = i;
                        		break;
                		}
                	}
                	if (found2 !== -1) {
                		seats[found2] = true;
                        	console.log("Boarding Pass: Seat " + (found2 + 1) + " - First Class");
                	} else {
                		console.log("Next flight leaves in 3 hours.");
                	}
	 	} else {
	 		console.log("Next flight leaves in 3 hours.");
	 	}
	 }
}
