
/* ---------- Leaderboard: join form validation ---------- */
let joinForm = document.querySelector("#join-form");

joinForm.addEventListener("submit", function (event) {
	event.preventDefault();

	let name = document.querySelector("#nickname").value.trim();
	let email = document.querySelector("#email").value.trim();
	let agree = document.querySelector("#agree").checked;
	let isValid = true;

	// Clear old messages
	document.querySelector("#nickname-error").textContent = "";
	document.querySelector("#email-error").textContent = "";
	document.querySelector("#agree-error").textContent = "";
	document.querySelector("#form-success").textContent = "";

	
	if (name.length < 3 || name.length > 15) {
		document.querySelector("#nickname-error").textContent = "Nickname must be 3 to 15 characters.";
		isValid = false;
	}

	
	if (!email.includes("@") || !email.includes(".")) {
		document.querySelector("#email-error").textContent = "Please enter a valid email.";
		isValid = false;
	}

	
	if (!agree) {
		document.querySelector("#agree-error").textContent = "Please tick this box to join.";
		isValid = false;
	}

	
	if (isValid) {
		let row = document.querySelector("#score-rows").insertRow();
		row.insertCell().textContent = "New";
		row.insertCell().textContent = name;
		row.insertCell().textContent = 0;
		joinForm.reset();
		document.querySelector("#form-success").textContent = "Welcome, " + name + "!";
	}
});
