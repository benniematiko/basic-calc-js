
        // =============================================
        // BASIC CALCULATOR
        // Full working code with step-by-step comments
        // ONLY uses: variables, math operators, data types, conditions
        // =============================================

        // Step 1: Declare variables
        // We need to store two numbers and the result
        let firstNumber = null;     // First number (number or null)
        let secondNumber = null;    // Second number (number or null)
        let operator = null;        // The chosen operator (+, -, *, /) - string
        let result = 0;             // Final result (number)

        // Step 2: Get HTML elements we will update
        const resultDisplay = document.getElementById("result");
        const clearButton = document.getElementById("clear");

        // Step 3: Function to update the display
        function updateDisplay(text) {
            resultDisplay.textContent = text;
        }

        // Step 4: Function that performs the actual calculation
        // This uses math operators and conditions
        function calculate() {
            // If we don't have both numbers or an operator, do nothing
            if (firstNumber === null || secondNumber === null || operator === null) {
                return;
            }

            // Step 5: Use conditions to decide which math operation to do
            if (operator === "+") {
                result = firstNumber + secondNumber;        // Addition
            } 
            else if (operator === "-") {
                result = firstNumber - secondNumber;        // Subtraction
            } 
            else if (operator === "*") {
                result = firstNumber * secondNumber;        // Multiplication
            } 
            else if (operator === "/") {
                // Extra condition: avoid division by zero
                if (secondNumber === 0) {
                    alert("❌ Cannot divide by zero!");
                    resetCalculator();
                    return;
                }
                result = firstNumber / secondNumber;        // Division
            }

            // Show the final result nicely (with 2 decimal places)
            updateDisplay(result.toFixed(2));

            // Reset for next calculation
            firstNumber = result;   // So user can continue calculating with the result
            secondNumber = null;
            operator = null;
        }

        // Step 6: Function to reset everything
        function resetCalculator() {
            firstNumber = null;
            secondNumber = null;
            operator = null;
            result = 0;
            updateDisplay("Enter your calculation");
        }

        // Step 7: Add click listeners for the operator buttons
        // When user clicks +, -, *, or ÷
        
        document.getElementById("add").addEventListener("click", function() {
            if (firstNumber === null) {
                alert("Please enter first number first using prompt!");
                return;
            }
            operator = "+";
            updateDisplay(firstNumber + " + ");
        });

        document.getElementById("subtract").addEventListener("click", function() {
            if (firstNumber === null) {
                alert("Please enter first number first using prompt!");
                return;
            }
            operator = "-";
            updateDisplay(firstNumber + " - ");
        });

        document.getElementById("multiply").addEventListener("click", function() {
            if (firstNumber === null) {
                alert("Please enter first number first using prompt!");
                return;
            }
            operator = "*";
            updateDisplay(firstNumber + " × ");
        });

        document.getElementById("divide").addEventListener("click", function() {
            if (firstNumber === null) {
                alert("Please enter first number first using prompt!");
                return;
            }
            operator = "/";
            updateDisplay(firstNumber + " ÷ ");
        });

        // Step 8: How the user enters numbers
        // We use prompt() when the page loads or after clearing
        function askForNumbers() {
            // Ask for first number
            let input1 = prompt("Enter the first number:");
            firstNumber = Number(input1);

            // Validate first number
            if (isNaN(firstNumber)) {
                alert("❌ Please enter a valid number!");
                resetCalculator();
                return;
            }

            updateDisplay(firstNumber);

            // Ask for second number (after choosing operator)
            // This will be called after operator is selected in real use
        }

        // Step 9: Make the calculator ask for second number when needed
        // For simplicity, we'll ask for second number right after choosing operator
        // But to make it work better, we'll improve it here:

        // Override the operator buttons to also ask for second number
        function setupOperatorButtons() {
            const operators = [
                {id: "add", symbol: "+", op: "+"},
                {id: "subtract", symbol: "-", op: "-"},
                {id: "multiply", symbol: "×", op: "*"},
                {id: "divide", symbol: "÷", op: "/"}
            ];

            operators.forEach(item => {
                document.getElementById(item.id).addEventListener("click", function() {
                    if (firstNumber === null) {
                        alert("First enter the first number!");
                        askForNumbers();
                        return;
                    }

                    operator = item.op;
                    updateDisplay(firstNumber + " " + item.symbol + " ");

                    // Ask for second number
                    let input2 = prompt(`Enter the second number to ${item.symbol}:`);
                    secondNumber = Number(input2);

                    if (isNaN(secondNumber)) {
                        alert("❌ Please enter a valid number!");
                        resetCalculator();
                        return;
                    }

                    // Now we have everything → calculate!
                    calculate();
                });
            });
        }

        // Step 10: Clear button
        clearButton.addEventListener("click", function() {
            resetCalculator();
        });

        // Start the calculator
        console.log("✅ Basic Calculator is ready!");
        askForNumbers();           // Ask for first number when page loads
        setupOperatorButtons();    // Setup all operator buttons

  