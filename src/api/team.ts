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

import { getGamesResults, TeamTravel } from "./game.ts";
import {
  Locations,
  Team,
  Teams,
} from '../general.ts';

export type loadTeamArguments = {
  organization_id: string;
  division_id: string;
  team_id: string;
  season: number;
}

export type loadTeamResults = Team & {
  conference_id?: string;
  stats?: {
    statistic_ranking_id: string;
    rank: number;
    elo_rank: number;
    wins: number;
    losses: number;
    kenpom_rank?: number;
    srs_rank?: number;
    ap_rank?: number;
    coaches_rank?: number;
    net_rank?: number;
  }
}

export type getScheduleArguments = {
  organization_id: string;
  division_id: string;
  team_id: string;
  season: number;
}

export type getScheduleResults = getGamesResults;

export type getTravelArguments = {
  organization_id: string;
  division_id: string;
  team_id: string;
  season: number;
}

export type getTravelResults = { error: string } | {
  /**
   * The whole season, played and scheduled games plus the inferred trips home. No leg is current,
   * and rest_days counts from the last final game to reference_date.
   */
  travel: TeamTravel;
  /** Today in Eastern time, YYYY-MM-DD; each leg's days_before counts back from it. */
  reference_date: string;
  /** Only the venues the trips touch. */
  locations: Locations;
  /** The team and every opponent on the schedule. */
  teams: Teams;
};
