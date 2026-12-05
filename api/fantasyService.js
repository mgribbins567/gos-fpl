import testBootstrapData from "../data/test/bootstrap-static.between.json";
import testLiveData1 from "../data/test/live-event-1.json";
import testLiveData2 from "../data/test/live-event-2.json";
import testLiveData3 from "../data/test/live-event-3.json";
// import testLiveDataMD2 from "../data/test/live-event-2.mid-double.json";
import fixturesData from "../data/test/fixtures-gameweek-2.json";
// import fixturesData2 from "../data/test/fixtures-gameweek-2.mid-double.json";

// https://fantasy.premierleague.com/api/bootstrap-static/
//
// "element_types":
// [{"id", "singular_name", "singular_name_short"}]
// element_types.id: Position ID
// element_types.singular_name: Position name (e.g. Forward)
// element_types.singular_name_short: Position name abbreviated (e.g. FWD)
//
// "elements":
// [{"code", "element_type", "id", "first_name", "second_name", "web_name", "team", "team_code"}]
// elements.code:
// elements.id:
// elements.element_type: Position ID, eq to element_types.id
// elements.team: Eq to teams.id
// elements.team_code: Eq to teams.code
// * elements also has season data, including goals, assist, etc. *
//
// "teams":
// [{"code", "id", "name"}]
// teams.code: Eq to elements.code
// teams.id: Eq to elements.id, alphabetical ID
// ------------------------------------------------------------------------ //
// https://fantasy.premierleague.com/api/event/${gameweek}/live/
//
// "elements":
// [{"id", "stats", "explain"}]
// elements.id: Eq to elements.id (I believe)
// elements.stats: Object containing data such as minutes, goals, assists, etc.
// elements.explain: elements.explain.stats is an array of objects that contain what the player earned points for. E.g. 2 points for minutes

const FPL_BASE = "https://fantasy.premierleague.com/api";
const FPL_HEADERS = {
  "User-Agent": "Mozilla/5.0 (compatible; gosfpl.com)",
};

async function fplFetch(path) {
  const res = await fetch(`${FPL_BASE}${path}`, { headers: FPL_HEADERS });
  if (!res.ok) {
    throw new Error(
      `FPL ${path} failed: ${res.status} ${(await res.text()).slice(0, 200)}`,
    );
  }
  return res.json();
}

export function getBootstrapData() {
  return fplFetch("/bootstrap-static/");
}

export function getLiveData(gameweek) {
  return fplFetch(`/event/${gameweek}/live/`);
}

export function getFixtures(gameweek) {
  return fplFetch(`/fixtures/?event=${gameweek}`);
}

export function getElementSummary(playerId) {
  return fplFetch(`/element-summary/${playerId}/`);
}
