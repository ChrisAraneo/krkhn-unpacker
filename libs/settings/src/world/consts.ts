/**
 * The world object, which is what a save holds after its 16-byte header.  The
 * regions tile it exactly -- there is no unused gap -- and every coordinate is
 * x-major, as in the map files.
 */
export const WORLD_SIZE = 0x8f29e;

export const CELLS_OFFSET = 0x00000;
export const CELL_SIZE = 0x0e;
export const CELL_STRIDE = 0x578;
export const CELL_LIMIT = 100;
export const CELL_LAYER_COUNT = 3;

export const WIDTH_OFFSET = 0x222e0;
export const HEIGHT_OFFSET = 0x222e4;
export const VIEW_X_OFFSET = 0x222e8;
export const VIEW_Y_OFFSET = 0x222ec;
export const SEASON_OFFSET = 0x222f0;
export const MISSION_OFFSET = 0x222f1;
export const MISSION_FLAG_OFFSET = 0x222f5;
export const TURN_OFFSET = 0x222f6;

export const PLAYERS_OFFSET = 0x222f8;
export const PLAYER_SIZE = 0x58f;
export const PLAYER_COUNT = 5;

export const PLAYER_ACTIVE_OFFSET = 0x000;
export const PLAYER_NAME_OFFSET = 0x004;
export const PLAYER_NAME_SIZE = 11;
export const PLAYER_VIEW_X_OFFSET = 0x00f;
export const PLAYER_VIEW_Y_OFFSET = 0x013;
export const PLAYER_MINIMAP_OFFSET = 0x017;
export const PLAYER_HUMAN_OFFSET = 0x01b;
export const PLAYER_INTELLIGENCE_OFFSET = 0x01f;
export const PLAYER_SHOW_EVENTS_OFFSET = 0x023;
export const PLAYER_CHRISTIAN_OFFSET = 0x027;
export const PLAYER_MAIN_CASTLE_OFFSET = 0x02b;
export const PLAYER_TECH_LEVEL_OFFSET = 0x02f;
export const PLAYER_TECH_SEEN_OFFSET = 0x030;
export const PLAYER_BATTLE_ACTED_OFFSET = 0x031;
export const PLAYER_BATTLE_IDLE_OFFSET = 0x035;
export const PLAYER_VISIBLE_OFFSET = 0x039;
export const PLAYER_VISIBLE_SIZE = 0x514;
export const PLAYER_VISIBLE_STRIDE = 13;
export const PLAYER_PRISONERS_OFFSET = 0x54d;
export const PRISONER_SIZE = 6;
export const PRISONER_COUNT = 10;
export const PRISONER_TYPE_OFFSET = 0x00;
export const PRISONER_OWNER_OFFSET = 0x01;
export const PRISONER_X_OFFSET = 0x02;
export const PRISONER_Y_OFFSET = 0x04;
export const PLAYER_BATTLE_SCORE_OFFSET = 0x589;
export const PLAYER_QUEEN_MOOD_OFFSET = 0x58b;
export const PLAYER_QUEEN_PORTRAIT_OFFSET = 0x58c;
export const PLAYER_QUEEN_NEXT_TURN_OFFSET = 0x58d;

export const CURRENT_PLAYER_OFFSET = 0x23ec3;
export const VIEW_PLAYER_OFFSET = 0x23ec7;
export const OPTIONS_OFFSET = 0x23ecb;

/**
 * The unit and building records are carried through as the bytes they are: they
 * are documented elsewhere and this library does not decode them, so a save
 * round trip keeps them exactly rather than rebuilding them.
 */
export const UNITS_OFFSET = 0x23ee6;
export const UNIT_SIZE = 0x2d5;
export const UNIT_COUNT = 500;
export const BUILDINGS_OFFSET = 0x7c6ea;
export const BUILDING_SIZE = 0x1d3;
export const BUILDING_COUNT = 100;

export const OCCUPANCY_OFFSET = 0x87d56;
export const OCCUPANCY_STRIDE = 200;
export const OCCUPANCY_BUILDING_FLAG = 0x8000;

export const TRAP_KNOWN_OFFSET = 0x8cb76;
export const TRAP_KNOWN_STRIDE = 100;

export const PORT_OFFSET = 0x8f286;
export const PORT_X_OFFSET = 0x00;
export const PORT_Y_OFFSET = 0x04;
export const PORT_ARRIVAL_OFFSET = 0x08;
export const PORT_EXISTS_OFFSET = 0x0c;
export const PORT_SUPPLY_OFFSET = 0x10;
export const PORT_SHIP_OFFSET = 0x14;

export const NO_MISSION = -1;
export const NO_CASTLE = -1;
export const NO_PRISONER = -1;
export const NO_OCCUPANT = -1;
