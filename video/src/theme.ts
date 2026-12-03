import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadBangla } from "@remotion/google-fonts/HindSiliguri";

export const { fontFamily: SANS } = loadFont("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: BANGLA } = loadBangla("normal", { weights: ["500", "600", "700"], subsets: ["bengali"] });

// Shetu brand, as in the mockup and the deck. Light only, firm greys, no haze.
export const C = {
  crimson: "#BF092F",
  crimsonDeep: "#8E0722",
  paper: "#F8F4EC",
  sand: "#EFE8DB",
  line: "#E2D8C7",
  track: "#E6DDCE",
  ink: "#222023",
  muted: "#5F5954",
  rose: "#F2B8C3",
  roseSoft: "#FBE7EB",
  white: "#FFFFFF",
  green: "#2F7A4D",
  greenSoft: "#E2F0E6",
  gold: "#D99A1E",
  sdg: "#A21942",
};

export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const DURATION = 163; // seconds; the voiceover is 2:41.4
