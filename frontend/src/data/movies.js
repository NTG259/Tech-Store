// Dữ liệu tĩnh cho trang /movies. trailerId là ID video trailer chính thức trên YouTube
// (kênh Warner Bros., Harry Potter, hoặc kênh trailer được cấp phép). Tóm tắt viết lại bằng lời riêng.
const movies = [
    {
        id: 1,
        part: "I",
        titleVi: "Harry Potter và Hòn đá Phù thủy",
        titleEn: "Harry Potter and the Philosopher's Stone",
        year: 2001,
        summary:
            "Vào sinh nhật thứ mười một, Harry phát hiện mình là phù thủy và bước vào ngôi trường phép thuật, nơi bí mật về một hòn đá ban sự bất tử đang chờ được giải.",
        trailerId: "VyHV0BRtdxo",
        tint: ["#5a3a14", "#1a1009"],
        motif: "Gem",
    },
    {
        id: 2,
        part: "II",
        titleVi: "Harry Potter và Phòng chứa Bí mật",
        titleEn: "Harry Potter and the Chamber of Secrets",
        year: 2002,
        summary:
            "Những lời thì thầm trong tường đá và các học sinh bị hóa đá dẫn Harry tới căn phòng huyền thoại đã bị phong ấn suốt năm mươi năm.",
        trailerId: "1bq0qff4iF8",
        tint: ["#1d4030", "#0a120d"],
        motif: "DoorClosed",
    },
    {
        id: 3,
        part: "III",
        titleVi: "Harry Potter và Tên tù nhân ngục Azkaban",
        titleEn: "Harry Potter and the Prisoner of Azkaban",
        year: 2004,
        summary:
            "Một tù nhân nguy hiểm vượt ngục, và quá khứ của cha mẹ Harry dần lộ ra theo cách cậu không bao giờ ngờ tới.",
        trailerId: "lAxgztbYDbs",
        tint: ["#2b3a52", "#0a0d16"],
        motif: "Hourglass",
    },
    {
        id: 4,
        part: "IV",
        titleVi: "Harry Potter và Chiếc cốc lửa",
        titleEn: "Harry Potter and the Goblet of Fire",
        year: 2005,
        summary:
            "Chiếc cốc lửa chọn ra các quán quân cho Giải đấu Tam Pháp thuật, và cái tên thứ tư khiến cả trường bàng hoàng.",
        trailerId: "3EGojp4Hh6I",
        tint: ["#5c1f16", "#160806"],
        motif: "Trophy",
    },
    {
        id: 5,
        part: "V",
        titleVi: "Harry Potter và Hội Phượng hoàng",
        titleEn: "Harry Potter and the Order of the Phoenix",
        year: 2007,
        summary:
            "Khi không ai chịu tin bóng tối đã trở lại, Harry cùng bạn bè lập một nhóm bí mật để tự học cách chiến đấu.",
        trailerId: "y6ZW7KXaXYk",
        tint: ["#6a3510", "#190b04"],
        motif: "Bird",
    },
    {
        id: 6,
        part: "VI",
        titleVi: "Harry Potter và Hoàng tử lai",
        titleEn: "Harry Potter and the Half-Blood Prince",
        year: 2009,
        summary:
            "Một cuốn sách giáo khoa cũ đầy ghi chú bí ẩn và những ký ức được cất giữ hé lộ quá khứ của kẻ thù lớn nhất.",
        trailerId: "tAiy66Xrsz4",
        tint: ["#2f2d40", "#0b0a12"],
        motif: "BookOpen",
    },
    {
        id: 7,
        part: "VII",
        titleVi: "Harry Potter và Bảo bối Tử thần – Phần 1",
        titleEn: "Harry Potter and the Deathly Hallows – Part 1",
        year: 2010,
        summary:
            "Rời xa trường học, ba người bạn lên đường truy tìm những bí mật bị giấu kín trong một thế giới đã ngả về bóng tối.",
        trailerId: "Su1LOpjvdZ4",
        tint: ["#33302a", "#0c0b09"],
        motif: "KeyRound",
    },
    {
        id: 8,
        part: "VIII",
        titleVi: "Harry Potter và Bảo bối Tử thần – Phần 2",
        titleEn: "Harry Potter and the Deathly Hallows – Part 2",
        year: 2011,
        summary:
            "Trận chiến cuối cùng nổ ra ngay tại ngôi trường, nơi mọi bí mật được phơi bày và mọi lựa chọn đều phải trả giá.",
        trailerId: "mObK5XD8udk",
        tint: ["#4a1a12", "#100604"],
        motif: "Swords",
    },
];

export default movies;
