// Date & Time


// 1. Creating Date objects

/*
const m1=new Date()
const m2=new Date("2026-12-14")
const m3 =new Date(0)
console.log("1) "+ m1);
console.log("2) "+m2);
console.log("3) "+m3);

// 2. Getter Methods (Get date and time )
const m4=new Date()
console.log("4) "+m4.getFullYear());
console.log("5) "+(m4.getMonth()+1));
console.log("6) "+m4.getDate());
console.log("7) "+m4.getDay());
console.log("8) "+m4.getHours());
console.log("9) "+m4.getMinutes());
console.log("10) "+m4.getSeconds());
console.log("11) "+m4.getMilliseconds());
console.log("12) "+m4.getTime());
console.log("13) "+m4.getTimezoneOffset());

*/

// 3. UTC getter Methods 

/*
const m5=new Date()

console.log("14) "+m5.getUTCFullYear());
console.log("15) "+m5.getUTCMonth());
console.log("16) "+m5.getUTCDate());
console.log("17) "+m5.getUTCDay());
console.log("18) "+m5.getUTCHours());
console.log("19) "+m5.getUTCMinutes());
console.log("20) "+m5.getUTCSeconds());
console.log("21) "+m5.getUTCMilliseconds());
*/

// 4. Setter Methods (Change date and Time)

/*
const m6=new Date()

m6.setFullYear(2030)
m6.setMonth(11)
m6.setDate(14)

console.log("22) "+m6.toLocaleDateString("en-IN",{
        month:"short",
        day:"numeric",
        year:"numeric",
        weekday:"short"
    }))
    
    m6.setHours(5)
    m6.setMinutes(15)
    m6.setSeconds(15)
    m6.setMilliseconds(25)
    console.log("23) "+m6.toLocaleTimeString("en-IN",{
    hour:"2-digit",
    minute:"2-digit",
    second:"2-digit",
    fractionalSecondDigits:3,
    hour12:true
    
}))


// 5. UTC Setter Methods 

const m7=new Date()
m7.setUTCFullYear(2030);
m7.setUTCMonth(11);
m7.setUTCDate(14);

console.log("24) "+m7.toLocaleDateString("en-IN",{
    year:"numeric",
    month:"short",
    day:"numeric"
}));

m7.setUTCHours(10);
m7.setUTCMinutes(14);
m7.setUTCSeconds(14);
m7.setUTCMilliseconds(14);

console.log("25) "+m7.toLocaleTimeString("en-IN",{
    hour:"2-digit",
    minute:"2-digit",
    second:"2-digit",
    // fractionalSecondDigits:3,
    // hour12:true,
    hourCycle:"h24"
}));

const m8=new Date()

console.log("26 ) Before :"+m8.toISOString())
m8.setTime(252);
console.log("After :"+m8.toISOString())



// 6. Conversion and Formatting methods

const m9=new Date()


console.log("1) "+m9.toString());
console.log("2) "+m9.toDateString());
console.log("3) "+m9.toTimeString());
console.log("4) "+m9.toISOString());
console.log("5) "+m9.toUTCString());
console.log("6) "+m9.toLocaleString());
console.log("7) "+m9.toLocaleDateString());
console.log("8) "+m9.toLocaleTimeString());
console.log("9) "+m9.toJSON());
console.log("10) "+m9.valueOf());

*/


// 7. Static Date methods

/*
console.log("1) "+Date.now());
console.log("2) "+Date.parse("2026-12-14"));
console.log("2) "+Date.UTC(2026,11,14));


// 8. Imp prect

// Example 1: Calculate age difference in milliseconds

const start=new Date("2000-01-01")
const end=new Date()

const diff=end-start
console.log("1) "+diff);


// Example 2: Calculate days between two dates

const first=new Date("2026-05-02")
const sec=new Date("2026-10-15")

const a1=sec-first

console.log("2) "+(a1)/(1000*60*60*24));


// Example 3: Check whether a date is valid

const m10=new Date("hello")
console.log(Number.isNaN(m10.getTime()))

*/

// --------->? Temporal  <-----------

// A. Temporal.Now — current date and time

/*

const a = Temporal.Now.instant()

console.log("1) ", a);
console.log("2) ", a.toString());

console.log("3) " + a.toLocaleString("en-IN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
}).replaceAll("/", "-"));

// 2. Temporal.Now.plainDateISO()

const b = Temporal.Now.plainDateISO();

console.log("4) ", b);
console.log("5) ", b.toString());
console.log("6) ", b.toLocaleString().replaceAll("/", "-"));

b.year
b.month
b.dayOfWeek
b.day

console.log("7) ", b.toLocaleString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "short"
}))

// 3. Temporal.Now.plainTimeISO()
const c = Temporal.Now.plainTimeISO()
console.log("8) ", c);


c.hour
c.minute
c.second
c.millisecond
c.nanosecond

console.log("9) ", c.toLocaleString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
}))

// 4. Temporal.Now.plainDateTimeISO()

const d = Temporal.Now.plainDateTimeISO()

console.log("10) ", d);
d.year
d.month
d.day
d.dayOfWeek
d.hour
d.minute
d.second
d.millisecond
d.nanosecond

console.log("11) ", d.toLocaleString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
    
}))

// 5. Temporal.Now.zonedDateTimeISO()

const e = Temporal.Now.zonedDateTimeISO();
console.log("12) ", e);
console.log("13) ",e.timeZoneId)
e.year
e.month
e.day
e.hour
console.log("14) ", e.toLocaleString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
}));


// 6. Temporal.Now.timeZoneId()

const f=Temporal.Now.timeZoneId();
console.log("15) ",f);


*/
/*
// B. Temporal.Instant — exact point in time

const a=Temporal.Instant.from("2026-12-14T10:00:00Z")

console.log("1)",a);
console.log("2) ",a.epochMilliseconds);
console.log("3) ",a.epochNanoseconds);
console.log("4) ",a.toString({fractionalSecondDigits:3}));

const future=a.add({
    hours:5,
    minutes:30,
    seconds:20
})
console.log("5) ",future.toString());

const past=a.subtract({
    hours:2,
    minutes:30
})
console.log("6) ",past.toString());



// C. Temporal.PlainDate — date without time


const a = Temporal.PlainDate.from("2026-12-14")

console.log("1) Year:", a.year);
console.log("2) Month:", a.month);
console.log("3) Day:", a.day);
console.log("4) Day of week:", a.dayOfWeek);
console.log("5) Day of year:", a.dayOfYear);
console.log("6) Days in month:", a.daysInMonth);

const future = a.add({
    years: 1,
    months: 2,
    days: 5
});

console.log("7) ", future.toString());


const past = a.subtract({
    years: 1,
    months: 2,
    days: 5
});

console.log("8) ", past.toString());

const date3 = Temporal.PlainDate.from("2026-12-14");
const date4 = Temporal.PlainDate.from("2027-12-14");

console.log("9) ", date3.until(date4, { largestUnit: "year" }).toString());


const date5 = Temporal.PlainDate.from("2026-12-14");
const date6 = Temporal.PlainDate.from("2027-12-14");

console.log("10) ", date5.since(date6, { largestUnit: "year" }).toString());



// D. Temporal.PlainTime — time without date
*/

const a=Temporal.PlainTime.from("10:30:45.678")

console.log("1) ",a.hour);
console.log("2) ",a.minute);
console.log("3) ",a.second);
console.log("4) ",a.millisecond);
console.log("5) ",a.microsecond);
console.log("6) ",a.nanosecond);

const t=a.add({
    hours:2,
    minutes:15,
    seconds:20
})
console.log("7) ",t.toString());

const t1=a.subtract({
    hours:2,
    minutes:15,
    seconds:28
})
console.log("8) ",t1.toString());

console.log("9) ",a.round({smallestUnit:"hour"}).toString());


// E. Temporal.PlainDateTime — date + time

/*
const datetime = Temporal.PlainDateTime.from("2026-12-14T10:30:45.123");

console.log("1) Year:", datetime.year);
console.log("2) Month:", datetime.month);
console.log("3) Day:", datetime.day);

console.log("4) Hour:", datetime.hour);
console.log("5) Minute:", datetime.minute);
console.log("6) Second:", datetime.second);

console.log("7) Millisecond:", datetime.millisecond);
console.log("8) Microsecond:", datetime.microsecond);
console.log("9) Nanosecond:", datetime.nanosecond);

console.log("10) Day of week:", datetime.dayOfWeek);
console.log("11) Day of year:", datetime.dayOfYear);
console.log("12) Days in month:", datetime.daysInMonth);



// F. Temporal.ZonedDateTime — date + time zone


const zoned = Temporal.ZonedDateTime.from(
    "2026-12-14T10:30+05:30[Asia/Kolkata]"
);

// Properties
console.log("1) ", zoned.timeZoneId);
console.log("2) ", zoned.offset);
console.log("3) ", zoned.epochMilliseconds);

console.log("4) ", zoned.year);
console.log("5) ", zoned.month);
console.log("6) ", zoned.day);
console.log("7) ", zoned.hour);
console.log("8) ", zoned.minute);

// Add
const future = zoned.add({
    days: 5,
    hours: 3
});

console.log("9) ", future.toString());

// Subtract
const past = zoned.subtract({
    days: 5,
    hours: 3
});

console.log("10) ", past.toString());

// Change timezone
const usa = zoned.withTimeZone("America/New_York");

console.log("11) ", usa.toString());

// Extract values
console.log("12) ", zoned.toInstant().toString());
console.log("13) ", zoned.toPlainDate().toString());
console.log("14) ", zoned.toPlainTime().toString());
console.log("15) ", zoned.toPlainDateTime().toString());

// Start of day
console.log("16) ", zoned.startOfDay().toString());


// G. Temporal.Duration — time differences


const duration = Temporal.Duration.from({
    days: 5,
    hours: 3,
    minutes: 30
});

console.log("1) Original:", duration.toString());

console.log("2) Days:", duration.days);
console.log("3) Hours:", duration.hours);
console.log("4) Minutes:", duration.minutes);

console.log("5) Total hours:",
    duration.total({ unit: "hours" })
);

console.log("6) Total minutes:",
    duration.total({ unit: "minutes" })
);

console.log("7) Rounded:",
    duration.round({ smallestUnit: "hour" }).toString()
);

console.log("8) Added:",
    duration.add({ days: 2 }).toString()
);

console.log("9) Subtracted:",
    duration.subtract({ hours: 1 }).toString()
);

console.log("10) Negated:",
    duration.negated().toString()
);

console.log("11) Absolute:",
    duration.negated().abs().toString()
);

console.log("12) Sign:", duration.sign);
console.log("13) Blank:", duration.blank);

console.log("14) With:",
    duration.with({ hours: 10 }).toString()
);

console.log("15) JSON:", duration.toJSON());
*/