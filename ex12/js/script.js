(() => {
  'use strict';

  const calendar = {
    year: document.getElementById('year'),
    month: document.getElementById('month'),
    day: document.getElementById('day'),
    weekday: document.getElementById('weekday')
  };
  const greeting = document.getElementById('greeting');
  const form = document.getElementById('calendar-form');
  const dayInput = document.getElementById('input-day');
  const monthInput = document.getElementById('input-month');
  const yearInput = document.getElementById('input-year');

  const weekdayFormat = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  const isValidDate = (day, month, year) => {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
      return false;
    }
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    const check = new Date(year, month - 1, day);
    return (
      check.getFullYear() === year &&
      check.getMonth() === month - 1 &&
      check.getDate() === day
    );
  };

  const printCalendar = (day, month, year) => {
    const date = new Date(year, month - 1, day);
    calendar.year.textContent = year;
    calendar.month.textContent = `Tháng ${month}`;
    calendar.day.textContent = day;
    calendar.weekday.textContent = weekdayFormat.format(date);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) {
      return 'Chào buổi sáng!';
    }
    if (hour < 18) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  };

  const fillToday = () => {
    const today = new Date();
    const day = today.getDate();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    dayInput.value = day;
    monthInput.value = month;
    yearInput.value = year;
    printCalendar(day, month, year);
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const day = parseInt(dayInput.value, 10);
    const month = parseInt(monthInput.value, 10);
    const year = parseInt(yearInput.value, 10);

    if (!isValidDate(day, month, year)) {
      calendar.weekday.textContent = 'Ngày không hợp lệ';
      return;
    }
    printCalendar(day, month, year);
  });

  greeting.textContent = getGreeting();
  fillToday();
})();
