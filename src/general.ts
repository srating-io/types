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

export interface Organization {
  organization_id: string;
  code: string;
  name: string;
  guid: string;
  inactive: number;
  deleted: number;
}

export type Organizations = {[organization_id: string]: Organization};

export interface Division {
  division_id: string;
  code: string;
  name: string;
  guid: string;
  inactive: number;
  deleted: number;
}

export type Divisions = {[division_id: string]: Division};

export interface Terminology {
  terminology_id: string;
  code: string;
  name: string;
  description: string;
  type: string;
  guid: string;
  inactive: number;
  deleted: number;
}

export type Terminologies = {[terminology_id: string]: Terminology};

/**
 * A slug an entity used to answer to. A slug is immutable once assigned, so this only fills up
 * from a game whose start_date moved and from a manual rename -- and a hit here is a 301, never a
 * render.
 */
export interface SlugRedirect {
  slug_redirect_id: string;
  type: 'team' | 'player' | 'coach' | 'conference' | 'game';
  /**
   * Set for a game, null otherwise, matching how the slug itself is scoped.
   */
  organization_id: string | null;
  slug: string;
  entity_id: string;
  guid: string;
  deleted: number;
}

export type SlugRedirects = {[slug_redirect_id: string]: SlugRedirect};

export interface Conference {
  conference_id: string;
  parent_conference_id: string;
  code: string;
  name: string;
  slug: string;
  guid: string;
  inactive: number;
  deleted: number;
}

export type Conferences = {[conference_id: string]: Conference};

export interface Team {
  team_id: string;
  char6: string;
  /** curated abbreviation the gui prints verbatim (PUR, NU), null when there is none */
  code: string | null;
  name: string;
  /** short display name (Purdue, Arizona St.); replaces alt_name */
  name_short: string | null;
  slug: string;
  primary_color: string;
  secondary_color: string;
  guid: string;
  deleted: number;
  // not real columns on team -- commonly attached from a joined team_season_conference row
  conference_id?: string;
  division_id?: string;
}

export type Teams = {[team_id: string]: Team};

export interface TeamSeasonConference {
  team_season_conference_id: string;
  organization_id: string;
  team_id: string;
  season: number;
  conference_id: string;
  division_id: string;
  location_id: string | null;
  name: string;
  code: string;
  guid: string;
  deleted: number;
}

export type TeamSeasonConferences = {[team_season_conference_id: string]: TeamSeasonConference};


export interface ConferenceDivisionSeason {
  conference_division_season_id: string;
	organization_id: string;
	division_id: string;
	conference_id: string;
	season: number;
	guid: string;
  deleted: number;
}

export type ConferenceDivisionSeasons = {[conference_division_season_id: string]: ConferenceDivisionSeason};

export interface Prediction {
  prediction_id: string;
  organization_id: string;
  game_id: string;
  home_percentage: number;
  away_percentage: number;
  home_score: number;
  away_score: number;
  live: number;
  current: number;
  date_of_entry: string;
  guid: string;
  deleted: number;
}

export type Predictions = {[prediction_id: string]: Prediction};

/**
 * One game's outlook, resolved by whoever read the sources so a caller does not have to hold
 * Prediction and Odds and know which to prefer.
 *
 * It is deliberately split along the subscription line. The `win_probability_*` fields come from
 * Prediction, or the market when a sport has no projection, and both of those classes already null
 * their own columns for a caller without a subscription -- so these arrive null on their own, with
 * no gate here. The `elo_*` / `favored_*` fields come from Elo, which has no nullable columns, so
 * every caller gets to see which team the model likes even when the percentage is withheld.
 *
 * Null in `win_probability_home` therefore means "not available to you", never "even odds".
 */
export type GameOutlook = {
  /** 0 to 1, matching Prediction's rate-not-percent convention. Null without a subscription. */
  win_probability_home: number | null;
  win_probability_away: number | null;
  /** So the ui can call a market derived figure what it is rather than claiming a projection. */
  win_probability_source: 'projection' | 'market' | null;
  elo_home: number | null;
  elo_away: number | null;
  /** Resolved from elo, so the gui does not re-derive the favorite in two places. */
  favored_team_id: string | null;
  elo_gap: number | null;
}

export interface Game {
  game_id: string;
  organization_id: string;
  division_id: string;
  season: number;
  game_type_terminology_id: string | null;
  away_team_id: string;
  home_team_id: string;
  location_id: string | null;
  network: string;
  away_score: number | null;
  home_score: number | null;
  status: string;
  current_period: string;
  clock: string;
  clock_last_updated_at: string;
  start_date: string;
  start_datetime: string;
  start_timestamp: number;
  slug: string;
  updated_at: string;
  attendance: number;
  neutral_site: number;
  is_conf_game: number;
  boxscore: number;
  guid: string;
  deleted: number;
}

export type Games = {[game_id: string]: Game};

/** A venue. code is our own short code; the ESPN and NCAA venue ids are hidden columns. */
export interface Location {
  location_id: string;
  code: string | null;
  name: string | null;
  description: string | null;
  line_one: string | null;
  line_two: string | null;
  city: string | null;
  state: string | null;
  postal_code: string | null;
  country_code: string | null;
  lat: number;
  long: number;
  capacity: number | null;
  year_built: number | null;
  inactive: number;
  deleted: number;
}

export type Locations = {[location_id: string]: Location};

/** Google Maps loads made by the gui, one row per sku per Pacific date. */
export interface MapUsage {
  map_usage_id: string;
  sku: string;
  date: string;
  count: number;
  deleted: number;
}

export type MapUsages = {[map_usage_id: string]: MapUsage};

export interface Coach {
  coach_id: string;
  first_name: string;
  last_name: string;
  slug: string;
  guid: string;
  deleted: number;
}

export type Coaches = {[coach_id: string]: Coach};

export interface CoachTeamSeason {
  coach_team_season_id: string;
  organization_id: string;
  coach_id: string;
  team_id: string;
  season: number;
  start_date: string;
  end_date: string | null;
  guid: string;
  deleted: number
}

export type CoachTeamSeasons = {[coach_team_season_id: string]: CoachTeamSeason};

export interface CoachElo {
  coach_elo_id: string;
  organization_id: string;
  division_id: string;
  parent_coach_elo_id: string;
  coach_id: string;
  game_id: string;
  season: number;
  elo: number;
  current: number;
  date_of_entry: string;
  updated_at: string;
  deleted: number;
}

export type CoachElos = {[coach_elo_id: string]: CoachElo};

export interface Elo {
  elo_id: string;
  organization_id: string;
  division_id: string;
  parent_elo_id: string;
  team_id: string;
  game_id: string;
  season: number;
  elo: number;
  current: number;
  date_of_entry: string;
  updated_at: string;
  deleted: number;
}

export type Elos = {[elo_id: string]: Elo};


export interface PlayerElo {
  player_elo_id: string;
  organization_id: string;
  division_id: string;
  parent_player_elo_id: string;
  player_id: string;
  game_id: string;
  season: number;
  elo: number;
  current: number;
  date_of_entry: string;
  updated_at: string;
  deleted: number;
}

export type PlayerElos = {[player_elo_id: string]: PlayerElo};

export interface Player {
  player_id: string;
  first_name: string;
  last_name: string;
  slug: string;
  position: string;
  height: string;
  weight: string;
  number: string;
  hometown: string;
  college?: string;
  draft_year?: string;
  draft_round?: string;
  draft_number?: string;
  // not a real column on player -- copied from the current player_team_season row
  class_year?: string;
  guid: string;
  deleted: number;
}

export type Players = {[player_id: string]: Player};

export interface PlayerTeamSeason {
  player_team_season_id: string;
  organization_id: string;
  division_id: string;
  player_id: string;
  team_id: string;
  season: number;
  position: string;
  height: string;
  weight: string;
  number: string;
  class_year: string;
  start_date: string;
  end_date: string;
  guid: string;
  deleted: number;
}

export type PlayerTeamSeasons = {[player_team_season_id: string]: PlayerTeamSeason};

/**
 * A player on the NBA's official injury report for one game: the latest status, and once the game
 * starts, the one it tipped off with.
 */
export interface PlayerInjury {
  player_injury_id: string;
  organization_id: string;
  division_id: string;
  season: number;
  game_id: string;
  team_id: string;
  player_id: string;
  status: string;
  reason: string | null;
  date_of_entry: string;
  updated_at: string;
  deleted: number;
}

export type PlayerInjuries = {[player_injury_id: string]: PlayerInjury};

export interface GamePulse {
  game_pulse_id: string;
  game_id: string;
  odds_id: string;
  /** The live prediction as of this reading. Null on readings saved before live predictions. */
  prediction_id: string | null;
  away_score: number;
  home_score: number;
  current_period: string;
  clock: string;
  date_of_entry: string;
  deleted: number;
}

export type GamePulses = {[game_pulse_id: string]: GamePulse};

export interface GamePlayer {
  game_player_id: string;
  game_id: string;
  team_id: string;
  player_id: string;
  start: string;
  stop: string | null;
  period: string;
  date_of_entry: string;
  guid: string;
  deleted: number;
}

export type GamePlayers = {[game_player_id: string]: GamePlayer};

export interface Odds {
  odds_id: string;
  game_id: string;
  money_line_away: number;
  money_line_home: number;
  spread_away: number;
  spread_home: number;
  over: number;
  under: number;
  json_bookmakers: Bookmakers | null;
  date_of_entry: string;
  live: number;
  current: number;
  deleted: number;
}

export type Oddsz = {[odds_id: string]: Odds};

export interface Bookmaker {
  title: string;
  key: string;
  money_line_away: number;
  money_line_home: number;
  spread_away: number;
  spread_home: number;
  over: number;
  under: number;
}

export type Bookmakers = {[key: string]: Bookmaker};

export interface CoachStatisticRanking {
  coach_statistic_ranking_id: string;
  parent_coach_statistic_ranking_id: string;
  organization_id: string;
  division_id: string;
  coach_statistic_id: string;
  season: number;
  coach_id: string;
  rating: number;
  max: number;
  rank: number;
  rank_delta_one: number;
  rank_delta_seven: number;
  elo: number;
  games: number;
  wins: number;
  losses: number;
  confwins: number;
  conflosses: number;
  nonconfwins: number;
  nonconflosses: number;
  neutralwins: number;
  neutrallosses: number;
  homewins: number;
  homelosses: number;
  roadwins: number;
  roadlosses: number;
  elo_sos: number;
  win_percentage: number;
  conf_win_percentage: number;
  nonconf_win_percentage: number;
  home_win_percentage: number;
  road_win_percentage: number;
  neutral_win_percentage: number;
  elo_rank: number;
  wins_rank: number;
  losses_rank: number;
  confwins_rank: number;
  conflosses_rank: number;
  nonconfwins_rank: number;
  nonconflosses_rank: number;
  neutralwins_rank: number;
  neutrallosses_rank: number;
  homewins_rank: number;
  homelosses_rank: number;
  roadwins_rank: number;
  roadlosses_rank: number;
  elo_sos_rank: number;
  win_percentage_rank: number;
  conf_win_percentage_rank: number;
  nonconf_win_percentage_rank: number;
  home_win_percentage_rank: number;
  road_win_percentage_rank: number;
  neutral_win_percentage_rank: number;
  date_of_rank: string;
  updated_at: string;
  current: number;
  deleted: number;
}

export type CoachStatisticRankings = {[coach_statistic_ranking_id: string]: CoachStatisticRanking};


export interface RankingColumns {
  [key: string]: {
    id: string;
    numeric: boolean;
    label: string;
    tooltip: string;
    sort?: string;
    sticky?: boolean;
    disabled?: boolean;
  }
}

export interface BracketTeam {
  bracket_team_id: string;
  organization_id: string;
  division_id: string;
  season: number;
  team_id: string;
  region: string;
  round: number;
  seed: number;
  current: number;
  predicted: number;
  is_play_in: number;
  date_of_entry: string;
  guid: string;
  deleted: number;
}

export type BracketTeams = {[bracket_team_id: string]: BracketTeam};

export interface Boxscore {
  boxscore_id: string;
  organization_id: string;
  division_id: string;
  game_id: string;
  team_id: string;
  sport_boxscore_id: string;
  season: number;
  final: number;
  deleted: number;
}

export type Boxscores = {[boxscore_id: string]: Boxscore};

export interface PlayerBoxscore {
  player_boxscore_id: string;
  organization_id: string;
  division_id: string;
  game_id: string;
  team_id: string;
  player_id: string;
  sport_player_boxscore_id: string;
  season: number;
  final: number;
  deleted: number;
}

export type PlayerBoxscores = {[player_boxscore_id: string]: PlayerBoxscore};

export interface PlaybyPlay {
  play_by_play_id: string;
  organization_id: string;
  division_id: string;
  game_id: string;
  sport_play_by_play_id: string;
  /** 1 for rows from the finished play-by-play page, which replace the live rows once they exist. */
  final: number;
  deleted: number;
}

export type PlaybyPlays = {[play_by_play_id: string]: PlaybyPlay};

export interface StatisticRanking {
  statistic_ranking_id: string;
  organization_id: string;
  division_id: string;
  season: number;
  team_id: string;
  parent_statistic_ranking_id: string | null;
	last_game_id: string;
  sport_statistic_id: string;
  date_of_rank: string;
  updated_at: string;
  current: number;
  deleted: number;
}

export type StatisticRankings = {[statistic_ranking_id: string]: StatisticRanking};

export interface PlayerStatisticRanking {
  player_statistic_ranking_id: string;
  organization_id: string;
  division_id: string;
  season: number;
  team_id: string;
  player_id: string;
  player_team_season_id: string;
  parent_player_statistic_ranking_id: string | null;
  last_game_id: string;
  sport_player_statistic_id: string;
  date_of_rank: string;
  updated_at: string;
  current: number;
  career: number;
  career_active: number;
  deleted: number;
}

export type PlayerStatisticRankings = {[player_statistic_ranking_id: string]: PlayerStatisticRanking};

export interface ConferenceStatisticRanking {
  conference_statistic_ranking_id: string;
  organization_id: string;
  division_id: string;
  conference_id: string;
  season: number;
  parent_conference_statistic_ranking_id: string;
  sport_conference_statistic_id: string;
  date_of_rank: string;
  updated_at: string;
  current: number;
  deleted: number;
}

export type ConferenceStatisticRankings = {[conference_statistic_ranking_id: string]: ConferenceStatisticRanking};

export interface ConferencePlayerStatisticRanking {
  conference_player_statistic_ranking_id: string;
	organization_id: string;
	division_id: string;
	conference_id: string;
	season: number;
	sport_conference_player_statistic_id: string;
  date_of_rank: string;
	updated_at: string;
	current: number;
	deleted: number;   
}

export type ConferencePlayerStatisticRankings = {
  [conference_player_statistic_ranking_id: string]: ConferencePlayerStatisticRanking;
}

export interface LeagueStatisticRanking {
  league_statistic_ranking_id: string;
  organization_id: string;
  division_id: string;
  sport_league_statistic_id: string;
  season: number;
  date_of_rank: string;
  updated_at: string;
  current: number;
  deleted: number;
}

export type LeagueStatisticRankings = {[league_statistic_ranking_id: string]: LeagueStatisticRanking};

export interface LeaguePlayerStatisticRanking {
  league_player_statistic_ranking_id: string;
  organization_id: string;
  division_id: string;
  sport_league_player_statistic_id: string;
  season: number;
  date_of_rank: string;
  updated_at: string;
  current: number;
  deleted: number;
}

export type LeaguePlayerStatisticRankings = {[league_player_statistic_ranking_id: string]: LeaguePlayerStatisticRanking};