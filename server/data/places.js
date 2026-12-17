// location and description tbd
// mock data file
export const places = [
    {
        id: 1,
        name: "Geisel Library (2nd Floor East)",
        image: "https://images.unsplash.com/photo-1624056502261-4b60bb0ab203?q=80&w=1470&auto=format&fit=crop",
        tags: ["study", "printing", "outlets"],
        hours: {
            monday: {
                open: "00:00",
                close: "00:00",
                is24Hours: true,
            },
            tuesday: {
                open: "00:00",
                close: "00:00",
                is24Hours: true,
            },
            wednesday: {
                open: "00:00",
                close: "00:00",
                is24Hours: true,
            },
            thursday: {
                open: "00:00",
                close: "00:00",
                is24Hours: true,
            },
            friday: {
                open: "00:00",
                close: "18:00",
                is24Hours: false,
            },
            saturday: {
                open: "09:00",
                close: "18:00",
                is24Hours: false,
            },
            sunday: {
                open: "10:00",
                close: "00:00",
                is24Hours: true, // means open continuously after opening time, will verify opening time
            },
        }
    },
    {
        id: 2,
        name: "Geisel Library",
        tags: ["study", "printing"],
        image: "https://images.unsplash.com/photo-1624056502261-4b60bb0ab203?q=80&w=1470&auto=format&fit=crop",
        hours: {
            monday: {
                open: "07:30",
                close: "00:00",
                is24Hours: false,
            },
            tuesday: {
                open: "07:30",
                close: "00:00",
                is24Hours: false,
            },
            wednesday: {
                open: "07:30",
                close: "00:00",
                is24Hours: false,
            },
            thursday: {
                open: "07:30",
                close: "00:00",
                is24Hours: false,
            },
            friday: {
                open: "07:30",
                close: "18:00",
                is24Hours: false,
            },
            saturday: {
                open: "10:00",
                close: "18:00",
                is24Hours: false,
            },
            sunday: {
                open: "10:00",
                close: "00:00",
                is24Hours: false,
            },
        }
    },
    {
        id: 3,
        name: "Sixth Market",
        tags: ["dining dollars", "market", "groceries", "snacks", "drinks", "essentials"],
        image: "https://placehold.co/600x400?text=Sixth+Market",
        hours: {
            monday: {
                open: "07:00",
                close: "02:00", //meaning 2am next day, verify by seeing if open time is > than closing time
                is24Hours: false,
            },
            tuesday: {
                open: "07:00",
                close: "02:00",
                is24Hours: false,
            },
            wednesday: {
                open: "07:00",
                close: "02:00",
                is24Hours: false,
            },
            thursday: {
                open: "07:00",
                close: "02:00",
                is24Hours: false,
            },
            friday: {
                open: "07:00",
                close: "20:00",
                is24Hours: false,
            },
            saturday: {
                open: "08:00",
                close: "20:00",
                is24Hours: false,
            },
            sunday: {
                open: "08:00",
                close: "02:00",
                is24Hours: false,
            },
        }
    },
];