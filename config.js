// teamfight-tactics-menu — state dump (ak4d-295085)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[ak4d-295085]", list.join(", ")));
// kc7b-e9b4
