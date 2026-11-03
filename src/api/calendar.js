const API_KEY = "AIzaSyDiy6wYahwcinbS17sz92BrUrvysSRpo4M";
const CALENDAR_ID = "4338ce130fd0619a3df7bbbd61da6468a92e275848c2b11142f5a12edbaaab39@group.calendar.google.com";


export async function getUpcomingEvents() {

    const now = new Date().toISOString();

    const url =
        `https://www.googleapis.com/calendar/v3/calendars/${CALENDAR_ID}/events`
        +
        `?key=${API_KEY}`
        +
        `&singleEvents=true`
        +
        `&orderBy=startTime`
        +
        `&timeMin=${now}`;


    const response = await fetch(url);

    const data = await response.json();

    return data.items || [];
}