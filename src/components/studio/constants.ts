import {
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { Data } from "./types";

export const BADGES = [
  "#Studio3LaunchPadCampusAmbassador",
  "#Studio3LaunchPadAmbassador",
  "#AmbassadorClassOf2026",
  "#Studio3LaunchPadYouthAmbassadorClassOf2026",
];

export const SOCIAL_ICONS = [
  { label: "X", Icon: FaXTwitter },
  { label: "LinkedIn", Icon: FaLinkedinIn },
  { label: "Instagram", Icon: FaInstagram },
  { label: "TikTok", Icon: FaTiktok },
  { label: "YouTube", Icon: FaYoutube },
];

export const PERSONAL_LINE_MAX = 160;

export const STORAGE_KEY = "Studio3LaunchPad-ambassador-v2";

export const DEFAULTS: Data = {
  name: "Dele Chukwu",
  institution: "University of Lagos",
  personalLine:
    "Building confident, future-ready leaders from every campus.\nJoin the journey—learn, lead, and create your own success.",
  badge: "#Studio3LaunchPadAmbassador",
};
