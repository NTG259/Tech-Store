// Dữ liệu tĩnh cho trang /movies (nội dung hiển thị bằng tiếng Anh). trailerId là ID video trailer chính thức trên YouTube
// (kênh Warner Bros., Harry Potter, hoặc kênh trailer được cấp phép). Tóm tắt viết lại bằng lời riêng.
const movies = [
    {
        id: 1,
        part: "I",
        title: "Harry Potter and the Philosopher's Stone",
        year: 2001,
        summary:
            "On his eleventh birthday, Harry learns he is a wizard and arrives at a school of magic, where the secret of a stone that grants immortality is waiting to be solved.",
        trailerId: "VyHV0BRtdxo",
        tint: ["#5a3a14", "#1a1009"],
        motif: "Gem",
    },
    {
        id: 2,
        part: "II",
        title: "Harry Potter and the Chamber of Secrets",
        year: 2002,
        summary:
            "Whispers inside stone walls and students turned to stone lead Harry to a legendary chamber that has been sealed for fifty years.",
        trailerId: "1bq0qff4iF8",
        tint: ["#1d4030", "#0a120d"],
        motif: "DoorClosed",
    },
    {
        id: 3,
        part: "III",
        title: "Harry Potter and the Prisoner of Azkaban",
        year: 2004,
        summary:
            "A dangerous prisoner breaks out, and the past of Harry's parents comes to light in ways he never expected.",
        trailerId: "lAxgztbYDbs",
        tint: ["#2b3a52", "#0a0d16"],
        motif: "Hourglass",
    },
    {
        id: 4,
        part: "IV",
        title: "Harry Potter and the Goblet of Fire",
        year: 2005,
        summary:
            "The goblet picks the champions for the Triwizard Tournament, and a fourth name leaves the whole school stunned.",
        trailerId: "3EGojp4Hh6I",
        tint: ["#5c1f16", "#160806"],
        motif: "Trophy",
    },
    {
        id: 5,
        part: "V",
        title: "Harry Potter and the Order of the Phoenix",
        year: 2007,
        summary:
            "When no one will believe the darkness has returned, Harry and his friends form a secret group to teach themselves to fight.",
        trailerId: "y6ZW7KXaXYk",
        tint: ["#6a3510", "#190b04"],
        motif: "Bird",
    },
    {
        id: 6,
        part: "VI",
        title: "Harry Potter and the Half-Blood Prince",
        year: 2009,
        summary:
            "An old textbook full of mysterious notes and a collection of guarded memories reveal the past of their greatest enemy.",
        trailerId: "tAiy66Xrsz4",
        tint: ["#2f2d40", "#0b0a12"],
        motif: "BookOpen",
    },
    {
        id: 7,
        part: "VII",
        title: "Harry Potter and the Deathly Hallows – Part 1",
        year: 2010,
        summary:
            "Far from school, three friends set out to hunt down hidden secrets in a world that has fallen into darkness.",
        trailerId: "Su1LOpjvdZ4",
        tint: ["#33302a", "#0c0b09"],
        motif: "KeyRound",
    },
    {
        id: 8,
        part: "VIII",
        title: "Harry Potter and the Deathly Hallows – Part 2",
        year: 2011,
        summary:
            "The final battle breaks out at the school itself, where every secret is revealed and every choice comes at a price.",
        trailerId: "mObK5XD8udk",
        tint: ["#4a1a12", "#100604"],
        motif: "Swords",
    },
];

export default movies;
