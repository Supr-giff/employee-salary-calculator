export function assertEqual(testNameDescription, actual, expected ) {
    if ( actual === expected ) {
        console.log(`PASS: ${testNameDescription}`);
    } else {
        console.log(`FAIL: ${testNameDescription}`);
        console.log(`Expected: ${expected}`);
        console.log(`Actual: ${actual}`);
    }
}

export function runTest(description, testFunction) {
    console.log(`${description}`);

    try {
        testFunction();
    } catch (error) {
        console.log(error.name);
        console.log(error.message);
    }

}