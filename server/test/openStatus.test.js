import test from "node:test";
import assert from "node:assert/strict";
import { places } from "../data/places.js";
import { getCurrentTime, getOpenState, openStatus } from "../../shared/openStatus.js";

const geisel = places.find((place) => place.name === "Geisel Library");
const geisel2East = places.find((place) => place.name.startsWith("Geisel Library (2nd"));
const market = places.find((place) => place.name === "Sixth Market");

test("half past midnight is minute 30 of the new day", () => {
    const fridayJustAfterMidnight = new Date("2026-12-18T08:30:00Z");
    assert.deepEqual(getCurrentTime(fridayJustAfterMidnight), { day: "friday", minutes: 30 });
});

test("a place is open at its opening minute and closed at its closing minute", () => {
    assert.equal(getOpenState(geisel, "friday", 7 * 60 + 30).isOpen, true);
    assert.equal(getOpenState(geisel, "friday", 18 * 60).isOpen, false);
});

test("a midnight closing time keeps a place open until the day ends", () => {
    assert.deepEqual(getOpenState(geisel, "thursday", 23 * 60 + 59), { isOpen: true, closesAt: "00:00" });
    assert.equal(getOpenState(geisel, "friday", 0).isOpen, false);
});

test("24-hour places have no closing time", () => {
    assert.deepEqual(getOpenState(geisel2East, "monday", 180), { isOpen: true, closesAt: null });
});

test("after midnight, yesterday's closing time applies", () => {
    assert.deepEqual(getOpenState(market, "friday", 90), { isOpen: true, closesAt: "02:00" });
    assert.equal(getOpenState(market, "friday", 120).isOpen, false);

    const friday130am = new Date("2026-12-18T09:30:00Z");
    assert.equal(openStatus(market, friday130am).text, "🟢 Open | Closes at 02:00");
});

test("a day marked closed is closed, except for the night before's hours", () => {
    const hours = { ...market.hours, friday: { closed: true } };
    const place = { ...market, hours };
    assert.deepEqual(getOpenState(place, "friday", 60), { isOpen: true, closesAt: "02:00" });
    assert.equal(getOpenState(place, "friday", 720).isOpen, false);
    assert.equal(getOpenState(place, "saturday", 60).isOpen, false);

    const fridayNoon = new Date("2026-12-18T20:00:00Z");
    assert.equal(openStatus(place, fridayNoon).text, "🔴 Closed today");
});
