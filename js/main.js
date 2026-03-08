
function createID() {
    return Math.floor(100000 + Math.random() * 900000);
}

var createHistory = function(actionType, amountValue) {
    return {
        action: actionType,
        amount: amountValue,
        time: new Date().toLocaleString()
    };
};

alert("welcome in Bank System");


var userName = prompt("Enter your Full Name:");

if (!userName) {
    alert("Process Stopped");
    window.location.href = "https://www.google.com";
}

var userNationalID = prompt("Enter your National ID:");
var userAge = parseInt(prompt("Enter your Age:"));

if (userAge < 18) {
    alert("Age must be 18 or more");
    window.location.href = "https://www.google.com";
}

var accountKind = prompt("Account Type (savings / current / business):");
var firstDeposit = parseFloat(prompt("Initial Deposit:"));


var userAccount = {
    accountNumber: createID(),
    fullName: userName,
    nationalID: userNationalID,
    age: userAge,
    type: accountKind,
    balance: firstDeposit,
    history: [],
    status: "active"
};

alert("Account Created Successfully! Number: " + userAccount.accountNumber);



function startSystem() {

    var choice = "";

    while (choice != "7") {

        choice = prompt(
            "Main Menu\n" +
            "1. Deposit\n" +
            "2. Withdraw\n" +
            "3. Balance\n" +
            "4. History\n" +
            "5. Interest\n" +
            "6. Close Account\n" +
            "7. Exit"
        );


        if (userAccount.status == "closed" && (choice == "1" || choice == "2")) {
            alert("This account is CLOSED");
            continue;
        }


        if (choice == "1") {

            var depositAmount = parseFloat(prompt("Enter amount:"));

            if (depositAmount > 0) {
                userAccount.balance = userAccount.balance + depositAmount;
                userAccount.history.push(createHistory("Deposit", depositAmount));
                alert("Deposit Successful");
            } else {
                alert("Invalid amount");
            }
        }


        else if (choice == "2") {

            var withdrawAmount = parseFloat(prompt("Enter amount:"));

            if (withdrawAmount > userAccount.balance) {
                alert("Insufficient balance");
            }
            else if (withdrawAmount > 0) {
                userAccount.balance = userAccount.balance - withdrawAmount;
                userAccount.history.push(createHistory("Withdraw", withdrawAmount));
                alert("Withdrawal Successful");
            }
            else {
                alert("Invalid amount");
            }
        }


        else if (choice == "3") {
            alert("Current Balance: $" + userAccount.balance);
        }


        else if (choice == "4") {

            var report = "";

            for (var i = 0; i < userAccount.history.length; i++) {
                var transaction = userAccount.history[i];
                report += transaction.time + " - " + transaction.action + ": $" + transaction.amount + "\n";
            }

            if (report == "") {
                alert("No transactions yet");
            } else {
                alert(report);
            }
        }


        else if (choice == "5") {

            var rate = 0.05;

            if (userAccount.type == "savings") {
                rate = 0.10;
            }
            else if (userAccount.type == "business") {
                rate = 0.15;
            }

            var interestAmount = userAccount.balance * rate;

            alert("Expected Yearly Interest: $" + interestAmount);
        }


        else if (choice == "6") {

            var confirmClose = confirm("Are you sure?");

            if (confirmClose) {
                userAccount.status = "closed";
                alert("Account Status: CLOSED");
            }
        }

        else if (choice == "7") {

            alert("System Closing...");

            setTimeout(function() {
                console.log("----- FINAL ACCOUNT DATA -----");
                console.table(userAccount);
            }, 1000);
        }

        else {
            alert("Invalid choice");
        }
    }
}

startSystem();