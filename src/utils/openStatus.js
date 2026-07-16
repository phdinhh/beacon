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
    const today = "monday" //placeholder value, will be updated later
    const hours = place.hours[today];

    return {
        isOpen: false,
        text: `🔴 Closed | Opens at ${hours.open}` 
    };
};