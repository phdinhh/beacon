const APP_TIMEZONE = "America/Los_Angeles";

/**
 * Converts a time string into minutes since midnight.
 *
 * @param {string} time - Time in "HH:MM" format.
 * @returns {number} The total number of minutes since midnight.
 */
function timeToMinutes(time) {
    const parts = time.split(":");

    const hours = Number(parts[0]);
    const minutes = Number(parts[1]);

    return hours * 60 + minutes;
}

/**
 * Gets the current day and time in the app timezone.
 *
 * @returns {{
 *   day: string,
 *   minutes: number
 * }}
 */
function getCurrentTime() {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: APP_TIMEZONE,
        weekday: "long",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
    }).formatToParts(new Date());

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
 * 
 * Gets the current open/closed status of a place.
 * 
 * @param {Object} place - The location object.
 * @returns {{
 *  isOpen: boolean,
 *  text: string
 * }} The current status information, including open status and status display. 
 */
export function openStatus(place) {
    // Map the numeric day (0-6) returned by getDay() to a day name
    const days = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday",
        "friday",
        "saturday"
    ];

    const currentTime = getCurrentTime();

    // Get today's day name (eg. "thursday")
    const todayIndex = days.indexOf(currentTime.day);
    const today = currentTime.day;

    const hours = place.hours[today];

    // Get current time as minutes since midnight
    const currentMinutes = currentTime.minutes;

    // Get open time as minutes since midnight
    const openMinutes = timeToMinutes(hours.open);
    const closeMinutes = timeToMinutes(hours.close);

    // Case 1: In normal operating hours
    let isOpen = (currentMinutes >= openMinutes) && (currentMinutes < closeMinutes);

    // Case 2: In normal operating hours but closing time flows to the next day / is midnight
    isOpen = isOpen || (closeMinutes < openMinutes) && (currentMinutes >= openMinutes);

    // Case 3: In 24 hours operation
    isOpen = isOpen || (hours.is24Hours && (currentMinutes >= openMinutes));

    // Get yesterday's opening and closing times
    const pastIndex = (todayIndex - 1 + 7) % 7;
    const pastHours = place.hours[days[pastIndex]];
    const pastOpen = timeToMinutes(pastHours.open);
    const pastClose = timeToMinutes(pastHours.close);

    // Case 4: If yesterday's time flows onto the next day
    if (pastClose > 0 && pastClose < pastOpen) {
        isOpen = isOpen || (currentMinutes < pastClose);
    }

    let text;
    if (isOpen && hours.is24Hours) {
        text = `🟢 Open | Opens 24 hours`;
    } else if (isOpen && closeMinutes === 0) {
        text = `🟢 Open | Closes at 00:00 Midnight`;
    } else if (isOpen) {
        text = `🟢 Open | Closes at ${hours.close}`;
    } else {
        text = `🔴 Closed | Opens at ${hours.open}`;
    }

    return {
        isOpen: isOpen,
        text: text
    };
};