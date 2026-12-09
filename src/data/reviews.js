import { STAYS } from "./stays";

function getStayCover(stayId) {
  const stay = STAYS.find((entry) => entry.id === stayId);
  const cover = stay?.images?.[0];
  return {
    coverImage: cover?.url || "",
    coverAlt: cover?.alt || stay?.name || "Kodaikanal hillside stay",
  };
}

/**
 * Illustrative sample guest reviews referencing real Kodai Trails stays.
 * NOTE: Sample reviews — replace with verified guest reviews before launch.
 */
export const GUEST_REVIEWS = [
  {
    id: "review-vattakanal-ananya",
    stayId: "vattakanal-mist-bell-tent",
    stayLabel: "Vattakanal Mist Bell Tent",
    dateLabel: "Nov 2025",
    stayNote: "Stayed in Vattakanal Mist Bell Tent · November",
    rating: 5,
    quote:
      "Waking up above the Vattakanal valley mist felt surreal. Evenings around the pine campfire were calm and unhurried, and the insulated canvas tent kept us comfortable all night.",
    reviewerName: "Ananya R.",
    reviewerCity: "Bengaluru",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
    ...getStayCover("vattakanal-mist-bell-tent"),
  },
  {
    id: "review-cedar-ridge-karthik-meera",
    stayId: "cedar-ridge-timber-cottage",
    stayLabel: "Cedar Ridge Cottage",
    dateLabel: "Jan 2026",
    stayNote: "Stayed in Cedar Ridge Timber Cottage · January",
    rating: 5,
    quote:
      "Morning coffee on the sunlit timber deck watching clouds drift across the misty ridge was unforgettable. Having a warm room heater made chilly Kodai nights completely cozy.",
    reviewerName: "Karthik & Meera",
    reviewerCity: "Chennai",
    avatarUrl:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=240&q=80",
    ...getStayCover("cedar-ridge-timber-cottage"),
  },
  {
    id: "review-poombarai-rohan",
    stayId: "poombarai-valley-ridge-tents",
    stayLabel: "Poombarai Ridge Tents",
    dateLabel: "Feb 2026",
    stayNote: "Group trip · Poombarai Valley Ridge Tents · February",
    rating: 5,
    quote:
      "Watching golden sunsets settle over Poombarai's terraced valley with friends, then gathering around the stone campfire pit with hot tea, made this weekend one we keep talking about.",
    reviewerName: "Rohan D.",
    reviewerCity: "Coimbatore",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
    ...getStayCover("poombarai-valley-ridge-tents"),
  },
];
