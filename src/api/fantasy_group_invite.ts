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

import type { FantasyGroupInvites, FantasyGroups } from '../fantasy.ts';

export type joinArguments = {
  fantasy_group_invite_id: string;
  code: string;
}

export type joinResults = { error: string } | {
  fantasy_group_id: string;
  session_id: string;
}

export type loadPendingArguments = Record<string, never>;

/** The session user's open invites, without their codes, and the leagues they are for. */
export type loadPendingResults = { error: string } | {
  fantasy_group_invites: FantasyGroupInvites;
  fantasy_groups: FantasyGroups;
}

export type acceptArguments = {
  fantasy_group_invite_id: string;
}

export type acceptResults = { error: string } | {
  fantasy_group_id: string;
}

export type declineArguments = {
  fantasy_group_invite_id: string;
}

export type declineResults = { error: string } | {
  fantasy_group_invite_id: string;
}
