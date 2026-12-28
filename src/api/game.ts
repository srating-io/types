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
  Game,
  Locations,
  Odds,
  Team,
  Teams,
  Prediction,
} from '../general.ts';

export type GameWithOddsAndTeams = Game & {
  odds: {
    pre: null | Odds;
    live: null | Odds;
  },
  teams: {
    [team_id: string]: Team & { conference_id?: string };
  };
}

export type getGamesArguments = {
  organization_id?: string; // todo make required
  division_id?: string; // todo make required
  start_date?: string;
  season?: number;
  home_team_id?: string;
  away_team_id?: string;
  game_id?: string;
}

export type getGamesResults = {
  [game_id: string]: GameWithOddsAndTeams;
}

export type getScoresArguments = {
  organization_id?: string; // todo make required
  division_id?: string; // todo make required
  start_date?: string;
  season?: number;
  home_team_id?: string;
  away_team_id?: string;
  game_id?: string;
}

export type getScoresResults = {
  [game_id: string]: {
    game_id: string;
    away_score: number | null;
    home_score: number | null;
    clock: string;
    current_period: string;
    status: string;
    /** The pre-game prediction, which does not change once the game starts. */
    prediction?: Prediction;
    /** The prediction as of the current score and clock, only while the game is in progress. */
    prediction_live?: Prediction;
    odds: {
      pre: null | Odds;
      live: null | Odds;
    }
  }
}

/**
 * One trip into a game's venue: from the previous game's venue when the games were close together,
 * otherwise from home. `is_return` is the inferred trip home in between, which has no game.
 */
export type TravelLeg = {
  game_id: string;
  start_date: string;
  /**
   * Days before the game game.getTravel was asked about, 0 being that game. From team.getTravel,
   * days before its reference_date, so upcoming legs are negative.
   */
  days_before: number;
  opponent_team_id: string | null;
  at_home: boolean;
  location_id: string | null;
  from_location_id: string | null;
  /** Straight-line miles, null when either venue is unknown. */
  miles: number | null;
  is_current: boolean;
  is_return: boolean;
};

/** One team's season of trips up to and including a game. */
export type TeamTravel = {
  team_id: string;
  home_location_id: string | null;
  /** Days since the team last played, null before its first game. */
  rest_days: number | null;
  /** Oldest first, the game itself last. */
  legs: TravelLeg[];
};

export type getTravelArguments = {
  game_id: string;
};

export type getTravelResults = { error: string } | {
  /** Away team first, then home. */
  travels: TeamTravel[];
  /** Only the venues the trips touch. */
  locations: Locations;
  /** Both teams and every opponent on the trips. */
  teams: Teams;
};
