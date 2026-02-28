import type { StaticImageData } from "next/image";

// ALBUMS ARTWORKS
import thoughtdriftsArt from "@/public/images/Thoughtdrifts.jpg";
import waltzesForQuietHoursArt from "@/public/images/Waltzes for Quiet Hours.png";

// SINGLES ARTWORKS
import stargazeArt from "@/public/images/Stargaze.jpeg";
import hallwayLoveArt from "@/public/images/HallwayLove.jpg";
import nightOnTheStraitArt from "@/public/images/NightOnTheStrait.jpg";
import saltyTilesArt from "@/public/images/SaltyTiles.jpg";
import toTheNightArt from "@/public/images/ToTheNight.jpg";

export interface Album {
  title: string;
  numOfTracks: number;
  artwork: StaticImageData;
  tracks: Piece[];
  description: string;
  links: {
    spotify: string | null;
    appleMusic: string | null;
    youtube: string | null;
  };
}

export interface MockWork {
  title: string;
  numOfTracks: number | string;
  artworkText: string;
}

export interface Piece {
  title: string;
  artwork: StaticImageData | null;
  audioSrc: string | null;
  links: {
    spotify: string | null;
    appleMusic: string | null;
    youtube: string | null;
  } | null;
}

export const albums: Album[] = [
  {
    title: "Waltzes for Quiet Hours",
    numOfTracks: 3,
    artwork: waltzesForQuietHoursArt,
    tracks: [
      {
        title: "The Bottom Drawer",
        artwork: null,
        audioSrc: "bottom_drawer.mp3",
        links: null,
      },
      {
        title: "Mismatched Socks",
        artwork: null,
        audioSrc: "mismatched_socks.mp3",
        links: null,
      },
      {
        title: "Loose Floorboards",
        artwork: null,
        audioSrc: "loose_floorboards.mp3",
        links: null,
      },
    ],
    description:
      "A collection of three gentle waltzes, inspired by the fleeting and whimsical memories of childhood. They are intended as a gentle companion for solitude in the quiet hours of the day or night.",
    links: {
      spotify: "https://open.spotify.com/album/28giKluR6IE92eRdGAEYGm",
      youtube:
        "https://www.youtube.com/playlist?list=OLAK5uy_nPrm2F2HTXIgR9cBa_kIYVQwzYdV9cCXI",
      appleMusic:
        "https://music.apple.com/us/album/waltzes-for-quiet-hours-single/1819835353",
    },
  },
  {
    title: "Thoughtdrifts",
    numOfTracks: 3,
    artwork: thoughtdriftsArt,
    tracks: [
      {
        title: "Darkness & Fireflies",
        artwork: null,
        audioSrc: null,
        links: null,
      },
      { title: "Moonlight & Snow", artwork: null, audioSrc: null, links: null },
      { title: "Shining & Clouds", artwork: null, audioSrc: null, links: null },
    ],
    links: {
      spotify: "https://open.spotify.com/album/2a2xsWfDCamRlsy5i8kTZ7",
      youtube:
        "https://www.youtube.com/playlist?list=OLAK5uy_m3F5W2Qzyu11_G1_UZuziQTBSJDjgx5OQ",
      appleMusic:
        "https://music.apple.com/us/album/thoughtdrifts-single/1763280872",
    },
    description:
      "I've put together three meditative piano pieces that try to capture the feeling of being in nature. I had my own scenes in mind, but I'm more interested in what you see. Don't worry about the titles—just press play and let the music create its own imagery for you.",
  },
];

export const singles: Piece[] = [
  {
    title: "Hallway Love",
    artwork: hallwayLoveArt,
    audioSrc: "hallway_love.mp3",
    links: {
      spotify:
        "https://open.spotify.com/album/0NIgr2d7e6Fxpr8fasNWmM?si=pBhx1gZUT0O9SRPAzJ0APw",
      youtube: "https://music.youtube.com/watch?v=gas4AOdBCa8",
      appleMusic: "http://itunes.apple.com/album/id/1877249546",
    },
  },
  {
    title: "To the Night",
    artwork: toTheNightArt,
    audioSrc: "to_the_night.mp3",
    links: {
      spotify:
        "https://open.spotify.com/album/4ilxHxEbbVVs2qMUgvYlsv?si=-T6LH3nbQh6EcHq_tMSL_g",
      youtube: "https://music.youtube.com/watch?v=AYGQgqXhYpM",
      appleMusic: "http://itunes.apple.com/album/id/1877264764",
    },
  },
  {
    title: "Night On the Strait",
    artwork: nightOnTheStraitArt,
    audioSrc: "night_on_the_strait.mp3",
    links: {
      spotify:
        "https://open.spotify.com/album/7sORPGZXs5QjRZM9Mgs7We?si=QXz2JfEgSQ2QUGQNT_efpQ",
      youtube: "https://music.youtube.com/watch?v=EZeHqymTejA",
      appleMusic:
        "https://music.apple.com/us/album/night-on-the-strait-single/1875174395",
    },
  },
  {
    title: "Salty Tiles",
    artwork: saltyTilesArt,
    audioSrc: "salty_tiles.mp3",
    links: {
      spotify:
        "https://open.spotify.com/album/6Hqlv4ke6uQ161yAYiRue7?si=7CD0kCqWQFS083iX03UEIQ",
      youtube: "https://music.youtube.com/watch?v=91sEUegk80s",
      appleMusic: "http://itunes.apple.com/album/id/1877249780",
    },
  },
  {
    title: "Stargaze",
    artwork: stargazeArt,
    audioSrc: null,
    links: {
      spotify: "https://open.spotify.com/track/2PCXiLCXsc2H6E8BmjfZqN",
      youtube:
        "https://www.youtube.com/watch?v=pByXPSO9Evw&list=OLAK5uy_mkCtsJtfYhi2l2e0wPfe1KVG_AnksKy7E",
      appleMusic: "https://music.apple.com/us/album/stargaze-single/1818750190",
    },
  },
];

export const mockWorks: MockWork[] = [
  {
    title: "Writing music takes time...",
    numOfTracks: "???",
    artworkText: "More Coming",
  },
  {
    title: "Working on some pieces...",
    numOfTracks: "???",
    artworkText: "I promise 🙏",
  },
  {
    title: "Stay tuned!",
    numOfTracks: "???",
    artworkText: "I just need some time! 🦖",
  },
];

export const bio: string =
  "Hello there! I think that music says nothing but tells everyone something different.🤔 I hope my music tells you something... 🌽";

export const releasesToBeAnounced: (Album | Piece)[] = singles.slice(0, 4);
