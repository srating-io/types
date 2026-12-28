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

/** One player's season with one team. Scores are points per 100 possessions. */
export type SavePlayer = {
  team_id: string;
  player_id: string;
  games: number;
  possessions: number;
  /** What the box score alone says, against the average D1 player. */
  box_rating: number;
  /** The same after the lineup results. */
  rating: number;
  /** `rating` against the team's average. */
  impact: number;
};

export type saveTeamsArguments = {
  organization_id: string;
  division_id: string;
  season: number;
  version: number;
  /** YYYY-MM-DD, the newest game in the fit. */
  last_game_date: string;
  /** Every player of each team sent: a team's active rows not in here are deleted. */
  players: SavePlayer[];
};

export type saveTeamsResults = { error: string } | { saved: number };
