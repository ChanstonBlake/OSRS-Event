// ============================================================
//  GIELINOR GAUNTLET – EDIT THIS FILE TO CUSTOMISE YOUR EVENT
// ============================================================

// ---- General settings ----
const CFG = {
  key: 'gauntlet-2026-v1',          // Saved-progress key. Change it to start a fresh event.
  teams: ['Dragons', 'Wizards', 'Rangers'], // Starting team names (2-4 teams supported)
  skips: 2,                         // Skips each team starts with
  skipCost: 2,                      // Points lost per skip
  firstBonus: 1.5,                  // Multiplier for the first team to beat a challenge
  spotMult: 1.5,                    // Multiplier for the weekly spotlight categories
  week1Days: 7,                     // Days 1..this number count as week 1
  spot1: ['B'],                     // Spotlight categories in week 1
  spot2: ['D', 'G']                 // Spotlight categories in week 2
};

// ---- Categories (the letter is used in the challenge list below) ----
const CATN = { B: 'Boss Challenge', D: 'RNG Drop', G: 'Gear Challenge' };

// ---- Points tiers: estimated hours shown on the card, and roll weight (higher = rolled more often) ----
const HRS = { 1: '~5h', 3: '~6.5h', 5: '~8h', 10: '~10h' };
const W   = { 1: 4,     3: 3,       5: 2,     10: 1 };

// ---- Challenge pool: [points, category, 'description', ['Wiki page title', ...]] ----
// The wiki titles (up to 3) are used to fetch pictures from the OSRS Wiki when the challenge is rolled.
// Use the exact page title, e.g. "Nex", "Elder maul", "Phosani's Nightmare". Use [] for no picture.
// Points must be one of the tiers above (1, 3, 5, 10). Add, remove or reword freely.
// Do NOT reorder or delete challenges once the event has started (progress is saved by position).
const POOL = [
// 1 pt
[1,'B','Complete a ToB run with a team of 3 or fewer',["Theatre of Blood"]],
[1,'B','Complete a solo ToA at 300+ invocation',["Tombs of Amascut"]],
[1,'B','Complete Fortis Colosseum with a single weapon only',["Sol Heredit"]],
[1,'B','Kill Phosani’s Nightmare without dying',["Phosani's Nightmare"]],
[1,'B','Complete a Corrupted Gauntlet in under 10 minutes',["Corrupted Hunllef"]],
[1,'B','Complete a solo Chambers of Xeric',["Chambers of Xeric"]],
[1,'B','Kill Nex with no team deaths',["Nex"]],
[1,'B','Complete a Doom of Mokhaiotl delve past level 8',["Doom of Mokhaiotl"]],
[1,'D','Receive an Inquisitor’s armour piece',["Inquisitor's great helm", "Inquisitor's hauberk", "Inquisitor's plateskirt"]],
[1,'D','Receive a Zenyte shard from a boss',["Zenyte shard"]],
// 3 pts
[3,'B','Complete a CoX Challenge Mode with a team of 3 or fewer',["Chambers of Xeric"]],
[3,'B','Complete a ToA at 500+ invocation with a team of 3 or fewer',["Tombs of Amascut"]],
[3,'B','Complete a Theatre of Blood Hard Mode run',["Theatre of Blood"]],
[3,'B','Defeat Sol Heredit wearing no body armour',["Sol Heredit"]],
[3,'B','Complete a Corrupted Gauntlet in under 8 minutes',["Corrupted Hunllef"]],
[3,'B','Kill Nex with a team of 3 or fewer',["Nex"]],
[3,'D','Receive a Justiciar piece or Avernic defender hilt',["Justiciar faceguard", "Avernic defender hilt"]],
[3,'D','Receive Dinh’s bulwark or Dragon hunter crossbow',["Dinh's bulwark", "Dragon hunter crossbow"]],
[3,'D','Receive an Ancestral robe piece',["Ancestral robe top", "Ancestral hat"]],
[3,'G','Kill Phosani’s Nightmare with only a Crystal halberd',["Phosani's Nightmare", "Crystal halberd"]],
// 5 pts
[5,'B','Complete a ToB Hard Mode run with a team of 3 or fewer',["Theatre of Blood"]],
[5,'B','Complete a CoX Challenge Mode with no deaths',["Chambers of Xeric"]],
[5,'B','Complete a solo Chambers of Xeric Challenge Mode',["Chambers of Xeric"]],
[5,'B','Kill Nex solo',["Nex"]],
[5,'D','Receive any Nex unique',["Torva full helm", "Zaryte vambraces", "Nihil horn"]],
[5,'D','Receive any Doom of Mokhaiotl unique',["Doom of Mokhaiotl"]],
[5,'D','Receive any Colosseum unique',["Sol Heredit"]],
[5,'G','Complete a Chambers of Xeric in Rune armour only',["Chambers of Xeric", "Rune full helm"]],
[5,'G','Complete a ToA (150+) in Rune armour only',["Tombs of Amascut", "Rune platebody"]],
[5,'G','Defeat Sol Heredit with weapon and cape only',["Sol Heredit"]],
// 10 pts
[10,'B','Complete the Inferno',["TzKal-Zuk", "Infernal cape"]],
[10,'B','Complete a ToB Hard Mode with no team deaths',["Theatre of Blood"]],
[10,'B','Complete a ToA at 500+ invocation without dying',["Tombs of Amascut"]],
[10,'B','Complete a solo Theatre of Blood run',["Theatre of Blood"]],
[10,'D','Receive an Elder maul, Kodai insignia or Twisted buckler',["Elder maul", "Kodai insignia", "Twisted buckler"]],
[10,'D','Receive a Torva piece or Zaryte vambraces',["Torva full helm", "Zaryte vambraces"]],
[10,'G','Complete the Inferno without a Twisted bow or Blowpipe',["TzKal-Zuk", "Twisted bow"]],
[10,'G','Complete a CoX Challenge Mode in Rune armour only',["Chambers of Xeric", "Rune full helm"]]
];

// ---- 14-day plan (one entry per day; HTML allowed) ----
const PLAN = [
'Kick-off: teams revealed, everyone rolls their first challenge, 1 hr clan ToB mass',
'Gear showcase: share your weirdest setups',
'Doom of Mokhaiotl delve night',
'Nex and Phosani’s Nightmare mass',
'Mini quiz in Discord: wiki trivia, winner gets a free skip',
'Colosseum &amp; Inferno night: Sol Heredit and Jad practice',
'Midpoint recap: standings post and MVP shout-outs',
'WEEK 2 – Drops &amp; Gear spotlight begins',
'Hard boss mass: Doom, Nex and Colosseum',
'Raids night: ToB HM, CoX CM and ToA 500+ attempts',
'Inferno and Doom grind hour',
'Underdog Boost: lowest team gets one extra skip',
'Final push: 24h warning, post all screenshots',
'Finale at 23:59 game time: final claims, prizes, group photo at Grand Exchange'
];
