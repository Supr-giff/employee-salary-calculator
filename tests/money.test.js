import { toCents, toEuros } from "../money.js";
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { assertEqual, runTest }  from "./testUtils.js";

describe("Money conversion", () => {
    it("Converts euros to cents", () => {
        // ARRANGE
        const amount = 19.95;
        const expected = 1995;

        // ACT
        const actual = toCents(amount);

        // ASSERT
        assert.strictEqual(actual, expected);
    });

    it("Converts cents to euros", ()=> {
        // ARRANGE
        const amount = 5985;
        const expected = 59.85;

        // ACT
        const actual = toEuros(amount);

        // ASSERT
        assert.strictEqual(actual, expected);
    });
});
/*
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
*/