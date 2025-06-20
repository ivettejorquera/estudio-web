document.addEventListener('DOMContentLoaded', () => {
    const todayBtn = document.getElementById('today');
    const last7DaysBtn = document.getElementById('last7days');
    const lastMonthBtn = document.getElementById('lastMonth');
    const lastYearBtn = document.getElementById('lastYear');
    const compareBtn = document.getElementById('compare');
    const selectedRangeEl = document.getElementById('selectedRange');
    const calendarArea = document.querySelector('.datepicker-calendar-area');

    const optionsButtons = document.querySelectorAll('.datepicker-options button');

    function clearActiveStates() {
        optionsButtons.forEach(btn => btn.classList.remove('active'));
    }

    function formatDate(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    todayBtn.addEventListener('click', () => {
        clearActiveStates();
        todayBtn.classList.add('active');
        const today = new Date();
        const formattedDate = formatDate(today);
        selectedRangeEl.textContent = formattedDate;
        calendarArea.textContent = `Displaying: Today (${formattedDate})`;
    });

    last7DaysBtn.addEventListener('click', () => {
        clearActiveStates();
        last7DaysBtn.classList.add('active');
        const today = new Date();
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(today.getDate() - 6);

        const formattedStartDate = formatDate(startDate);
        const formattedEndDate = formatDate(endDate);
        selectedRangeEl.textContent = `${formattedStartDate} to ${formattedEndDate}`;
        calendarArea.textContent = `Displaying: Last 7 Days (${formattedStartDate} - ${formattedEndDate})`;
    });

    lastMonthBtn.addEventListener('click', () => {
        clearActiveStates();
        lastMonthBtn.classList.add('active');
        const today = new Date();
        // Correctly calculate last month
        let targetMonth = today.getMonth() - 1;
        let targetYear = today.getFullYear();
        if (targetMonth < 0) {
            targetMonth = 11; // December
            targetYear -= 1;
        }
        const startDate = new Date(targetYear, targetMonth, 1);
        const endDate = new Date(targetYear, targetMonth + 1, 0); // 0th day of next month gives last day of current month

        const formattedStartDate = formatDate(startDate);
        const formattedEndDate = formatDate(endDate);
        selectedRangeEl.textContent = `${formattedStartDate} to ${formattedEndDate}`;
        calendarArea.textContent = `Displaying: Last Month (${formattedStartDate} - ${formattedEndDate})`;
    });

    lastYearBtn.addEventListener('click', () => {
        clearActiveStates();
        lastYearBtn.classList.add('active');
        const today = new Date();
        const year = today.getFullYear() - 1;
        const startDate = new Date(year, 0, 1);  // January 1st of last year
        const endDate = new Date(year, 11, 31); // December 31st of last year

        const formattedStartDate = formatDate(startDate);
        const formattedEndDate = formatDate(endDate);
        selectedRangeEl.textContent = `${formattedStartDate} to ${formattedEndDate}`;
        calendarArea.textContent = `Displaying: Last Year (${formattedStartDate} - ${formattedEndDate})`;
    });

    compareBtn.addEventListener('click', () => {
        clearActiveStates();
        compareBtn.classList.add('active');

        const year2024_start = formatDate(new Date(2024, 0, 1)); // Jan 1, 2024
        const year2024_end = formatDate(new Date(2024, 11, 31)); // Dec 31, 2024

        const year2025_start = formatDate(new Date(2025, 0, 1)); // Jan 1, 2025
        const year2025_end = formatDate(new Date(2025, 11, 31)); // Dec 31, 2025

        selectedRangeEl.textContent = `Comparing ${year2024_start} - ${year2024_end} with ${year2025_start} - ${year2025_end}`;
        calendarArea.textContent = `Comparison Mode: Year 2024 vs Year 2025. Full calendar comparison view would be implemented here.`;
        // In a real scenario, this would trigger a more complex UI update in calendarArea
        // to show two calendars or a way to select/highlight data for these two years.
    });
});
