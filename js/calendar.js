let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

let eventsData = [
    {
        date: "2024-01-14",
        time: "Ganztägig",
        name: "Tag der offenen Tür",
        location: "Metropolis"
    },
    {
        date: "2024-02-20",
        time: "12:00",
        name: "Comic-Flohmarkt",
        location: "Comic Planet"
    },
    {
        date: "2024-02-20",
        time: "18:00",
        name: "Comicabend",
        location: "Metropolis"
    },
    {
        date: "2024-03-23",
        time: "Ganztägig",
        name: "COMIC FILM & MANGA FEST",
        location: "Rotterdam (NL)"
    },
    {
        date: "2024-03-24",
        time: "Ganztägig",
        name: "COMIC FILM & MANGA FEST",
        location: "Rotterdam (NL)"
    },
    {
        date: "2024-05-04",
        time: "18:00",
        name: "German Film Comic Con Spring Edition",
        location: "Dortmund (DE)"
    },
    {
        date: "2024-05-05",
        time: "18:00",
        name: "German Film Comic Con Spring Edition",
        location: "Dortmund (DE)"
    },
    {
        date: "2024-06-15",
        time: "18:00",
        name: "German Salvatore Brothers Con Vol. 3",
        location: "Oberhausen (DE)"
    },
    {
        date: "2024-06-16",
        time: "18:00",
        name: "German Salvatore Brothers Con Vol. 3",
        location: "Oberhausen (DE)"
    },
    {
        date: "2024-07-06",
        time: "18:00",
        name: "German Film Comic Con",
        location: "Potsdam (DE)"
    },
    {
        date: "2024-07-07",
        time: "18:00",
        name: "German Film Comic Con",
        location: "Potsdam (DE)"
    }
];

// Funktion um Kalender zu generieren
function generiereKalender(month, year) {
    const weekdaysElement = document.getElementById("weekdays");
    const weekdays = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
    const calendarBody = document.getElementById("calendarBody");
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let firstDay = new Date(year, month, 1).getDay();

    updateCurrentMonthText(month, year, "currentMonth");

    // Wochentage als Überschrift erstellen
    let weekdaysHtml = "";
    for (let day = 0; day < 7; day++) {
        weekdaysHtml += "<th>" + weekdays[day] + "</th>";
    }

    // Kalender mit Zellen und Zahlen füllen
    let calendarHtml = "";

    // Indexverschiebung damit die Woche bei Montag startet
    if (firstDay === 0) {
        firstDay = 6;
    } else {
        firstDay = firstDay - 1;
    }

    // Leerfelder um ersten Tag an den passenden Wochentag zu schieben
    for (let i = 0; i < firstDay; i++) {
        calendarHtml += "<td></td>";
    }

    // Alle Tage des Monats auffüllen, immer Wochenumbruch
    for (let day = 1; day <= daysInMonth; day++) {
        if ((day + firstDay - 1) % 7 === 0) { // Wochenanfang prüfen
            calendarHtml += "<tr>";
        }
        calendarHtml += `<td><div class="day">${day}</div><ul class="uk-list" id="day-${day}"></ul></td>`;
        if ((day + firstDay) % 7 === 0) { // Wochenende prüfen
            calendarHtml += "</tr>";
        }
    }

    // Kalender mit Zellen auffüllen
    let lastDay = (daysInMonth + firstDay) % 7;
    if (lastDay !== 0) {
        for (let i = lastDay; i < 7; i++) {
            calendarHtml += "<td></td>";
        }
        calendarHtml += "</tr>";
    }

    // Kalender ohne Daten in die HTLM einfügen
    weekdaysElement.innerHTML = weekdaysHtml;
    calendarBody.innerHTML = calendarHtml;

    // siehe unten
    insertEvents();
}

// Funktion um einen Monat vor oder zurück zu Springen
function changeMonth(step) {
    currentMonth += step;

    // Jahreswechsel
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear -= 1;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear += 1;
    }


    generiereKalender(currentMonth, currentYear); // Tablet und PC - Kalender
    updateMobileEventsView(); // Mobile - Kalender
}


// Funktion zum Einfügen der Events in die HTML-Datei
function insertEvents() {
    eventsData.forEach(event => {
        const eventDate = new Date(event.date);

        if (eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear) {
            const eventList = document.getElementById(`day-${eventDate.getDate()}`);
            if (eventList) {
                eventList.innerHTML += `<li>${event.time}<br><strong>${event.name}</strong><br>${event.location}</li>`;
            }
        }
    });
}

// Funktion zum Anzeigen des aktuellen Monats und Jahres
function updateCurrentMonthText(month, year, id) {
    const monthNames = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
    const currentMonthDiv = document.getElementById(id);
    currentMonthDiv.innerHTML = `${monthNames[month]} ${year}`;
}

// Funktion um Text in mobiler Ansicht anders darzustellen
function formatiereDatum(datum, zeit) {
    const wochentage = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
    const wochentag = wochentage[datum.getDay()];
    const tag = datum.getDate().toString().padStart(2, "0");
    const monat = (datum.getMonth() + 1).toString().padStart(2, "0");
    const jahr = datum.getFullYear();

    let formatierteZeit = zeit;
    if (zeit !== "Ganztägig") {
        formatierteZeit = `um ${zeit} Uhr`;
    }

    return `${wochentag}, den ${tag}.${monat}.${jahr} ${formatierteZeit}`;
}

// Funktion um den mobilen Kalender zu aktualisieren
function updateMobileEventsView() {
    const mobileEventsContainer = document.getElementById("mobile-events-cards");
    mobileEventsContainer.innerHTML = "";

    let eventsImMonat = false;

    eventsData.forEach(event => {
        const eventDate = new Date(event.date);
        if (eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear) {
            eventsImMonat = true;
            const formattedDate = formatiereDatum(eventDate, event.time);
            const cardHtml = `
            <div class="event uk-card uk-card-default uk-card-body uk-margin-bottom">
                <div class="uk-card-title">${event.name}</div>
                <p>${formattedDate}<br><strong>${event.location}</strong></p>
            </div>
        `;
            mobileEventsContainer.innerHTML += cardHtml;
        }
    });

    if (!eventsImMonat) {
        mobileEventsContainer.innerHTML = `<div class="event uk-card uk-card-default uk-card-body"><p>Es stehen keine Ereignisse an.</p></div>`;
    }

    updateCurrentMonthText(currentMonth, currentYear, "mobile-currentMonth");
}


updateMobileEventsView();


window.onload = function () {
    generiereKalender(currentMonth, currentYear);
};