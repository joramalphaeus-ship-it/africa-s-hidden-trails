// Realistic location-specific imagery sourced from Unsplash (free to use)
// Each destination uses a unique, location-accurate photo
export type Destination = {
  id: string;
  name: string;
  country: string;
  tag: "Coast" | "Nature" | "Culture" | "Adventure" | "Wildlife";
  price: string;
  image: string;
  blurb?: string;
};

export const destinations: Destination[] = [
  {
    id: "diani",
    name: "Diani Beach Hidden Coves",
    country: "Kenya",
    tag: "Coast",
    price: "$89",
    image: "https://images.unsplash.com/photo-1589491106922-a8e488f12150?auto=format&fit=crop&w=1200&q=80",
    blurb: "Powder-white sand and turquoise reefs on Kenya's south coast.",
  },
  {
    id: "sipi",
    name: "Sipi Falls Trail",
    country: "Uganda",
    tag: "Nature",
    price: "$45",
    image: "https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?auto=format&fit=crop&w=1200&q=80",
    blurb: "Three-tiered waterfall on the slopes of Mt. Elgon.",
  },
  {
    id: "maasai",
    name: "Maasai Cultural Village",
    country: "Kenya",
    tag: "Culture",
    price: "$120",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80",
    blurb: "Walk with Maasai warriors through Loita Hills traditions.",
  },
  {
    id: "kilimanjaro",
    name: "Kilimanjaro Machame Route",
    country: "Tanzania",
    tag: "Adventure",
    price: "$2100",
    image: "https://images.unsplash.com/photo-1589182337358-2cb63099350c?auto=format&fit=crop&w=1200&q=80",
    blurb: "Africa's rooftop — 7-day scenic ascent.",
  },
  {
    id: "serengeti",
    name: "Serengeti Migration Camps",
    country: "Tanzania",
    tag: "Wildlife",
    price: "$540",
    image: "https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=1200&q=80",
    blurb: "Witness the great migration from a tented bush camp.",
  },
  {
    id: "zanzibar",
    name: "Stone Town & Spice Route",
    country: "Zanzibar",
    tag: "Culture",
    price: "$160",
    image: "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=1200&q=80",
    blurb: "Swahili heritage, dhow boats and clove plantations.",
  },
  {
    id: "victoria",
    name: "Victoria Falls Gorge",
    country: "Zambia",
    tag: "Nature",
    price: "$190",
    image: "https://images.unsplash.com/photo-1624996752380-8ec242e0f85d?auto=format&fit=crop&w=1200&q=80",
    blurb: "Mosi-oa-Tunya — the smoke that thunders.",
  },
  {
    id: "simien",
    name: "Simien Mountains Trek",
    country: "Ethiopia",
    tag: "Adventure",
    price: "$240",
    image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1200&q=80",
    blurb: "Sleep above the clouds with gelada monkeys.",
  },
  {
    id: "lamu",
    name: "Lamu Old Town",
    country: "Kenya",
    tag: "Culture",
    price: "$70",
    image: "https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=1200&q=80",
    blurb: "UNESCO Swahili island, no cars — only donkeys and dhows.",
  },
  {
    id: "okavango",
    name: "Okavango Delta Mokoro",
    country: "Botswana",
    tag: "Wildlife",
    price: "$680",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    blurb: "Glide through papyrus channels in a traditional canoe.",
  },
  {
    id: "sahara",
    name: "Sahara Erg Chebbi Dunes",
    country: "Morocco",
    tag: "Adventure",
    price: "$310",
    image: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1200&q=80",
    blurb: "Camel caravan into the orange dunes at sunset.",
  },
  {
    id: "rwanda",
    name: "Volcanoes National Park Gorillas",
    country: "Rwanda",
    tag: "Wildlife",
    price: "$1500",
    image: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=1200&q=80",
    blurb: "Trek to meet endangered mountain gorilla families.",
  },
];

// Optional looping cinematic background videos (free, hosted on Coverr/Pexels CDN)
export const heroVideos = [
  "https://videos.pexels.com/video-files/2491284/2491284-uhd_2560_1440_24fps.mp4", // savannah
  "https://videos.pexels.com/video-files/3191251/3191251-uhd_2560_1440_25fps.mp4", // beach
];
