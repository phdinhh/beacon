// Shared by the React client (place cards) and the Express server (Ask Beacon tools),
// so a card and a chat answer can never disagree about whether a place is open.

export const APP_TIMEZONE = "America/Los_Angeles";

// Index matches Date.getDay(): 0 is Sunday
export const DAYS = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday"
];

/**
 * Converts a time string into minutes since midnight.
 *
 * @param {string} time - Time in "HH:MM" format.
 * @returns {number} The total number of minutes since midnight.
 */
export function timeToMinutes(time) {
    const parts = time.split(":");

    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);

    return hours * 60 + minutes;
}

/**
 * Gets the day and time in the app timezone.
 *
 * @param {Date} [date] - The moment to convert. Defaults to now.
 * @returns {{
 *   day: string,
 *   minutes: number
 * }}
 */
export function getCurrentTime(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: APP_TIMEZONE,
        weekday: "long",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
    }).formatToParts(date);

    const values = {};

    for (const part of parts) {
        values[part.type] = part.value;
    }

    return {
        day: values.weekday.toLowerCase(),
        minutes: Number(values.hour) * 60 + Number(values.minute),
    };
}

/**
 * Works out whether a place is open on a given day at a given time.
 *
 * @param {Object} place - The location object.
 * @param {string} day - Lowercase day name, e.g. "thursday".
 * @param {number} minutes - Minutes since midnight on that day.
 * @returns {{
 *  isOpen: boolean,
 *  closesAt: string | null
 * }} closesAt is "HH:MM", or null when closed or open 24 hours.
 */
export function getOpenState(place, day, minutes) {
    const hours = place.hours[day];

    // A day marked { closed: true } has no open or close time
    if (!hours.closed) {
        const openMinutes = timeToMinutes(hours.open);
        const closeMinutes = timeToMinutes(hours.close);

        // Case 1: In 24 hours operation (open continuously from the opening time)
        if (hours.is24Hours && minutes >= openMinutes) {
            return { isOpen: true, closesAt: null };
        }

        // Case 2: In normal operating hours
        const inNormalHours = minutes >= openMinutes && minutes < closeMinutes;

        // Case 3: Closing time flows to the next day / is midnight
        const inOvernightHours = closeMinutes < openMinutes && minutes >= openMinutes;

        if (inNormalHours || inOvernightHours) {
            return { isOpen: true, closesAt: hours.close };
        }
    }

    // Case 4: Yesterday's hours flow into today, so yesterday's closing time applies
    const yesterday = DAYS[(DAYS.indexOf(day) - 1 + 7) % 7];
    const pastHours = place.hours[yesterday];
    if (!pastHours.closed) {
        const pastOpen = timeToMinutes(pastHours.open);
        const pastClose = timeToMinutes(pastHours.close);

        if (pastClose > 0 && pastClose < pastOpen && minutes < pastClose) {
            return { isOpen: true, closesAt: pastHours.close };
        }
    }

    return { isOpen: false, closesAt: null };
}

/**
 * Gets the current open/closed status of a place.
 *
 * @param {Object} place - The location object.
 * @param {Date} [date] - The moment to check. Defaults to now.
 * @returns {{
 *  isOpen: boolean,
 *  text: string
 * }} The status information, including open status and status display.
 */
export function openStatus(place, date = new Date()) {
    const { day, minutes } = getCurrentTime(date);
    const { isOpen, closesAt } = getOpenState(place, day, minutes);

    let text;
    if (isOpen && closesAt === null) {
        text = `🟢 Open | Opens 24 hours`;
    } else if (isOpen && closesAt === "00:00") {
        text = `🟢 Open | Closes at 00:00 Midnight`;
    } else if (isOpen) {
        text = `🟢 Open | Closes at ${closesAt}`;
    } else if (place.hours[day].closed) {
        text = `🔴 Closed today`;
    } else {
        text = `🔴 Closed | Opens at ${place.hours[day].open}`;
    }

    return { isOpen, text };
}
