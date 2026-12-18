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
  const errorMessage = document.getElementById('error-message');

  const weekdayFormat = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  const toNumber = (value) => (String(value).trim() === '' ? NaN : Number(value));

  const isValidDate = (day, month, year) => {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
      return false;
    }
    if (month < 1 || month > 12 || day < 1 || day > 31 || year < 1900 || year > 2100) {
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

  const updateGreeting = () => {
    const text = getGreeting();
    if (greeting.textContent !== text) {
      greeting.textContent = text;
    }
  };

  const showError = (message) => {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
  };

  const clearError = () => {
    errorMessage.textContent = '';
    errorMessage.hidden = true;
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
    const day = toNumber(dayInput.value);
    const month = toNumber(monthInput.value);
    const year = toNumber(yearInput.value);

    if (!isValidDate(day, month, year)) {
      showError('Ngày không hợp lệ');
      return;
    }
    clearError();
    printCalendar(day, month, year);
  });

  form.addEventListener('input', clearError);

  updateGreeting();
  fillToday();
  setInterval(updateGreeting, 60000);
})();
