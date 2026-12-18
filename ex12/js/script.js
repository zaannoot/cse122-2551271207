(function () {
  'use strict';

  var calendar = {
    year: document.getElementById('year'),
    month: document.getElementById('month'),
    day: document.getElementById('day'),
    weekday: document.getElementById('weekday')
  };
  var greeting = document.getElementById('greeting');
  var form = document.getElementById('calendar-form');
  var dayInput = document.getElementById('input-day');
  var monthInput = document.getElementById('input-month');
  var yearInput = document.getElementById('input-year');

  var weekdayFormat = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  function isValidDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) {
      return false;
    }
    if (month < 1 || month > 12 || day < 1 || day > 31) {
      return false;
    }
    var check = new Date(year, month - 1, day);
    return (
      check.getFullYear() === year &&
      check.getMonth() === month - 1 &&
      check.getDate() === day
    );
  }

  function printCalendar(day, month, year) {
    var date = new Date(year, month - 1, day);
    calendar.year.textContent = year;
    calendar.month.textContent = 'Tháng ' + month;
    calendar.day.textContent = day;
    calendar.weekday.textContent = weekdayFormat.format(date);
  }

  function getGreeting() {
    var hour = new Date().getHours();
    if (hour < 12) {
      return 'Chào buổi sáng!';
    }
    if (hour < 18) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  }

  function fillToday() {
    var today = new Date();
    var day = today.getDate();
    var month = today.getMonth() + 1;
    var year = today.getFullYear();
    dayInput.value = day;
    monthInput.value = month;
    yearInput.value = year;
    printCalendar(day, month, year);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var day = parseInt(dayInput.value, 10);
    var month = parseInt(monthInput.value, 10);
    var year = parseInt(yearInput.value, 10);

    if (!isValidDate(day, month, year)) {
      calendar.weekday.textContent = 'Ngày không hợp lệ';
      return;
    }
    printCalendar(day, month, year);
  });

  greeting.textContent = getGreeting();
  fillToday();
})();
