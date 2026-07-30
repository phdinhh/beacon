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

    // TODO: refractor & turn into function
    // Get open time as minutes since midnight
    const openParts = hours.open.split(":");
    const openMinutes = Number(openParts[0]) * 60 + Number(openParts[1]);

    // Get closing time as minutes since midnight
    const closeParts = hours.close.split(":");
    const closeMinutes = Number(closeParts[0]) * 60 + Number(closeParts[1]);

    let isOpen = (currentMinutes >= openMinutes) && (currentMinutes < closeMinutes);

    if (closeMinutes < )

    return {
        isOpen: isOpen,
        text: `🔴 Closed | Opens at ${hours.open}` 
    };
};