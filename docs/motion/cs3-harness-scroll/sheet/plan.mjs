// The plan: what happens at each stop and which words go with it. Words are copied from the canvas's own (words.json), never written here.
import { readFileSync } from "node:fs"; import { join, dirname } from "node:path"; import { fileURLToPath } from "node:url";
const W = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "../../cs3-anatomy-manim/place/words.json"), "utf8")), P = Object.fromEntries(W.parts.map((p) => [p.key, p]));
const list = ([t, a]) => [t, ...a].join("\n"), DOES = { net: "The net catches a half finished screen.", cycle: "The turntable brings my review to the front.", clip: "The papers clip together.", tools: "The tools lift out of the box.", book: "A page turns.", baton: "The conductor brings in the three stands.", gate: "The barrier lifts for a screen.", car: "The car drives past three flags.", stamp: "The stamp comes down on one of three options.", dials: "The bars and dials move." };
const PIC = { net: "The room lies flat. A session stops, its work is saved and the next one finishes the screen.", clip: "The room lies flat. The brief, the sources and the rules join into one job.", tools: "The room lies flat. A colour and a size run from the design file to a screen.", book: "The room lies flat. Decisions stack up and a new session reads down them.", baton: "The room lies flat. The work splits between three agents and comes back as one screen.", car: "The room lies flat. A new rule runs against past corrections before it goes in.", dials: "The room lies flat. Each sprint adds a line, and one line starts the next change." };
const arrive = (k) => ({ img: k + "-0", does: "The camera goes into the room. " + DOES[k], h: "", b: "", move: 4 });
// every room gets the same full trip. Seven of them only have their one line so far, so it stands in until their words are written
const part = (k, does, h, b, more = [], todo = false) => ({ key: k, name: P[k].name, nick: P[k].eyebrow, room: true, todo, beats: [arrive(k), { img: k + "-1", does, h, b, move: 3.5 }, ...more.map(([d, h, b], i) => ({ img: `${k}-${i + 2}`, does: d, h, b, move: 1, close: true }))] });
const waiting = (k) => part(k, PIC[k] + " Then the words come in.", P[k].line, "", [], true), written = (k, does, more) => part(k, does, P[k].headline, P[k].body.join("\n\n"), more);
const G = P.gate.items, C = P.cycle.items, S = P.stamp.lists;
export const STOPS = [
  { key: "open", name: "The opening", tag: W.intro.eyebrow, nick: "", beats: [{ img: "open-0", does: "The board is flat, seen from above. The words are already there.", h: W.intro.headline, b: W.intro.body[0], move: 1 }, { img: "open-1", does: "The board tips up. Work goes round the ten rooms and the screen in the middle turns green.", h: "", b: W.intro.body[1], move: 5 }] },
  waiting("net"),
  written("cycle", "The room lies flat into the loop: brief, build, critique, my review. Then the words come in.", [["Everything dims except the critique.", C[0][0], C[0][1]], ["The light moves to my review.", C[1][0], C[1][1]]]),
  waiting("clip"), waiting("tools"), waiting("book"), waiting("baton"),
  written("gate", "The room lies flat. The check finds a button that isn’t ours, it gets replaced and the screen moves on.", [["Everything dims except the three checks.", G[0][0], G[0][1]], ["A fourth check joins the three. This one needs drawing.", G[1][0], G[1][1]]]),
  waiting("car"),
  written("stamp", "The room lies flat. A question goes to past work, the design file or taste, and taste comes to me.", [["Everything dims except the question of taste.", S[0][0], S[0][1].join("\n")], ["The light moves to past work and the design file.", S[1][0], S[1][1].join("\n")]]),
  waiting("dials"),
  { key: "end", name: W.loop.eyebrow, nick: "", beats: [{ img: "end-0", does: "The camera pulls out to the whole board and stays there.", h: W.loop.headline, b: W.loop.body.join("\n\n"), move: 3 }] },
];
export const WORDS = W;
