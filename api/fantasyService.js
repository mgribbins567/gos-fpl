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

export async function getBootstrapData() {
  const bootstrapRes = await fetch(
    "https://fantasy.premierleague.com/api/bootstrap-static/",
  );
  if (!bootstrapRes.ok) {
    throw new Error(
      `Failed to fetch bootstrap-static: ${bootstrapRes.status} ${(await bootstrapRes.text()).slice(0, 200)}`,
    );
  }
  return await bootstrapRes.json();
  // return testBootstrapData;
}

export async function getLiveData(gameweek) {
  // if (gameweek == 1) {
  //   return testLiveData1;
  // } else if (gameweek == 2) {
  //   return testLiveData2;
  // } else {
  //   return testLiveData3;
  // }
  const liveRes = await fetch(
    `https://fantasy.premierleague.com/api/event/${gameweek}/live/`,
  );
  if (!liveRes.ok) {
    throw new Error(
      `Failed to fetch live event ${gameweek}: ${liveRes.status} ${(await liveRes.text()).slice(0, 200)}`,
    );
  }
  return await liveRes.json();
}

export async function getFixtures(gameweek) {
  const res = await fetch(
    `https://fantasy.premierleague.com/api/fixtures/?event=${gameweek}`,
  );
  if (!res.ok) {
    throw new Error(
      `Failed to fetch fixtures for gameweek ${gameweek}: ${res.status}`,
    );
  }
  return res.json();
  // return fixturesData;
}

export async function getElementSummary(playerId) {
  const res = await fetch(
    `https://fantasy.premierleague.com/api/element-summary/${playerId}/`,
  );
  if (!res.ok) {
    throw new Error(
      `Failed to fetch element-summary ${playerId}: ${res.status}`,
    );
  }
  return res.json();
}
