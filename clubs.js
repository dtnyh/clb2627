/* Danh mục chính thức theo danh sách được cung cấp; sửa tại đây khi đổi tên CLB. */
window.CLUBS = Object.freeze([
  {
    "id": "libertus",
    "name": "Libertus",
    "shortName": "",
    "category": "Học thuật",
    "group": "academic"
  },
  {
    "id": "yhsc",
    "name": "YenHoa Steam Club",
    "shortName": "YHSC",
    "category": "Học thuật",
    "group": "academic"
  },
  {
    "id": "yec",
    "name": "YenHoa English Club",
    "shortName": "YEC",
    "category": "Học thuật",
    "group": "academic"
  },
  {
    "id": "yds",
    "name": "YenHoa Debate Society",
    "shortName": "YDS",
    "category": "Học thuật",
    "group": "academic"
  },
  {
    "id": "lac",
    "name": "Life Art Club",
    "shortName": "LAC",
    "category": "Nghệ thuật",
    "group": "art"
  },
  {
    "id": "glee",
    "name": "Glee Yên Hòa",
    "shortName": "",
    "category": "Nghệ thuật",
    "group": "art"
  },
  {
    "id": "gim",
    "name": "Grace in Motion",
    "shortName": "GIM",
    "category": "Nghệ thuật",
    "group": "art"
  },
  {
    "id": "sr",
    "name": "Spectre Realm",
    "shortName": "SR",
    "category": "Nghệ thuật",
    "group": "art"
  },
  {
    "id": "poy",
    "name": "Photo of Youth",
    "shortName": "POY",
    "category": "Nghệ thuật",
    "group": "art"
  },
  {
    "id": "ycc",
    "name": "YenHoa Chess Club",
    "shortName": "YCC",
    "category": "Thể thao",
    "group": "sport"
  },
  {
    "id": "yfc",
    "name": "YenHoa Football Club",
    "shortName": "YFC",
    "category": "Thể thao",
    "group": "sport"
  },
  {
    "id": "yhbt",
    "name": "YenHoa Basketball Team",
    "shortName": "YHBT",
    "category": "Thể thao",
    "group": "sport"
  },
  {
    "id": "yat",
    "name": "YenHoa Ace Team",
    "shortName": "YAT",
    "category": "Thể thao",
    "group": "sport"
  },
  {
    "id": "hoe",
    "name": "Healers Of The Earth",
    "shortName": "HOE",
    "category": "Truyền thông",
    "group": "media"
  },
  {
    "id": "hoy",
    "name": "Humans of Yenhoa",
    "shortName": "HoY",
    "category": "Truyền thông",
    "group": "media"
  },
  {
    "id": "yhd",
    "name": "YenHoa Dream",
    "shortName": "YHD",
    "category": "Truyền thông",
    "group": "media"
  },
  {
    "id": "ppagazine",
    "name": "Ppagazine",
    "shortName": "",
    "category": "Truyền thông",
    "group": "media"
  },
  {
    "id": "vis",
    "name": "Vitamin Smile",
    "shortName": "VIS",
    "category": "Truyền thông",
    "group": "media"
  },
  {
    "id": "ymc",
    "name": "Yenhoa Miraculous Club",
    "shortName": "YMC",
    "category": "Thủ công",
    "group": "craft"
  },
  {
    "id": "ylp",
    "name": "YenHoa La Pâtisserie",
    "shortName": "YLP",
    "category": "Thủ công",
    "group": "craft"
  },
  {
    "id": "soular",
    "name": "Soular",
    "shortName": "",
    "category": "Thủ công",
    "group": "craft"
  }
].map(Object.freeze));
window.getSelectedClub = () => window.CLUBS.find(c => c.id === new URLSearchParams(location.search).get("club"));
window.clubURL = (page, club, mode) => page + "?" + new URLSearchParams({club:club.id, ...(mode ? {mode} : {})});
