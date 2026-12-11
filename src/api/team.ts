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

export type getScoutingReportArguments = {
  organization_id: string;
  division_id: string;
  season: number;
  /** One or two teams, usually the two sides of a game. */
  team_ids: string[];
}

/**
 * Metrics derived from a team's current stats, each with its national rank as `<id>_rank`: four
 * factors (efg, tov_pct, orb_pct, ftr and the opponent side), style and point shares, and the
 * stored ratings. Ranks are 1 for the best, or for the most when a metric has no better side.
 */
export type ScoutMetrics = {[metric: string]: number | null};

export type ScoutPlayer = {
  player_id: string;
  slug: string | null;
  first_name: string | null;
  last_name: string | null;
  position: string | null;
  height: string | null;
  class_year: string | null;
  number: string | null;
  games: number | null;
  minutes_per_game: number | null;
  points_per_game: number | null;
  usage_percentage: number | null;
  true_shooting_percentage: number | null;
  effective_field_goal_percentage: number | null;
  three_point_field_goal_attempts_per_game: number | null;
  three_point_field_goal_percentage: number | null;
  offensive_rebound_percentage: number | null;
  defensive_rebound_percentage: number | null;
  assist_percentage: number | null;
  turnover_percentage: number | null;
};

export type ScoutGame = {
  game_id: string;
  slug: string | null;
  start_date: string;
  opponent_team_id: string | null;
  site: 'home' | 'away' | 'neutral';
  points: number | null;
  opponent_points: number | null;
};

export type TeamScout = {
  team_id: string;
  rank: number | null;
  elo_rank: number | null;
  net_rank: number | null;
  kenpom_rank: number | null;
  ap_rank: number | null;
  metrics: ScoutMetrics;
  /** Years of college experience, weighted by minutes: freshmen 0 through seniors 3, grads 4. */
  experience: number | null;
  /** Share of this season's minutes played by players who were on the team last season, 0 to 1. */
  continuity: number | null;
  /** Up to ten, by minutes played. */
  players: ScoutPlayer[];
  /** The last ten final games, newest first. */
  recent: ScoutGame[];
};

export type getScoutingReportResults = { error: string } | {
  scouts: {[team_id: string]: TeamScout};
  /** The averages of every metric across the league, for the same ids as ScoutMetrics. */
  league: ScoutMetrics;
  /** How many teams were ranked, so a rank can be read against it. */
  number_of_teams: number;
  /** The scouted teams and every opponent in their recent games. */
  teams: Teams;
};
