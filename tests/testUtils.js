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

export function assertThrows(description, callback, expectedError) {
    try {
        callback();
        console.log(`FAIL: ${description}. Expected ${expectedError.name}`);
    } catch( error ) {
        if ( error instanceof expectedError ) {
            console.log(`PASS: ${description}`);
        } else {
            throw error;
        }
    }
}

export function assertDoesNotThrow(description, callback) {
    try {
        callback();
        console.log(`PASS: ${description}`);
    } catch (error) {
        console.log(`FAIL: ${description}`);
        console.log(`${error.message}: ${error.message}`);
    }
}