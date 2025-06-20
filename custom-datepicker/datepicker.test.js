document.addEventListener('DOMContentLoaded', () => {
    const testResultsEl = document.getElementById('testResults');
    const todayBtn = document.getElementById('today');
    const last7DaysBtn = document.getElementById('last7days');
    const lastMonthBtn = document.getElementById('lastMonth');
    const lastYearBtn = document.getElementById('lastYear');
    const compareBtn = document.getElementById('compare');
    const selectedRangeEl = document.getElementById('selectedRange');

    let testsPassed = 0;
    let testsFailed = 0;

    function assert(condition, message) {
        const p = document.createElement('p');
        if (condition) {
            p.textContent = `PASS: ${message}`;
            p.className = 'test-pass';
            testsPassed++;
        } else {
            p.textContent = `FAIL: ${message}`;
            p.className = 'test-fail';
            testsFailed++;
        }
        testResultsEl.appendChild(p);
    }

    function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    // Test 1: Today button
    todayBtn.click();
    const expectedToday = formatDate(new Date());
    assert(selectedRangeEl.textContent === expectedToday, `Today button should display ${expectedToday}. Actual: ${selectedRangeEl.textContent}`);
    assert(todayBtn.classList.contains('active'), 'Today button should be active after click.');

    // Test 2: Last 7 Days button
    last7DaysBtn.click();
    const todayFor7Days = new Date();
    const endDateFor7Days = new Date();
    const startDateFor7Days = new Date();
    startDateFor7Days.setDate(todayFor7Days.getDate() - 6);
    const expected7Days = `${formatDate(startDateFor7Days)} to ${formatDate(endDateFor7Days)}`;
    assert(selectedRangeEl.textContent === expected7Days, `Last 7 Days button should display ${expected7Days}. Actual: ${selectedRangeEl.textContent}`);
    assert(last7DaysBtn.classList.contains('active'), 'Last 7 Days button should be active after click.');
    assert(!todayBtn.classList.contains('active'), 'Today button should NOT be active after clicking Last 7 Days.');


    // Test 3: Last Month button
    lastMonthBtn.click();
    const todayForLastMonth = new Date();
    let targetMonth = todayForLastMonth.getMonth() - 1;
    let targetYear = todayForLastMonth.getFullYear();
    if (targetMonth < 0) {
        targetMonth = 11; // December
        targetYear -= 1;
    }
    const startDateForLastMonth = new Date(targetYear, targetMonth, 1);
    const endDateForLastMonth = new Date(targetYear, targetMonth + 1, 0);
    const expectedLastMonth = `${formatDate(startDateForLastMonth)} to ${formatDate(endDateForLastMonth)}`;
    assert(selectedRangeEl.textContent === expectedLastMonth, `Last Month button should display ${expectedLastMonth}. Actual: ${selectedRangeEl.textContent}`);
    assert(lastMonthBtn.classList.contains('active'), 'Last Month button should be active after click.');

    // Test 4: Last Year button
    lastYearBtn.click();
    const todayForLastYear = new Date();
    const yearForLastYear = todayForLastYear.getFullYear() - 1;
    const startDateForLastYear = new Date(yearForLastYear, 0, 1);
    const endDateForLastYear = new Date(yearForLastYear, 11, 31);
    const expectedLastYear = `${formatDate(startDateForLastYear)} to ${formatDate(endDateForLastYear)}`;
    assert(selectedRangeEl.textContent === expectedLastYear, `Last Year button should display ${expectedLastYear}. Actual: ${selectedRangeEl.textContent}`);
    assert(lastYearBtn.classList.contains('active'), 'Last Year button should be active after click.');

    // Test 5: Compare button
    compareBtn.click();
    const year2024_start = formatDate(new Date(2024, 0, 1));
    const year2024_end = formatDate(new Date(2024, 11, 31));
    const year2025_start = formatDate(new Date(2025, 0, 1));
    const year2025_end = formatDate(new Date(2025, 11, 31));
    const expectedCompare = `Comparing ${year2024_start} - ${year2024_end} with ${year2025_start} - ${year2025_end}`;
    assert(selectedRangeEl.textContent === expectedCompare, `Compare button should display correct comparison string. Actual: ${selectedRangeEl.textContent}`);
    assert(compareBtn.classList.contains('active'), 'Compare button should be active after click.');

    // Summary
    const summary = document.createElement('h3');
    summary.textContent = `Test Summary: ${testsPassed} passed, ${testsFailed} failed.`;
    testResultsEl.appendChild(summary);

    if (testsFailed > 0) {
        console.error('Some tests failed. Check the details above.');
    } else {
        console.log('All tests passed!');
    }
});
