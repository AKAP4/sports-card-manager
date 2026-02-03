const initialCards = [
    {
        id: 1,
        player: "Michael Jordan",
        sport: "Basketball",
        team: "Chicago Bulls",
        year: 1986,
        brand: "Fleer",
        cardNumber: "#57",
        value: 5000
    },
    {
        id: 2,
        player: "Tom Brady",
        sport: "Football",
        team: "New England Patriots",
        year: 2000,
        brand: "Playoff",
        cardNumber: "#144",
        value: 3500
    },
    {
        id: 3,
        player: "LeBron James",
        sport: "Basketball",
        team: "Cleveland Cavaliers",
        year: 2003,
        brand: "Topps",
        cardNumber: "#111",
        value: 2800
    },
    {
        id: 4,
        player: "Derek Jeter",
        sport: "Baseball",
        team: "New York Yankees",
        year: 1993,
        brand: "Upper Deck",
        cardNumber: "#449",
        value: 450
    },
    {
        id: 5,
        player: "Wayne Gretzky",
        sport: "Hockey",
        team: "Edmonton Oilers",
        year: 1979,
        brand: "O-Pee-Chee",
        cardNumber: "#18",
        value: 1200
    },
    {
        id: 6,
        player: "Kobe Bryant",
        sport: "Basketball",
        team: "Los Angeles Lakers",
        year: 1996,
        brand: "Topps",
        cardNumber: "#138",
        value: 1800
    },
    {
        id: 7,
        player: "Patrick Mahomes",
        sport: "Football",
        team: "Kansas City Chiefs",
        year: 2017,
        brand: "Panini",
        cardNumber: "#127",
        value: 950
    },
    {
        id: 8,
        player: "Mike Trout",
        sport: "Baseball",
        team: "Los Angeles Angels",
        year: 2011,
        brand: "Topps",
        cardNumber: "#US175",
        value: 3200
    },
    {
        id: 9,
        player: "Lionel Messi",
        sport: "Soccer",
        team: "Barcelona",
        year: 2004,
        brand: "Panini",
        cardNumber: "#71",
        value: 850
    },
    {
        id: 10,
        player: "Shohei Ohtani",
        sport: "Baseball",
        team: "Los Angeles Angels",
        year: 2018,
        brand: "Topps",
        cardNumber: "#700",
        value: 600
    },
    {
        id: 11,
        player: "Stephen Curry",
        sport: "Basketball",
        team: "Golden State Warriors",
        year: 2009,
        brand: "Topps",
        cardNumber: "#321",
        value: 1100
    },
    {
        id: 12,
        player: "Babe Ruth",
        sport: "Baseball",
        team: "New York Yankees",
        year: 1933,
        brand: "Goudey",
        cardNumber: "#53",
        value: 8500
    },
    {
        id: 13,
        player: "Peyton Manning",
        sport: "Football",
        team: "Indianapolis Colts",
        year: 1998,
        brand: "Bowman",
        cardNumber: "#1",
        value: 425
    },
    {
        id: 14,
        player: "Aaron Judge",
        sport: "Baseball",
        team: "New York Yankees",
        year: 2017,
        brand: "Topps",
        cardNumber: "#287",
        value: 275
    },
    {
        id: 15,
        player: "Sidney Crosby",
        sport: "Hockey",
        team: "Pittsburgh Penguins",
        year: 2005,
        brand: "Upper Deck",
        cardNumber: "#201",
        value: 650
    },
    {
        id: 16,
        player: "Joe Montana",
        sport: "Football",
        team: "San Francisco 49ers",
        year: 1981,
        brand: "Topps",
        cardNumber: "#216",
        value: 1300
    },
    {
        id: 17,
        player: "Ken Griffey Jr",
        sport: "Baseball",
        team: "Seattle Mariners",
        year: 1989,
        brand: "Upper Deck",
        cardNumber: "#1",
        value: 750
    },
    {
        id: 18,
        player: "Cristiano Ronaldo",
        sport: "Soccer",
        team: "Manchester United",
        year: 2003,
        brand: "Panini",
        cardNumber: "#44",
        value: 920
    },
    {
        id: 19,
        player: "Larry Bird",
        sport: "Basketball",
        team: "Boston Celtics",
        year: 1980,
        brand: "Topps",
        cardNumber: "#34",
        value: 2100
    },
    {
        id: 20,
        player: "Magic Johnson",
        sport: "Basketball",
        team: "Los Angeles Lakers",
        year: 1980,
        brand: "Topps",
        cardNumber: "#139",
        value: 1850
    },
    {
        id: 21,
        player: "Luka Doncic",
        sport: "Basketball",
        team: "Dallas Mavericks",
        year: 2018,
        brand: "Panini",
        cardNumber: "#280",
        value: 525
    },
    {
        id: 22,
        player: "Connor McDavid",
        sport: "Hockey",
        team: "Edmonton Oilers",
        year: 2015,
        brand: "Upper Deck",
        cardNumber: "#201",
        value: 480
    },
    {
        id: 23,
        player: "Randy Moss",
        sport: "Football",
        team: "Minnesota Vikings",
        year: 1998,
        brand: "Topps",
        cardNumber: "#360",
        value: 320
    },
    {
        id: 24,
        player: "Jackie Robinson",
        sport: "Baseball",
        team: "Brooklyn Dodgers",
        year: 1948,
        brand: "Leaf",
        cardNumber: "#79",
        value: 12000
    },
    {
        id: 25,
        player: "Barry Sanders",
        sport: "Football",
        team: "Detroit Lions",
        year: 1989,
        brand: "Score",
        cardNumber: "#257",
        value: 285
    },
    {
        id: 26,
        player: "Giannis Antetokounmpo",
        sport: "Basketball",
        team: "Milwaukee Bucks",
        year: 2013,
        brand: "Panini",
        cardNumber: "#308",
        value: 690
    },
    {
        id: 27,
        player: "Tiger Woods",
        sport: "Golf",
        team: "PGA Tour",
        year: 2001,
        brand: "Upper Deck",
        cardNumber: "#1",
        value: 410
    },
    {
        id: 28,
        player: "Bo Jackson",
        sport: "Baseball",
        team: "Kansas City Royals",
        year: 1986,
        brand: "Topps",
        cardNumber: "#50T",
        value: 195
    },
    {
        id: 29,
        player: "Roberto Clemente",
        sport: "Baseball",
        team: "Pittsburgh Pirates",
        year: 1955,
        brand: "Topps",
        cardNumber: "#164",
        value: 6500
    },
    {
        id: 30,
        player: "Zion Williamson",
        sport: "Basketball",
        team: "New Orleans Pelicans",
        year: 2019,
        brand: "Panini",
        cardNumber: "#248",
        value: 385
    }
];

function initializeData() {
    const existingCards = localStorage.getItem('cards');

    if (!existingCards) {
        localStorage.setItem('cards', JSON.stringify(initialCards));
    }
}

initializeData();