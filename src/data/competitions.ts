import prizeCash from "@/assets/prize-cash.jpg";
import prizeWatch from "@/assets/prize-watch.jpg";
import prizeHoliday from "@/assets/prize-holiday.jpg";
import prizeTech from "@/assets/prize-tech.jpg";
import prizeCar from "@/assets/prize-car.jpg";

export const competitionCategories = [
  "All",
  "Featured",
  "Ending Soon",
  "Instant Wins",
  "Tax Free Cash",
  "Tech & Luxury",
  "Holidays",
  "Cars & Motor",
];

export type Competition = {
  id: string;
  title: string;
  image: string;
  price: string;
  drawDate: Date;
  ticketsSold: number;
  totalTickets: number;
  cashAlternative?: string;
  badge?: string;
  category?: string;
};

export const competitions: Competition[] = [
  {
    id: "1",
    title: "£20,000 Tax Free Cash",
    image: prizeCash,
    price: "£0.99",
    drawDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    ticketsSold: 8450,
    totalTickets: 15000,
    badge: "HOT",
    category: "Tax Free Cash",
  },
  {
    id: "2",
    title: "Luxury Gold Watch",
    image: prizeWatch,
    price: "£1.49",
    drawDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    ticketsSold: 3200,
    totalTickets: 10000,
    cashAlternative: "£8,000",
    category: "Tech & Luxury",
  },
  {
    id: "3",
    title: "Dream Beach Holiday",
    image: prizeHoliday,
    price: "£0.49",
    drawDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    ticketsSold: 12500,
    totalTickets: 20000,
    badge: "POPULAR",
    category: "Holidays",
  },
  {
    id: "4",
    title: "Latest iPhone Pro Max",
    image: prizeTech,
    price: "£0.99",
    drawDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    ticketsSold: 9800,
    totalTickets: 12000,
    cashAlternative: "£1,200",
    badge: "ENDING SOON",
    category: "Tech & Luxury",
  },
  {
    id: "5",
    title: "Supercar Experience",
    image: prizeCar,
    price: "£2.99",
    drawDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    ticketsSold: 4500,
    totalTickets: 25000,
    cashAlternative: "£50,000",
    badge: "NEW",
    category: "Cars & Motor",
  },
  {
    id: "6",
    title: "£5,000 Instant Win",
    image: prizeCash,
    price: "£0.25",
    drawDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    ticketsSold: 18000,
    totalTickets: 30000,
    category: "Instant Wins",
  },
];
