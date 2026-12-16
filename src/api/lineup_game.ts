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

export type SaveStint = {
  team_id: string;
  player_id: string;
  period: string;
  start: string;
  stop: string;
};

export type SaveLineup = {
  team_id: string;
  opponent_team_id: string;
  lineup_key: string;
  garbage: number;
  player_id_1: string;
  player_id_2: string;
  player_id_3: string;
  player_id_4: string;
  player_id_5: string;
  seconds: number;
  possessions: number;
  opponent_possessions: number;
  points: number;
  opponent_points: number;
};

export type SaveStatus = {
  team_id: string;
  version: number;
  seconds_expected: number;
  seconds_five: number;
  score_matched: number;
  inferred_players: number;
  unmatched_players: number;
  deviations: number;
  possessions: number;
  is_complete: number;
};

export type saveGameArguments = {
  game_id: string;
  organization_id: string;
  division_id: string;
  season: number;
  start_date?: string | null;
  /** Left out when the game is recomputed from rows already stored. */
  events?: SaveEvent[];
  stints?: SaveStint[];
  lineups?: SaveLineup[];
  statuses: SaveStatus[];
  /** basketball_player_boxscore_id -> plus/minus, only when both teams came out clean. */
  plus_minus?: {[basketball_player_boxscore_id: string]: number};
};

export type saveGameResults = { error: string } | {
  events: number;
  stints: number;
  lineups: number;
  statuses: number;
  plus_minus: number;
};
