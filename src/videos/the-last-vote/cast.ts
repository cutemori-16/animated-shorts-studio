/**
 * The Last Vote — story-specific cast configuration.
 *
 * These are fictional observer/composite characters, not real participants.
 * The renderer and original Bridge cast are imported read-only; all wardrobe
 * objects below are fresh story-local values.
 */
import { townsfolk } from "./engine/toon";
import type { Expr, Outfit } from "./engine/toon";

export type LastVoteRole = "citizen" | "journalist" | "staff" | "observer" | "senator";

export type LastVoteCharacter = {
  id: string;
  name: string;
  role: LastVoteRole;
  /** Existing painted stickman source variation used only as a visual base. */
  sourceVariant: number;
  /** Story-local outfit; never written back to the shared Bridge cast. */
  outfit: Outfit;
  /** Relative actor scale. Keep modest so the original stickman silhouette survives. */
  heightScale: number;
  defaultExpression: Expr;
  description: string;
};

const citizenBase = (variant: number, jacket: string, pants: string, boots = "#29232d"): Outfit => ({
  ...townsfolk(variant),
  jacket,
  pants,
  boots,
  hat: null,
  cap: undefined,
  dress: undefined,
  belt: null,
  buttons: undefined,
  rifle: false,
  moustache: undefined,
});

const staffBase = (variant: number, jacket: string): Outfit => ({
  ...citizenBase(variant, jacket, "#343744", "#24232a"),
  buttons: "#d8c9a8",
});


const senatorBarong = (variant: number, color: string): Outfit => ({
  ...citizenBase(variant, color, "#34343b", "#27252a"),
  hat: null,
  cap: undefined,
  dress: undefined,
  buttons: "#d8c9a8",
  belt: null,
  moustache: undefined,
});

const senatorSuit = (variant: number, jacket: string, shirt: string): Outfit => ({
  ...citizenBase(variant, jacket, "#252a34", "#24232a"),
  buttons: shirt,
  hat: null,
  cap: undefined,
  dress: undefined,
  belt: null,
  moustache: undefined,
});

const senatorFilipiniana = (variant: number, bodice: string, skirt: string): Outfit => ({
  ...citizenBase(variant, bodice, skirt, "#302831"),
  hat: null,
  cap: undefined,
  dress: skirt,
  buttons: "#d7bd8b",
  belt: null,
  moustache: undefined,
});

export const LAST_VOTE_CAST: LastVoteCharacter[] = [
  {
    id: "CIT-01", name: "Juanito", role: "citizen", sourceVariant: 0,
    outfit: citizenBase(0, "#456b91", "#30394a"),
    heightScale: 0.92, defaultExpression: "neutral",
    description: "Young fictional student observer; simple blue shirt and dark trousers.",
  },
  {
    id: "CIT-02", name: "Maria", role: "citizen", sourceVariant: 1,
    outfit: citizenBase(1, "#d9d2c4", "#343747"),
    heightScale: 0.98, defaultExpression: "neutral",
    description: "Fictional working adult; cream top and dark lower garment.",
  },
  {
    id: "CIT-03", name: "Ramon", role: "citizen", sourceVariant: 2,
    outfit: citizenBase(2, "#68734d", "#3e4039", "#382b24"),
    heightScale: 1.02, defaultExpression: "stern",
    description: "Fictional farmer; muted olive top and practical trousers.",
  },
  {
    id: "CIT-04", name: "Liza", role: "citizen", sourceVariant: 3,
    outfit: citizenBase(3, "#a85d4d", "#393744"),
    heightScale: 0.97, defaultExpression: "neutral",
    description: "Fictional household worker; muted rust top and dark lower garment.",
  },
  {
    id: "CIT-05", name: "Pedro", role: "citizen", sourceVariant: 0,
    outfit: citizenBase(0, "#d2c7b2", "#34343a", "#3a302a"),
    heightScale: 0.95, defaultExpression: "relief",
    description: "Fictional senior citizen; neutral clothing and understated styling.",
  },
  {
    id: "JRN-01", name: "Alex", role: "journalist", sourceVariant: 1,
    outfit: citizenBase(1, "#34465e", "#252d3c"),
    heightScale: 1.04, defaultExpression: "stern",
    description: "Fictional field reporter; dark practical jacket, generic press ID added as a separate prop.",
  },
  {
    id: "JRN-02", name: "Diane", role: "journalist", sourceVariant: 2,
    outfit: citizenBase(2, "#46556a", "#303746"),
    heightScale: 1.00, defaultExpression: "neutral",
    description: "Fictional reporter; muted slate outfit, generic press ID added as a separate prop.",
  },
  {
    id: "STF-01", name: "Mr. Santos", role: "staff", sourceVariant: 3,
    outfit: staffBase(3, "#e4d8c4"),
    heightScale: 1.04, defaultExpression: "neutral",
    description: "Fictional formal staff composite; ivory barong-inspired color block, no insignia.",
  },
  {
    id: "STF-02", name: "Ms. Cruz", role: "staff", sourceVariant: 1,
    outfit: staffBase(1, "#718091"),
    heightScale: 0.99, defaultExpression: "neutral",
    description: "Fictional office staff composite; muted blue-gray office clothing, no insignia.",
  },
  {
    id: "OBS-01", name: "Rico", role: "observer", sourceVariant: 0,
    outfit: citizenBase(0, "#31515a", "#292d37"),
    heightScale: 1.00, defaultExpression: "neutral",
    description: "Recurring fictional civilian observer; deep teal signature top, no official role.",
  },
  {
    id: "SEN-01", name: "Senator Judge A", role: "senator", sourceVariant: 0,
    outfit: senatorBarong(0, "#e7dfcf"),
    heightScale: 1.04, defaultExpression: "stern",
    description: "Fictional senator-judge composite in an ivory barong-inspired formal shirt and charcoal trousers; no real-person likeness or insignia.",
  },
  {
    id: "SEN-02", name: "Senator Judge B", role: "senator", sourceVariant: 2,
    outfit: senatorBarong(2, "#d9d0bc"),
    heightScale: 1.00, defaultExpression: "neutral",
    description: "Fictional senator-judge composite in a warm cream barong-inspired shirt and dark trousers; no real-person likeness or insignia.",
  },
  {
    id: "SEN-03", name: "Senator Judge C", role: "senator", sourceVariant: 1,
    outfit: senatorSuit(1, "#303b4b", "#e9e2d5"),
    heightScale: 1.06, defaultExpression: "stern",
    description: "Fictional senator-judge composite in a navy business suit and light formal shirt; no real-person likeness or insignia.",
  },
  {
    id: "SEN-04", name: "Senator Judge D", role: "senator", sourceVariant: 3,
    outfit: senatorFilipiniana(3, "#6c3545", "#49313b"),
    heightScale: 0.99, defaultExpression: "neutral",
    description: "Fictional senator-judge composite in a burgundy Filipiniana-inspired formal ensemble; no real-person likeness or insignia.",
  },
  {
    id: "SEN-05", name: "Senator Judge E", role: "senator", sourceVariant: 0,
    outfit: senatorBarong(0, "#c9bda7"),
    heightScale: 1.02, defaultExpression: "stern",
    description: "Fictional senator-judge composite in a muted beige barong-inspired shirt and dark trousers; no real-person likeness or insignia.",
  },
  {
    id: "SEN-06", name: "Senator Judge F", role: "senator", sourceVariant: 2,
    outfit: senatorFilipiniana(2, "#354b61", "#344354"),
    heightScale: 1.00, defaultExpression: "neutral",
    description: "Fictional senator-judge composite in a deep-blue Filipiniana-inspired formal ensemble; no real-person likeness or insignia.",
  },
];

export const LAST_VOTE_CAST_BY_ID = Object.fromEntries(
  LAST_VOTE_CAST.map((character) => [character.id, character]),
) as Record<string, LastVoteCharacter>;
