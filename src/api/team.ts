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
import { Counts } from "./game_stint.ts";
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

export type ScoutGame = {
  game_id: string;
  slug: string | null;
  start_date: string;
  opponent_team_id: string | null;
  /** The opponent's current rank, not its rank on the day. */
  opponent_rank: number | null;
  site: 'home' | 'away' | 'neutral';
  points: number | null;
  opponent_points: number | null;
};

/**
 * A stat line that splits a team's wins from its losses, read from its game box scores:
 * wins-losses when the metric is at or past the threshold, other_wins-other_losses otherwise.
 * `below` flips it for metrics where less is the winning side, such as turnovers.
 */
export type ScoutKey = {
  metric: string;
  threshold: number;
  below: boolean;
  wins: number;
  losses: number;
  other_wins: number;
  other_losses: number;
};

/** A team's games against opponents ranked near the other team, beside its whole season. */
export type ScoutSimilar = {
  rank_from: number;
  rank_to: number;
  wins: number;
  losses: number;
  /** Per-game averages over these games: four factors, possessions and points per possession. */
  factors: ScoutMetrics;
  /** The same averages over every final game. */
  season: ScoutMetrics;
  games: ScoutGame[];
};

export type ScoutRotationPlayer = {
  player_id: string;
  slug: string | null;
  first_name: string | null;
  last_name: string | null;
  games: number;
  /** Per game played this season. */
  mpg: number;
  ppg: number;
  /** Over the team's last three games, a game missed counting as zero. */
  mpg_last3: number;
  ppg_last3: number;
  played_last: boolean;
  /** The player's current rank this season, out of rank_max, as every player table shows it. */
  rank: number | null;
  rank_max: number | null;
};

export type ScoutRotation = {
  games: number;
  last_game_date: string | null;
  /** Players averaging 10 or more minutes, this season and over the last three games. */
  depth_season: number;
  depth_last3: number;
  /** Players at 5 or more minutes either way, most minutes first, up to twelve. */
  players: ScoutRotationPlayer[];
};

export type TeamScout = {
  team_id: string;
  rank: number | null;
  /** Ranked across the league; the edges between the two teams are read from these. */
  metrics: ScoutMetrics;
  /** Up to three, strongest first; empty until there are enough wins and losses to split. */
  keys: ScoutKey[];
  /** Against opponents ranked near the other team in the report; null with too few such games. */
  similar: ScoutSimilar | null;
  rotation: ScoutRotation;
};

export type getScoutingReportResults = { error: string } | {
  scouts: {[team_id: string]: TeamScout};
  /** The averages of every metric across the league, for the same ids as ScoutMetrics. */
  league: ScoutMetrics;
  /** How many teams were ranked, so a rank can be read against it. */
  number_of_teams: number;
  /** The scouted teams and every opponent they have played. */
  teams: Teams;
};

/**
 * sRating quadrants: the NCAA's quadrant cutoffs by site, applied to srating.io's own rank of the
 * opponent rather than the NET. 1 is the hardest; null when the opponent is unranked (not D1).
 */
export type Quad = 1 | 2 | 3 | 4;

export type QuadRecord = {[quad in Quad]: { wins: number; losses: number }};

export type ResumeGame = {
  opponent_team_id: string | null;
  site: 'home' | 'away' | 'neutral';
  /** The opponent's current sRating rank, not its rank on the day. */
  opponent_rank: number | null;
  quad: Quad | null;
};

export type getResumeArguments = {
  organization_id: string;
  division_id: string;
  team_id: string;
  season: number;
}

export type getResumeResults = { error: string } | {
  /** Every game this season, scheduled ones included. */
  games: {[game_id: string]: ResumeGame};
  /** Final games only. */
  record: QuadRecord;
  rank: number | null;
  number_of_teams: number;
};

/** What the schedule planner needs to know about a possible opponent. */
export type PlannerTeam = {
  name: string;
  slug: string | null;
  conference_id: string | null;
  /** Current sRating rank, standing in for next season's. */
  rank: number;
  /** Home venue, null when it is unknown. */
  lat: number | null;
  long: number | null;
  /** Days already taken by an announced game in the planned season, YYYY-MM-DD. */
  dates: string[];
};

export type getPlannerArguments = {
  organization_id: string;
  division_id: string;
  team_id: string;
  /** The current season; the plan is for the one after it. */
  season: number;
}

export type getPlannerResults = { error: string } | {
  planned_season: number;
  /** Every ranked team in the division, this one included. */
  teams: {[team_id: string]: PlannerTeam};
  /** The highest opponent rank still in Q1, Q2 and Q3, by site. */
  quad_cutoffs: {[site in ResumeGame['site']]: [number, number, number]};
  /** This season's non-conference games by quadrant, scheduled ones included. */
  current: {[quad in Quad]: number};
  /** More days than this between games and the team went home in between. */
  days_to_go_home: number;
};

/** A game behind the lineup rows, with what the filters need. */
export type LineupGameInfo = {
  start_date: string;
  opponent_team_id: string | null;
  site: 'home' | 'away' | 'neutral';
  /** The opponent's current sRating rank. */
  opponent_rank: number | null;
  quad: Quad | null;
};

/** One continuous stretch of a game with the same ten players on the floor, from this team's side. */
export type LineupStint = {
  game_id: string;
  period: string;
  /** Game time since tip-off, across periods. */
  start_seconds: number;
  end_seconds: number;
  /** This team's five, sorted, so the same five always read the same. */
  player_ids: string[];
  /** 1 for garbage time: the 2nd half or overtime, up 25+ with 10:00 left, 20+ with 5:00, 15+ with 2:00. */
  garbage_time: number;
  possessions: number;
  opponent_possessions: number;
  points: number;
  opponent_points: number;
  /** All 0 until the game is rebuilt at lineups.py version 4, so divide with care. */
  counts: Counts;
  opponent_counts: Counts;
};

export type LineupPlayer = {
  player_id: string;
  first_name: string | null;
  last_name: string | null;
  slug: string | null;
  rank: number | null;
  rank_max: number | null;
  /** Season impact in points per 100 possessions against the team's average, see PlayerImpact. Null until fit. */
  impact: number | null;
};

export type getLineupsArguments = {
  organization_id: string;
  division_id: string;
  team_id: string;
  season: number;
}

export type getLineupsResults = { error: string } | {
  team_id: string;
  season: number;
  /** Only the games whose lineups came out clean for this team. */
  games: {[game_id: string]: LineupGameInfo};
  stints: LineupStint[];
  players: {[player_id: string]: LineupPlayer};
  coverage: {
    /** Games used. */
    complete: number;
    /** Final games played. */
    played: number;
  };
};
