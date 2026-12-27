/*
 * Copyright 2026 Evan Smalley.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 */

/** One finished play-by-play event, as the scraper sends it. */
export type SaveEvent = {
  team_id: string | null;
  player_id: string | null;
  action: string;
  current_period: string;
  clock: string;
  description: string;
  away_score: number | null;
  home_score: number | null;
  score_difference: number | null;
  shot_made: number;
  order: number;
  shooter_player_id?: string;
  assist_player_id?: string;
  offensive_rebound_player_id?: string;
  defensive_rebound_player_id?: string;
  block_player_id?: string;
};

/** What one team did during a stint, named like the box score. The other team's are on the mirror row. */
export type Counts = {
  field_goal: number;
  field_goal_attempts: number;
  three_point_field_goal: number;
  three_point_field_goal_attempts: number;
  free_throw_attempts: number;
  offensive_rebounds: number;
  defensive_rebounds: number;
  turnovers: number;
  assists: number;
};

/**
 * One team's side of a stint: continuous game time with the same ten players on the floor, within
 * one period and on one side of garbage time. The ids and links are assigned by saveGame.
 */
export type SaveStint = Counts & {
  team_id: string;
  /** The live feed's label: 1ST, 2ND, OT, 2OT. */
  period: string;
  /** MM:SS left in the period. */
  start_clock: string;
  end_clock: string;
  /** Game time since tip-off, across periods. */
  start_seconds: number;
  end_seconds: number;
  lineup_key: string;
  player_id_1: string;
  player_id_2: string;
  player_id_3: string;
  player_id_4: string;
  player_id_5: string;
  garbage_time: number;
  possessions: number;
  opponent_possessions: number;
  points: number;
  opponent_points: number;
};

export type SaveStatus = {
  team_id: string;
  version: number;
  complete: number;
  score_matched: number;
  seconds_expected: number;
  seconds_five: number;
  inferred_players: number;
  unmatched_players: number;
  deviations: number;
};

export type saveGameArguments = {
  game_id: string;
  organization_id: string;
  division_id: string;
  season: number;
  /** Left out when the game is recomputed from rows already stored. */
  events?: SaveEvent[];
  /** Both teams' stints, or none: each one needs its mirror. */
  stints?: SaveStint[];
  statuses: SaveStatus[];
  /** basketball_player_boxscore_id -> plus/minus, only when both teams came out clean. */
  plus_minus?: {[basketball_player_boxscore_id: string]: number};
};

export type saveGameResults = { error: string } | {
  events: number;
  stints: number;
  statuses: number;
  plus_minus: number;
};

/** A stored stint, with the ids and links saveGame assigned. */
export type Stint = SaveStint & {
  game_stint_id: string;
  /** The same team's previous stint; null for its first. */
  parent_game_stint_id: string | null;
  /** The other team's row for the same stretch. */
  opponent_game_stint_id: string;
  game_id: string;
};

export type Status = SaveStatus & {
  game_stint_status_id: string;
  game_id: string;
  date_of_entry: string;
};

export type Player = {
  player_id: string;
  team_id: string | null;
  first_name: string | null;
  last_name: string | null;
  slug: string | null;
  /** From the box score, to check against the stints. */
  minutes_played: number | null;
};

export type readGameArguments = {
  organization_id: string;
  game_id: string;
};

export type readGameResults = { error: string } | {
  /** Sorted by team, then start_seconds. */
  stints: Stint[];
  statuses: Status[];
  players: {[player_id: string]: Player};
};
