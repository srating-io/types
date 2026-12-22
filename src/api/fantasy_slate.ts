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
  Games,
  Teams,
  GameOutlook,
} from '../general.ts';
import {
  FantasySelections,
  FantasySlate,
  FantasySlates,
} from '../fantasy.ts';

export type loadArguments = {
  fantasy_slate_id: string;
}

/**
 * What a slate row shows beside a team: its conference, ranks and record. None of it is paid, so
 * a free entry can still filter and sort the slate without the win probability.
 */
export type SlateTeamSummary = {
  conference_id: string | null;
  rank: number | null;
  elo_rank: number | null;
  ap_rank: number | null;
  coaches_rank: number | null;
  wins: number | null;
  losses: number | null;
}

/**
 * Everything one slate's screen needs. The games are read from `game` by the slate's date range
 * rather than stored on it, so a postponement moves the game out on its own.
 */
export type loadResults = { error: string } | {
  fantasy_slate: FantasySlate;
  games: Games;
  /** The slate's teams, plus the ones the caller has already spent -- a team used in an earlier
   *  window is usually not playing in this one, and the strategy view still has to name it. */
  teams: Teams;
  /** How many teams the league's division has, so "x of y left" has a denominator. */
  total_teams: number;
  /**
   * The model's read on each game, resolved by the api rather than handed over as Prediction, Odds
   * and Elo rows, so the gui does not have to know which source to prefer and the nba -- market
   * lines but no projections -- needs no case of its own.
   *
   * The win probability inside is null for a caller without a subscription, because Prediction and
   * Odds null it themselves; the elo derived favorite is not, so a free entry can still see who
   * the model likes. That split is the paid line, and it is deliberate.
   */
  game_id_x_game_outlook: {[game_id: string]: GameOutlook};
  /**
   * The session user's own selections, plus every entry's once the slate has locked. A rival's
   * unlocked selection comes back with its team nulled rather than omitted, so the gui can show
   * that they have chosen without showing what.
   */
  fantasy_selections: FantasySelections;
  /**
   * Teams an entry can no longer take, because survivor only lets each be used once. Sent rather
   * than derived in the gui, since it is also what the strategy view reads.
   *
   * Carries the same visibility rule as `fantasy_selections`: a rival's selection on a slate that
   * has not locked is left out, because a spent-team list that includes tonight's pick tells you
   * tonight's pick.
   */
  fantasy_entry_id_x_used_team_ids: {[fantasy_entry_id: string]: string[]};
  /** Keyed by every team playing on the slate. */
  team_id_x_team_summary: {[team_id: string]: SlateTeamSummary};
}

export type getFutureValueArguments = {
  fantasy_slate_id: string;
}

/** A team's games left in the league's run after this slate, and how many it is the elo favorite in. */
export type FutureValue = {
  games: number;
  favored: number;
}

/**
 * Separate from `load` because a season long run reads thousands of games, and the table should
 * not wait on a column that only informs whether to save a team.
 */
export type getFutureValueResults = { error: string } | {
  team_id_x_future_value: {[team_id: string]: FutureValue};
}

export type loadGroupSlatesArguments = {
  fantasy_group_id: string;
}

/** The slate strip: every window of the run, without any one window's games. */
export type loadGroupSlatesResults = { error: string } | {
  fantasy_slates: FantasySlates;
}
