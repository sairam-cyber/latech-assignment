const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files (like images) from the root directory
app.use(express.static(__dirname));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// --- Problem 1: Trigonometry ---
// Updated to match the values and calculations in temp1.html
app.get('/problem1', (req, res) => {
    
    const ab = 7;
    const bc = 24;
    const ac = Math.sqrt(ab*ab + bc*bc); // Hypotenuse

    // Calculations for Sec C and Cot A
    const secC_numerator = ac;
    const secC_denominator = bc;
    
    const cotA_numerator = ab;
    const cotA_denominator = bc;

    // Calculation for (Sec C + Cot A)
    const sum_numerator = secC_numerator + cotA_numerator;
    const sum_denominator = secC_denominator; // Denominators are the same
    
    // Simplify the fraction 32/24 to 4/3
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const commonDivisor = gcd(sum_numerator, sum_denominator);
    const final_numerator = sum_numerator / commonDivisor;
    const final_denominator = sum_denominator / commonDivisor;


    const problem1_data = {
        sideAB: ab,
        sideBC: bc,
        sideAC: ac,
        secC_num: secC_numerator,
        secC_den: secC_denominator,
        cotA_num: cotA_numerator,
        cotA_den: cotA_denominator,
        finalNum: final_numerator,
        finalDen: final_denominator
    };

    res.render('template1', problem1_data);
});


// --- Problem 2: Compound Interest ---
// Updated to match the complex problem in interestcompounded.html
app.get('/problem2', (req, res) => {
    
    // Part 1: Find the rate of interest
    const p1_principal = 12000;
    const p1_amount = 20736;
    const p1_time = 3;

    const ratio = p1_amount / p1_principal; // 1.728
    const base = Math.cbrt(ratio); // Cube root of 1.728 is 1.2
    const rate = (base - 1) * 100; // (1.2 - 1) * 100 = 20

    // Part 2: Find the amount for 2 years with the calculated rate
    const p2_time = 2;
    const p2_amount = p1_principal * Math.pow((1 + rate / 100), p2_time);

    const problem2_data = {
        principal: p1_principal,
        initialAmount: p1_amount,
        time1: p1_time,
        rate: Math.round(rate), // Use Math.round() to fix the precision
        simplified_fraction_top: 6, // from (1 + 20/100) -> 120/100 -> 6/5
        simplified_fraction_bottom: 5,
        time2: p2_time,
        finalAmount: p2_amount.toFixed(0) // toFixed(0) to remove decimals
    };
    
    res.render('template2', problem2_data);
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('✅ Access Problem 1 at: http://localhost:3000/problem1');
    console.log('✅ Access Problem 2 at: http://localhost:3000/problem2');
});