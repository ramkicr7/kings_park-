// Pexels source pages: https://www.pexels.com/video/{id}/
const clips = {
  outdoors: "5755443",
  welcome: "8088527-30",
  school: "17529647",
  join: "7078994",
  admissions: "7078976",
  classmates: "16868495",
  nursery: "2108690-30",
  primary: "5087884",
  play: "7192436",
  study: "9198174",
  art: "8738379",
  sport: "5755405",
  festival: "7192503",
  nature: "5755346",
  paint: "8251887-24",
  pencils: "7055526-30",
  brush: "6800076",
} as const;
export function film(name: keyof typeof clips) {
  const [id, fps = "25"] = clips[name].split("-");
  return {
    src: `https://videos.pexels.com/video-files/${id}/${id}-hd_1920_1080_${fps}fps.mp4`,
    poster: `/film-posters/${name}.jpg`,
  };
}
