// App-level configuration. Everything here is meant to be swapped without
// touching component code.

export const APP_CONFIG = {
  // Base URL of the real LancerFit backend. When this is set and USE_MOCKS is
  // false, src/api/client.js routes every call to the live server instead of
  // the local mock data files.
  API_BASE_URL: "http://localhost:4000/api",
  USE_MOCKS: true,

  // Hero video shown on the sign-in page. Any hosted mp4 works. If the video
  // fails to load or the network blocks it, the page falls back to an animated
  // gradient so the layout never breaks.
  LOGIN_VIDEO_URL: "https://www.pexels.com/download/video/17356135/",

  // Default podium points applied when a new challenge is created.
  DEFAULT_PODIUM_POINTS: { first: 500, second: 300, third: 150 },

  // How many daily quests are surfaced to students each day.
  DAILY_QUEST_COUNT: 3,
};
