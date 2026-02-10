const chalk = require("chalk");
const validator = require("validator");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Name: ", (name) => {
    rl.question("Enter Email: ", (email) => {
        rl.question("Enter Website: ", (website) => {

            console.log(chalk.blue("\nStudent Information Validation"));
            console.log("Name:", chalk.yellow(name));

            console.log(
                "Email:",
                validator.isEmail(email)
                    ? chalk.green(email + " ✔ Valid")
                    : chalk.red(email + " ✘ Invalid")
            );

            console.log(
                "Website:",
                validator.isURL(website)
                    ? chalk.green(website + " ✔ Valid")
                    : chalk.red(website + " ✘ Invalid")
            );

            rl.close();
        });
    });
});
