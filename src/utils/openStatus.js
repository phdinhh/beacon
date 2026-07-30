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
    const now = new Date();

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

    // Get today's day name (eg. "thursday")
    const today = days[now.getDay()];
    const hours = place.hours[today];

    // Get current time as minutes since midnight
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    // Get open time as minutes since midnight
    const openMinutes = timeToMinutes(hours.open);
    const closeMinutes = timeToMinutes(hours.close);

    let isOpen = (currentMinutes >= openMinutes) && (currentMinutes < closeMinutes);

    if (closeMinutes < )

    return {
        isOpen: isOpen,
        text: `🔴 Closed | Opens at ${hours.open}` 
    };
};