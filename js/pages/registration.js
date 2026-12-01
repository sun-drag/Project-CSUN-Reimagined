// Registration Help page: interactive checklist with a progress bar,
// plus a "next key date" highlight in the timeline.
// Checked steps are saved in the browser (localStorage) so they stay after a refresh.

const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');
const progressText = document.querySelector('#progress-text');
const progressFill = document.querySelector('#progress-fill');
const stepsStat = document.querySelector('#steps-stat');
const resetButton = document.querySelector('#reset-checklist');
const STORAGE_KEY = 'registrationChecklist';

// Read saved steps. Wrapped in try/catch because some browsers block storage.
function loadSavedSteps() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveSteps() {
  const doneSteps = [];
  checkboxes.forEach((box) => {
    if (box.checked) doneSteps.push(box.dataset.step);
  });

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doneSteps));
  } catch (error) {
    // Storage not available, the checklist still works for this visit.
  }
}

// Update the "X of 8 steps done" text, the bar, the stat, and the crossed out style.
function updateProgress() {
  let doneCount = 0;

  checkboxes.forEach((box) => {
    box.closest('li').classList.toggle('done', box.checked);
    if (box.checked) doneCount++;
  });

  const total = checkboxes.length;
  progressText.textContent = doneCount === total
    ? `All ${total} steps done. You are ready to register!`
    : `${doneCount} of ${total} steps done`;
  progressFill.style.width = `${(doneCount / total) * 100}%`;
  if (stepsStat) stepsStat.textContent = `${doneCount} / ${total}`;
}

if (checkboxes.length) {
  const savedSteps = loadSavedSteps();

  checkboxes.forEach((box) => {
    box.checked = savedSteps.includes(box.dataset.step);
    box.addEventListener('change', () => {
      saveSteps();
      updateProgress();
    });
  });

  resetButton.addEventListener('click', () => {
    checkboxes.forEach((box) => { box.checked = false; });
    saveSteps();
    updateProgress();
  });

  updateProgress();
}

// KEY DATES: fade past dates, mark the next upcoming one, and fill in the overview stats.
function highlightNextDate() {
  const cards = document.querySelectorAll('.rg-date-card[data-date]');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let nextCard = null;

  cards.forEach((card) => {
    const [y, m, d] = card.dataset.date.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    if (date < today) {
      card.classList.add('is-past');
    } else if (!nextCard) {
      nextCard = card;
      nextCard.dateValue = date;
    }
  });

  const nextDate = document.querySelector('#next-date');
  const nextLabel = document.querySelector('#next-label');
  const daysLeft = document.querySelector('#days-left');
  if (!nextDate || !nextLabel || !daysLeft) return;

  if (nextCard) {
    nextCard.classList.add('is-next');
    const days = Math.round((nextCard.dateValue - today) / 86400000);
    nextDate.textContent = nextCard.dateValue.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    nextLabel.textContent = nextCard.querySelector('h3').textContent;
    daysLeft.textContent = days === 0 ? 'Today' : days;
  } else {
    nextDate.textContent = 'Done';
    nextLabel.textContent = 'all Spring 2027 dates have passed';
    daysLeft.textContent = '0';
  }
}

highlightNextDate();

// ADD TO CALENDAR
// Each upcoming key date gets two buttons:
//   Google  -> opens Google Calendar with the event filled in
//   Apple / Outlook -> downloads a small .ics calendar file (works on iPhone, Mac, and Outlook)
// The .ics file includes a reminder one day before.
function toCalendarDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}${m}${d}`;
}

function buildEvent(card) {
  const [y, m, d] = card.dataset.date.split('-').map(Number);
  const start = new Date(y, m - 1, d);
  const end = new Date(y, m - 1, d + 1); // all day events end the next day
  return {
    title: `CSUN: ${card.querySelector('h3').textContent}`,
    details: `${card.querySelector('p:last-of-type').textContent} Check the official CSUN Registration Calendar: https://www.csun.edu/current-students/registration-calendar`,
    start: toCalendarDate(start),
    end: toCalendarDate(end),
    id: card.dataset.date
  };
}

function googleLink(event) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${event.start}/${event.end}`,
    details: event.details
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

// Calendar files need commas, semicolons, and backslashes escaped.
function icsText(text) {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,');
}

function icsEvent(event) {
  return [
    'BEGIN:VEVENT',
    `UID:csun-registration-${event.id}@csunreimagined.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART;VALUE=DATE:${event.start}`,
    `DTEND;VALUE=DATE:${event.end}`,
    `SUMMARY:${icsText(event.title)}`,
    `DESCRIPTION:${icsText(event.details)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${icsText(event.title)} is tomorrow`,
    'END:VALARM',
    'END:VEVENT'
  ].join('\r\n');
}

function downloadIcs(events, fileName) {
  const file = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CSUN Reimagined//Registration Help//EN',
    'CALSCALE:GREGORIAN',
    ...events.map(icsEvent),
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([file], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function addCalendarButtons() {
  const upcoming = document.querySelectorAll('.rg-date-card[data-date]:not(.is-past)');

  upcoming.forEach((card) => {
    const event = buildEvent(card);
    const row = document.createElement('div');
    row.className = 'rg-cal-row';

    const google = document.createElement('a');
    google.className = 'rg-cal-button';
    google.href = googleLink(event);
    google.target = '_blank';
    google.rel = 'noopener';
    google.textContent = '+ Google';
    google.setAttribute('aria-label', `Add ${event.title} to Google Calendar`);

    const ics = document.createElement('button');
    ics.type = 'button';
    ics.className = 'rg-cal-button';
    ics.textContent = '+ Apple / Outlook';
    ics.setAttribute('aria-label', `Download ${event.title} for Apple Calendar or Outlook`);
    ics.addEventListener('click', () => downloadIcs([event], `csun-${event.id}.ics`));

    row.append(google, ics);
    card.appendChild(row);
  });

  // "Add all dates" button downloads every upcoming date in one file.
  const allButton = document.querySelector('#add-all-dates');
  if (allButton) {
    if (!upcoming.length) {
      allButton.hidden = true;
      return;
    }
    allButton.addEventListener('click', () => {
      downloadIcs([...upcoming].map(buildEvent), 'csun-spring-2027-registration-dates.ics');
    });
  }
}

addCalendarButtons();
