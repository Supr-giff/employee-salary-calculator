const testResults = {
    total: 0,
    passed: 0,
    failed: 0
};

export function assertEqual(description, actual, expected ) {
    testResults.total++;

    if ( actual === expected ) {
        testResults.passed++;
        console.log(`✅ PASS: ${description}`);
    } else {
        testResults.failed++;
        console.log(`⛔ FAIL: ${description}`);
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
    testResults.total++;
    try {
        callback();
        testResults.failed++;
        console.log(`⛔ FAIL: ${description}. Expected ${expectedError.name}`);
    } catch( error ) {
        if ( error instanceof expectedError ) {
            testResults.passed++;
            console.log(`✅ PASS: ${description}`);
        } else {
            throw error;
        }
    }
}

export function assertDoesNotThrow(description, callback) {
    testResults.total++;
    try {
        callback();
        testResults.passed++;
        console.log(`✅ PASS: ${description}`);
    } catch (error) {
        testResults.failed++;
        console.log(`⛔ FAIL: ${description}`);
        console.log(`${error.message}: ${error.message}`);
    }
}

export function displayTestSummary() {

    console.log(`
    =======================================
                TEST SUMMARY
    =======================================
    Total assertion: ${testResults.total}
    ✅ Passed: ${testResults.passed}
    ⛔ Failed: ${testResults.failed}
    `);
    if ( testResults.failed > 0 ) {
        process.exitCode = 1;
    }
}