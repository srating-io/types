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

import {
  CoachStatisticRanking,
  Player,
  PlayerTeamSeason,
  Boxscore as BaseBoxscore,
  PlayerBoxscore as BasePlayerBoxscore,
  PlaybyPlay as BasePlaybyPlay,
  StatisticRanking as BaseStatisticRanking,
  PlayerStatisticRanking as BasePlayerStatisticRanking,
  ConferenceStatisticRanking as BaseConferenceStatisticRanking,
  ConferencePlayerStatisticRanking as BaseConferencePlayerStatisticRanking,
  LeagueStatisticRanking as BaseLeagueStatisticRanking,
  LeaguePlayerStatisticRanking as BaseLeaguePlayerStatisticRanking,
} from './general.ts';


export interface Boxscore extends BaseBoxscore {
  basketball_boxscore_id: string;
  minutes_played: number;
  field_goal: number;
  field_goal_attempts: number;
  field_goal_percentage: number;
  two_point_field_goal: number;
  two_point_field_goal_attempts: number;
  two_point_field_goal_percentage: number;
  three_point_field_goal: number;
  three_point_field_goal_attempts: number;
  three_point_field_goal_percentage: number;
  free_throws: number;
  free_throw_attempts: number;
  free_throw_percentage: number;
  offensive_rebounds: number;
  defensive_rebounds: number;
  total_rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fouls: number;
  points: number;
}

export type Boxscores = {[boxscore_id: string]: Boxscore};



export interface PlayerBoxscore extends BasePlayerBoxscore {
  basketball_player_boxscore_id: string;
  first_name: string;
  last_name: string;
  position: string;
  minutes_played: number;
  field_goal: number;
  field_goal_attempts: number;
  field_goal_percentage: number;
  two_point_field_goal: number;
  two_point_field_goal_attempts: number;
  two_point_field_goal_percentage: number;
  three_point_field_goal: number;
  three_point_field_goal_attempts: number;
  three_point_field_goal_percentage: number;
  free_throws: number;
  free_throw_attempts: number;
  free_throw_percentage: number;
  offensive_rebounds: number;
  defensive_rebounds: number;
  total_rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fouls: number;
  points: number;
  plus_minus: number;
}

export type PlayerBoxscores = {[player_boxscore_id: string]: PlayerBoxscore};


export interface PlaybyPlay extends BasePlaybyPlay {
  basketball_play_by_play_id: string;
  team_id: string;
  /** Final rows only: who the row is about. */
  player_id: string | null;
  /** Final rows only: the normalized event, ex: three_made, substitution_in, defensive_rebound. */
  action: string | null;
  current_period: string;
  clock: string;
  description: string;
  away_score: number;
  home_score: number;
  score_difference: number;
  shooter_player_id: string;
  assist_player_id: string;
  offensive_rebound_player_id: string;
  defensive_rebound_player_id: string;
  block_player_id: string;
  shot_x: number;
  shot_y: number;
  shot_made: number;
  date_of_entry: string;
  order: number;
}

export type PlaybyPlays = {[play_by_play_id: string]: PlaybyPlay};


export interface StatisticRanking extends BaseStatisticRanking {
  basketball_statistic_id: string;
  max: number;
  rating: number;
  rank: number;
  rank_delta_one: number;
  rank_delta_seven: number;
  elo: number;
  elo_rank: number;
  kenpom_rank: number;
  srs_rank: number;
  ap_rank: number;
  coaches_rank: number;
  net_rank: number;
  total_games: number;
  games: number;
  wins: number;
  losses: number;
  confwins: number;
  conflosses: number;
  neutralwins: number;
  neutrallosses: number;
  homewins: number;
  homelosses: number;
  roadwins: number;
  roadlosses: number;
  streak: number;
  win_margin: number;
  loss_margin: number;
  confwin_margin: number;
  confloss_margin: number;
  fatigue: number;
  desperation: number;
  over_confidence: number;
  minutes_played: number;
  field_goal: number;
  field_goal_attempts: number;
  field_goal_percentage: number;
  two_point_field_goal: number;
  two_point_field_goal_attempts: number;
  two_point_field_goal_percentage: number;
  three_point_field_goal: number;
  three_point_field_goal_attempts: number;
  three_point_field_goal_percentage: number;
  free_throws: number;
  free_throw_attempts: number;
  free_throw_percentage: number;
  offensive_rebounds: number;
  defensive_rebounds: number;
  total_rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fouls: number;
  points: number;
  possessions: number;
  pace: number;
  offensive_rating: number;
  defensive_rating: number;
  efficiency_rating: number;
  adjusted_efficiency_rating: number;
  opponent_field_goal: number;
  opponent_field_goal_attempts: number;
  opponent_field_goal_percentage: number;
  opponent_two_point_field_goal: number;
  opponent_two_point_field_goal_attempts: number;
  opponent_two_point_field_goal_percentage: number;
  opponent_three_point_field_goal: number;
  opponent_three_point_field_goal_attempts: number;
  opponent_three_point_field_goal_percentage: number;
  opponent_free_throws: number;
  opponent_free_throw_attempts: number;
  opponent_free_throw_percentage: number;
  opponent_offensive_rebounds: number;
  opponent_defensive_rebounds: number;
  opponent_total_rebounds: number;
  opponent_assists: number;
  opponent_steals: number;
  opponent_blocks: number;
  opponent_turnovers: number;
  opponent_fouls: number;
  opponent_points: number;
  opponent_possessions: number;
  opponent_pace: number;
  opponent_offensive_rating: number;
  opponent_defensive_rating: number;
  opponent_efficiency_rating: number;
  elo_sos: number;
  /** Wins above bubble. College only, and null for a day ranked before it was added. */
  wab: number | null;
  weighted_height_average: number;
  elite_length_z_score: number;
  height_consistency: number;
  wins_rank: number;
  losses_rank: number;
  confwins_rank: number;
  conflosses_rank: number;
  neutralwins_rank: number;
  neutrallosses_rank: number;
  homewins_rank: number;
  homelosses_rank: number;
  roadwins_rank: number;
  roadlosses_rank: number;
  streak_rank: number;
  win_margin_rank: number;
  loss_margin_rank: number;
  confwin_margin_rank: number;
  confloss_margin_rank: number;
  fatigue_rank: number;
  desperation_rank: number;
  over_confidence_rank: number;
  minutes_played_rank: number;
  field_goal_rank: number;
  field_goal_attempts_rank: number;
  field_goal_percentage_rank: number;
  two_point_field_goal_rank: number;
  two_point_field_goal_attempts_rank: number;
  two_point_field_goal_percentage_rank: number;
  three_point_field_goal_rank: number;
  three_point_field_goal_attempts_rank: number;
  three_point_field_goal_percentage_rank: number;
  free_throws_rank: number;
  free_throw_attempts_rank: number;
  free_throw_percentage_rank: number;
  offensive_rebounds_rank: number;
  defensive_rebounds_rank: number;
  total_rebounds_rank: number;
  assists_rank: number;
  steals_rank: number;
  blocks_rank: number;
  turnovers_rank: number;
  fouls_rank: number;
  points_rank: number;
  possessions_rank: number;
  pace_rank: number;
  offensive_rating_rank: number;
  defensive_rating_rank: number;
  efficiency_rating_rank: number;
  adjusted_efficiency_rating_rank: number;
  opponent_field_goal_rank: number;
  opponent_field_goal_attempts_rank: number;
  opponent_field_goal_percentage_rank: number;
  opponent_two_point_field_goal_rank: number;
  opponent_two_point_field_goal_attempts_rank: number;
  opponent_two_point_field_goal_percentage_rank: number;
  opponent_three_point_field_goal_rank: number;
  opponent_three_point_field_goal_attempts_rank: number;
  opponent_three_point_field_goal_percentage_rank: number;
  opponent_free_throws_rank: number;
  opponent_free_throw_attempts_rank: number;
  opponent_free_throw_percentage_rank: number;
  opponent_offensive_rebounds_rank: number;
  opponent_defensive_rebounds_rank: number;
  opponent_total_rebounds_rank: number;
  opponent_assists_rank: number;
  opponent_steals_rank: number;
  opponent_blocks_rank: number;
  opponent_turnovers_rank: number;
  opponent_fouls_rank: number;
  opponent_points_rank: number;
  opponent_possessions_rank: number;
  opponent_pace_rank: number;
  opponent_offensive_rating_rank: number;
  opponent_defensive_rating_rank: number;
  opponent_efficiency_rating_rank: number;
  elo_sos_rank: number;
  wab_rank: number | null;
  weighted_height_average_rank: number;
  elite_length_z_score_rank: number;
  height_consistency_rank: number;
}

export type StatisticRankings = {[statistic_ranking_id: string]: StatisticRanking};

export interface PlayerStatisticRanking extends BasePlayerStatisticRanking {
  basketball_player_statistic_id: string;
  rating: number;
  max: number;
  rank: number;
  rank_delta_one: number;
  rank_delta_seven: number;
  elo: number;
  elo_rank: number;
  max_elo: number;
  max_elo_rank: number;
  games: number;
  wins: number;
  losses: number;
  minutes_played: number;
  minutes_per_game: number;
  field_goal: number;
  field_goal_per_game: number;
  field_goal_attempts: number;
  field_goal_attempts_per_game: number;
  field_goal_percentage: number;
  two_point_field_goal: number;
  two_point_field_goal_per_game: number;
  two_point_field_goal_attempts: number;
  two_point_field_goal_attempts_per_game: number;
  two_point_field_goal_percentage: number;
  three_point_field_goal: number;
  three_point_field_goal_per_game: number;
  three_point_field_goal_attempts: number;
  three_point_field_goal_attempts_per_game: number;
  three_point_field_goal_percentage: number;
  free_throws: number;
  free_throws_per_game: number;
  free_throw_attempts: number;
  free_throw_attempts_per_game: number;
  free_throw_percentage: number;
  offensive_rebounds: number;
  offensive_rebounds_per_game: number;
  defensive_rebounds: number;
  defensive_rebounds_per_game: number;
  total_rebounds: number;
  total_rebounds_per_game: number;
  assists: number;
  assists_per_game: number;
  steals: number;
  steals_per_game: number;
  blocks: number;
  blocks_per_game: number;
  turnovers: number;
  turnovers_per_game: number;
  fouls: number;
  fouls_per_game: number;
  points: number;
  points_per_game: number;
  offensive_rating: number | null;
  defensive_rating: number | null;
  efficiency_rating: number | null;
  unadjusted_player_efficiency_rating: number | null;
  adjusted_player_efficiency_rating: number | null;
  player_efficiency_rating: number | null;
  true_shooting_percentage: number;
  effective_field_goal_percentage: number;
  offensive_rebound_percentage: number;
  defensive_rebound_percentage: number;
  total_rebound_percentage: number;
  assist_percentage: number;
  steal_percentage: number;
  block_percentage: number;
  turnover_percentage: number;
  usage_percentage: number;
  plus_minus: number;
  games_rank: number;
  wins_rank: number;
  losses_rank: number;
  minutes_played_rank: number;
  minutes_per_game_rank: number;
  field_goal_rank: number;
  field_goal_per_game_rank: number;
  field_goal_attempts_rank: number;
  field_goal_attempts_per_game_rank: number;
  field_goal_percentage_rank: number;
  two_point_field_goal_rank: number;
  two_point_field_goal_per_game_rank: number;
  two_point_field_goal_attempts_rank: number;
  two_point_field_goal_attempts_per_game_rank: number;
  two_point_field_goal_percentage_rank: number;
  three_point_field_goal_rank: number;
  three_point_field_goal_per_game_rank: number;
  three_point_field_goal_attempts_rank: number;
  three_point_field_goal_attempts_per_game_rank: number;
  three_point_field_goal_percentage_rank: number;
  free_throws_rank: number;
  free_throws_per_game_rank: number;
  free_throw_attempts_rank: number;
  free_throw_attempts_per_game_rank: number;
  free_throw_percentage_rank: number;
  offensive_rebounds_rank: number;
  offensive_rebounds_per_game_rank: number;
  defensive_rebounds_rank: number;
  defensive_rebounds_per_game_rank: number;
  total_rebounds_rank: number;
  total_rebounds_per_game_rank: number;
  assists_rank: number;
  assists_per_game_rank: number;
  steals_rank: number;
  steals_per_game_rank: number;
  blocks_rank: number;
  blocks_per_game_rank: number;
  turnovers_rank: number;
  turnovers_per_game_rank: number;
  fouls_rank: number;
  fouls_per_game_rank: number;
  points_rank: number;
  points_per_game_rank: number;
  offensive_rating_rank: number;
  defensive_rating_rank: number;
  efficiency_rating_rank: number;
  unadjusted_player_efficiency_rating_rank: number;
  adjusted_player_efficiency_rating_rank: number;
  player_efficiency_rating_rank: number;
  true_shooting_percentage_rank: number;
  effective_field_goal_percentage_rank: number;
  offensive_rebound_percentage_rank: number;
  defensive_rebound_percentage_rank: number;
  total_rebound_percentage_rank: number;
  assist_percentage_rank: number;
  steal_percentage_rank: number;
  block_percentage_rank: number;
  turnover_percentage_rank: number;
  usage_percentage_rank: number;
  plus_minus_rank: number;
}

export type PlayerStatisticRankings = {[player_statistic_ranking_id: string]: PlayerStatisticRanking};

export interface ConferenceStatisticRanking extends BaseConferenceStatisticRanking {
  basketball_conference_statistic_id: string;
  rating: number;
  rank: number;
  rank_delta_one: number;
  rank_delta_seven: number;
  elo: number;
  total_games: number;
  games: number;
  wins: number;
  losses: number;
  nonconfwins: number;
  nonconflosses: number;
  neutralwins: number;
  neutrallosses: number;
  homewins: number;
  homelosses: number;
  roadwins: number;
  roadlosses: number;
  win_margin: number;
  loss_margin: number;
  nonconfwin_margin: number;
  nonconfloss_margin: number;
  minutes_played: number;
  field_goal: number;
  field_goal_attempts: number;
  field_goal_percentage: number;
  two_point_field_goal: number;
  two_point_field_goal_attempts: number;
  two_point_field_goal_percentage: number;
  three_point_field_goal: number;
  three_point_field_goal_attempts: number;
  three_point_field_goal_percentage: number;
  free_throws: number;
  free_throw_attempts: number;
  free_throw_percentage: number;
  offensive_rebounds: number;
  defensive_rebounds: number;
  total_rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fouls: number;
  points: number;
  possessions: number;
  pace: number;
  offensive_rating: number;
  defensive_rating: number;
  efficiency_rating: number;
  adjusted_efficiency_rating: number;
  opponent_field_goal: number;
  opponent_field_goal_attempts: number;
  opponent_field_goal_percentage: number;
  opponent_two_point_field_goal: number;
  opponent_two_point_field_goal_attempts: number;
  opponent_two_point_field_goal_percentage: number;
  opponent_three_point_field_goal: number;
  opponent_three_point_field_goal_attempts: number;
  opponent_three_point_field_goal_percentage: number;
  opponent_free_throws: number;
  opponent_free_throw_attempts: number;
  opponent_free_throw_percentage: number;
  opponent_offensive_rebounds: number;
  opponent_defensive_rebounds: number;
  opponent_total_rebounds: number;
  opponent_assists: number;
  opponent_steals: number;
  opponent_blocks: number;
  opponent_turnovers: number;
  opponent_fouls: number;
  opponent_points: number;
  opponent_possessions: number;
  opponent_pace: number;
  opponent_offensive_rating: number;
  opponent_defensive_rating: number;
  opponent_efficiency_rating: number;
  elo_sos: number;
  elo_rank: number;
  wins_rank: number;
  losses_rank: number;
  nonconfwins_rank: number;
  nonconflosses_rank: number;
  neutralwins_rank: number;
  neutrallosses_rank: number;
  homewins_rank: number;
  homelosses_rank: number;
  roadwins_rank: number;
  roadlosses_rank: number;
  win_margin_rank: number;
  loss_margin_rank: number;
  nonconfwin_margin_rank: number;
  nonconfloss_margin_rank: number;
  minutes_played_rank: number;
  field_goal_rank: number;
  field_goal_attempts_rank: number;
  field_goal_percentage_rank: number;
  two_point_field_goal_rank: number;
  two_point_field_goal_attempts_rank: number;
  two_point_field_goal_percentage_rank: number;
  three_point_field_goal_rank: number;
  three_point_field_goal_attempts_rank: number;
  three_point_field_goal_percentage_rank: number;
  free_throws_rank: number;
  free_throw_attempts_rank: number;
  free_throw_percentage_rank: number;
  offensive_rebounds_rank: number;
  defensive_rebounds_rank: number;
  total_rebounds_rank: number;
  assists_rank: number;
  steals_rank: number;
  blocks_rank: number;
  turnovers_rank: number;
  fouls_rank: number;
  points_rank: number;
  possessions_rank: number;
  pace_rank: number;
  offensive_rating_rank: number;
  defensive_rating_rank: number;
  efficiency_rating_rank: number;
  adjusted_efficiency_rating_rank: number;
  opponent_field_goal_rank: number;
  opponent_field_goal_attempts_rank: number;
  opponent_field_goal_percentage_rank: number;
  opponent_two_point_field_goal_rank: number;
  opponent_two_point_field_goal_attempts_rank: number;
  opponent_two_point_field_goal_percentage_rank: number;
  opponent_three_point_field_goal_rank: number;
  opponent_three_point_field_goal_attempts_rank: number;
  opponent_three_point_field_goal_percentage_rank: number;
  opponent_free_throws_rank: number;
  opponent_free_throw_attempts_rank: number;
  opponent_free_throw_percentage_rank: number;
  opponent_offensive_rebounds_rank: number;
  opponent_defensive_rebounds_rank: number;
  opponent_total_rebounds_rank: number;
  opponent_assists_rank: number;
  opponent_steals_rank: number;
  opponent_blocks_rank: number;
  opponent_turnovers_rank: number;
  opponent_fouls_rank: number;
  opponent_points_rank: number;
  opponent_possessions_rank: number;
  opponent_pace_rank: number;
  opponent_offensive_rating_rank: number;
  opponent_defensive_rating_rank: number;
  opponent_efficiency_rating_rank: number;
  elo_sos_rank: number;
}

export type ConferenceStatisticRankings = {[conference_statistic_ranking_id: string]: ConferenceStatisticRanking};

export interface LeagueStatisticRanking extends BaseLeagueStatisticRanking {
  basketball_league_statistic_id: string;
  rating: number;
  elo: number;
  games: number;
  wins: number;
  losses: number;
  confwins: number;
  conflosses: number;
  neutralwins: number;
  neutrallosses: number;
  homewins: number;
  homelosses: number;
  roadwins: number;
  roadlosses: number;
  streak: number;
  win_margin: number;
  loss_margin: number;
  confwin_margin: number;
  confloss_margin: number;
  fatigue: number;
  desperation: number;
  over_confidence: number;
  minutes_played: number;
  field_goal: number;
  field_goal_attempts: number;
  field_goal_percentage: number;
  two_point_field_goal: number;
  two_point_field_goal_attempts: number;
  two_point_field_goal_percentage: number;
  three_point_field_goal: number;
  three_point_field_goal_attempts: number;
  three_point_field_goal_percentage: number;
  free_throws: number;
  free_throw_attempts: number;
  free_throw_percentage: number;
  offensive_rebounds: number;
  defensive_rebounds: number;
  total_rebounds: number;
  assists: number;
  steals: number;
  blocks: number;
  turnovers: number;
  fouls: number;
  points: number;
  possessions: number;
  pace: number;
  offensive_rating: number;
  defensive_rating: number;
  efficiency_rating: number;
  adjusted_efficiency_rating: number;
  opponent_field_goal: number;
  opponent_field_goal_attempts: number;
  opponent_field_goal_percentage: number;
  opponent_two_point_field_goal: number;
  opponent_two_point_field_goal_attempts: number;
  opponent_two_point_field_goal_percentage: number;
  opponent_three_point_field_goal: number;
  opponent_three_point_field_goal_attempts: number;
  opponent_three_point_field_goal_percentage: number;
  opponent_free_throws: number;
  opponent_free_throw_attempts: number;
  opponent_free_throw_percentage: number;
  opponent_offensive_rebounds: number;
  opponent_defensive_rebounds: number;
  opponent_total_rebounds: number;
  opponent_assists: number;
  opponent_steals: number;
  opponent_blocks: number;
  opponent_turnovers: number;
  opponent_fouls: number;
  opponent_points: number;
  opponent_possessions: number;
  opponent_pace: number;
  opponent_offensive_rating: number;
  opponent_defensive_rating: number;
  opponent_efficiency_rating: number;
  weighted_height_average: number;
  elite_length_z_score: number;
  height_consistency: number;
}

export type LeagueStatisticRankings = {[league_statistic_ranking_id: string]: LeagueStatisticRanking};

export interface LeaguePlayerStatisticRanking extends BaseLeaguePlayerStatisticRanking {
  basketball_league_player_statistic_id: string;
  rating: number;
	elo: number;
	games: number;
	minutes_played: number;
	minutes_played_per_game: number;
	field_goal: number;
	field_goal_per_game: number;
  field_goal_attempts: number;
  field_goal_attempts_per_game: number;
  field_goal_percentage: number;
  field_goal_percentage_per_game: number;
  two_point_field_goal: number;
  two_point_field_goal_per_game: number;
  two_point_field_goal_attempts: number;
  two_point_field_goal_attempts_per_game: number;
  two_point_field_goal_percentage: number;
  two_point_field_goal_percentage_per_game: number;
  three_point_field_goal: number;
  three_point_field_goal_per_game: number;
  three_point_field_goal_attempts: number;
  three_point_field_goal_attempts_per_game: number;
  three_point_field_goal_percentage: number;
  three_point_field_goal_percentage_per_game: number;
  free_throws: number;
  free_throws_per_game: number;
  free_throw_attempts: number;
  free_throw_attempts_per_game: number;
  free_throw_percentage: number;
  free_throw_percentage_per_game: number;
  offensive_rebounds: number;
  offensive_rebounds_per_game: number;
  defensive_rebounds: number;
  defensive_rebounds_per_game: number;
  total_rebounds: number;
  total_rebounds_per_game: number;
  assists: number;
  assists_per_game: number;
  steals: number;
  steals_per_game: number;
  blocks: number;
  blocks_per_game: number;
  turnovers: number;
  turnovers_per_game: number;
  fouls: number;
  fouls_per_game: number;
  points: number;
  points_per_game: number;
  offensive_rating: number | null;
  defensive_rating: number | null;
  efficiency_rating: number | null;
  unadjusted_player_efficiency_rating: number | null;
  adjusted_player_efficiency_rating: number | null;
  true_shooting_percentage: number;
  effective_field_goal_percentage: number;
  offensive_rebound_percentage: number;
  defensive_rebound_percentage: number;
  total_rebound_percentage: number;
  assist_percentage: number;
  steal_percentage: number;
  block_percentage: number;
  turnover_percentage: number;
  usage_percentage: number;
  plus_minus: number;
  team_possessions: number;
  team_pace: number;
}

export type LeaguePlayerStatisticRankings = {[league_player_statistic_id: string]: LeaguePlayerStatisticRanking};


export interface ConferencePlayerStatisticRanking extends BaseConferencePlayerStatisticRanking {
  basketball_conference_player_statistic_id: string;
	rating: number;
	elo: number;
	games: number;
	minutes_played: number;
	minutes_played_per_game: number;
	field_goal: number;
	field_goal_per_game: number;
  field_goal_attempts: number;
  field_goal_attempts_per_game: number;
  field_goal_percentage: number;
  field_goal_percentage_per_game: number;
  two_point_field_goal: number;
  two_point_field_goal_per_game: number;
  two_point_field_goal_attempts: number;
  two_point_field_goal_attempts_per_game: number;
  two_point_field_goal_percentage: number;
  two_point_field_goal_percentage_per_game: number;
  three_point_field_goal: number;
  three_point_field_goal_per_game: number;
  three_point_field_goal_attempts: number;
  three_point_field_goal_attempts_per_game: number;
  three_point_field_goal_percentage: number;
  three_point_field_goal_percentage_per_game: number;
  free_throws: number;
  free_throws_per_game: number;
  free_throw_attempts: number;
  free_throw_attempts_per_game: number;
  free_throw_percentage: number;
  free_throw_percentage_per_game: number;
  offensive_rebounds: number;
  offensive_rebounds_per_game: number;
  defensive_rebounds: number;
  defensive_rebounds_per_game: number;
  total_rebounds: number;
  total_rebounds_per_game: number;
  assists: number;
  assists_per_game: number;
  steals: number;
  steals_per_game: number;
  blocks: number;
  blocks_per_game: number;
  turnovers: number;
  turnovers_per_game: number;
  fouls: number;
  fouls_per_game: number;
  points: number;
  points_per_game: number;
  offensive_rating: number | null;
  defensive_rating: number | null;
  efficiency_rating: number | null;
	player_efficiency_rating: number;
  true_shooting_percentage: number;
  effective_field_goal_percentage: number;
  offensive_rebound_percentage: number;
  defensive_rebound_percentage: number;
  total_rebound_percentage: number;
  assist_percentage: number;
  steal_percentage: number;
  block_percentage: number;
  turnover_percentage: number;
  usage_percentage: number;
  plus_minus: number;
  deleted: number;
}

export type ConferencePlayerStatisticRankings = {
  [conference_player_statistic_id: string]: ConferencePlayerStatisticRanking;
}

export interface TransferPlayerSeason {
  cbb_transfer_player_season_id: string;
  player_id: string;
  season: number;
  committed_team_id: string | null;
  committed: number;
  guid: string;
  deleted: number;
}

export type TransferPlayerSeasons = {[coach_team_season_id: string]: TransferPlayerSeason};

export type RankingTable = (StatisticRanking | PlayerStatisticRanking | ConferenceStatisticRanking | CoachStatisticRanking) & {
  name: string;
  committed?: boolean;
  committed_team_id?: string;
  committed_team_name?: string;
  committed_team_slug?: string | null;
  committed_conference_id?: string;
  team_name?: string;
  /**
   * The slugs the table's links are built from. Decorations added by the ranking endpoint, not
   * columns on the ranking row -- without them every link would point at an id url and 308.
   */
  slug?: string | null;
  team_slug?: string | null;
  conference_slug?: string | null;
  player?: Player;
  player_team_season?: PlayerTeamSeason;
}
