Lawtech Backend Developer Assignment
This project is a Node.js and Express application created to fulfill a backend developer assignment. It dynamically solves two mathematical problems—one involving trigonometry and the other compound interest—and renders the solutions using EJS templates.

✨ Features
Dynamic Problem Solving: The server contains the logic to solve both problems, making it easy to change the input values.

EJS Templating: Uses EJS templates to inject the calculated solutions into pre-styled HTML for a clean presentation.

Static File Serving: The Express server is configured to serve static assets like images needed by the HTML templates.

Two Unique Problems:

Problem 1: A trigonometry problem calculating Sec(C) + Cot(A) for a given right-angled triangle.

Problem 2: A compound interest problem that first calculates the interest rate from initial values and then uses that rate to find a new amount over a different time period.

📂 Project Structure
Here is the basic structure of the project files:

/
├── server.js               # The main Express server file
├── package.json            # Project dependencies and scripts
├── arrow.png               # Image asset for Problem 1
├── interesticon.png        # Image asset for Problem 2
└── views/
    ├── template1.ejs       # EJS template for the trigonometry problem
    └── template2.ejs       # EJS template for the compound interest problem
🛠️ Installation & Setup
Follow these steps to get the project up and running on your local machine.

Prerequisites
Make sure you have Node.js and npm (Node Package Manager) installed.

Steps
Clone the repository to your local machine:

Bash

git clone <your-repository-url>
Navigate into the project directory:

Bash

cd <your-repository-name>
Install the required dependencies from package.json:

Bash

npm install
🚀 Running the Application
Once the installation is complete, you can start the server with the following command:

Bash

node server.js
You will see a confirmation message in your terminal indicating that the server is running:

Server is running on http://localhost:3000
✅ Access Problem 1 at: http://localhost:3000/problem1
✅ Access Problem 2 at: http://localhost:3000/problem2
