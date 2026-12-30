import { toCents, toEuros } from "../money.js";
import { assertEqual, runTest }  from "./testUtils.js";

function testToCents() {
    // ARRANGE
    const amount = 19.95;
    const expected = 1995;

    // ACT
    const actual = toCents(amount);

    // ASSERT
    assertEqual("Convert euros to cents", actual, expected);
}

function testToEuros() {
    // ARRANGE
    const amount = 5985;
    const expected = 59.85;

    // ACT
    const actual = toEuros(amount);

    // ASSERT
    assertEqual("Convert cents to euros", actual, expected);
}

runTest("Testing euro to cents conversion", testToCents);
runTest("Testing cents to euro conversion", testToEuros);