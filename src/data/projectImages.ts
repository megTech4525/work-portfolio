// Cover images for project cards, keyed by project `name` in profile.ts.
// Free photos from Unsplash, hotlinked from images.unsplash.com and credited
// to the photographer as the Unsplash guidelines require.
// To change one: replace `id` with another Unsplash image id ("photo-…").

export type ProjectImage = {
  id: string;
  alt: string;
  author: string;
  username: string;
};

export const projectImages: Record<string, ProjectImage> = {
  "Kralis.app": { id: "photo-1522071820081-009f0129c71c", alt: "Team working together on laptops", author: "Annie Spratt", username: "anniespratt" },
  "Alan News": { id: "photo-1504711434969-e33886168f5c", alt: "Newspaper articles", author: "AbsolutVision", username: "codzilla_swiss" },
  "Disney+ Clone": { id: "photo-1517604931442-7e0c8ed2963c", alt: "Person watching a movie", author: "Krists Luhaers", username: "kristsll" },
  "Hoo Bank": { id: "photo-1563013544-824ae1b704d3", alt: "Paying online with a card on a laptop", author: "rupixen", username: "rupixen" },
  "Fortune Webstore": { id: "photo-1664455340023-214c33a9d0bd", alt: "Miniature shopping cart", author: "Shutter Speed", username: "shutter_speed_" },
  "Expense Mate": { id: "photo-1709880945165-d2208c6ad2ec", alt: "Calculator next to a laptop", author: "Jakub Żerdzicki", username: "jakubzerdzicki" },
  "CryptoKet": { id: "photo-1605792657660-596af9009e82", alt: "Bitcoin and Ethereum coins on a laptop keyboard", author: "Pierre Borthiry - Peiobty", username: "peiobty" },
  "streamgate": { id: "photo-1594394489098-74ac04c0fc2e", alt: "Video camera recording a live performance", author: "Jesus Loves Austin", username: "jesuslovesaustin" },
  "ShopIn Server": { id: "photo-1617347454431-f49d7ff5c3b1", alt: "Delivery rider on a scooter at night", author: "Rowan Freeman", username: "rowanfreeman" },
  "Site Uptime Monitor": { id: "photo-1695668548342-c0c1ad479aee", alt: "Rack of servers in a server room", author: "Kevin Ache", username: "kevinache" },
  "Web Scraper": { id: "photo-1515879218367-8466d910aaa4", alt: "Code on a computer screen", author: "Chris Ried", username: "cdr6934" },
  "Blog API": { id: "photo-1505682634904-d7c8d95cdc50", alt: "Typewriter on a wooden desk", author: "Patrick Fore", username: "patrickian4" },
  "JWT Secret Generator": { id: "photo-1614064641938-3bbee52942c7", alt: "Padlock on a computer keyboard", author: "FlyD", username: "flyd2069" },
};

const UTM = "utm_source=portfolio&utm_medium=referral";

export const imageSrc = (id: string, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${Math.round(w * 0.5625)}&fit=crop&auto=format&q=75`;

export const authorUrl = (username: string) => `https://unsplash.com/@${username}?${UTM}`;
export const unsplashUrl = `https://unsplash.com/?${UTM}`;
