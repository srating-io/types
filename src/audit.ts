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

/**
 * One row per distinct bug rather than per occurrence: `fingerprint` is derived server side, so a
 * repeat bumps `occurrences` instead of inserting.
 *
 * `stack`, `state` and `json_context` are large and are only sent by `audit_gui.detail` -- the list
 * endpoint leaves them out, which is why they are optional here.
 */
export interface AuditGui {
  audit_gui_id: number;
  fingerprint: string;
  release: string;
  source: string;
  name: string | null;
  message: string | null;
  digest: string | null;
  route: string | null;
  stack?: string | null;
  state?: string | null;
  json_context?: string | null;
  occurrences: number;
  date_of_entry: string;
  last_seen: string;
  resolved: number;
  /** The last reporting browser's user agent; a snapshot like `stack`, not part of the fingerprint. */
  user_agent?: string | null;
  /** Independent of `resolved`: a recurrence reopens a bug but never changes its verdict. */
  triage: AuditGuiTriage;
  /** Why it is noise, or the diagnosis of the bug. */
  triage_note?: string | null;
  /** The rule that tagged it noise, when one did. */
  audit_gui_rule_id?: number | null;
  deleted: number;
}

export type AuditGuis = {[audit_gui_id: number]: AuditGui};

export type AuditGuiTriage = 'new' | 'bug' | 'noise';

export type AuditGuiRuleField = 'message' | 'name' | 'stack' | 'route' | 'source' | 'user_agent';

/**
 * A pattern that marks matching `audit_gui` rows as noise. Rules exist because `release` is in the
 * fingerprint: a per-row verdict would not carry over to the next deploy, a rule does.
 *
 * `pattern` is a case-insensitive substring of `field`, never a regex -- it runs on every report.
 */
export interface AuditGuiRule {
  audit_gui_rule_id: number;
  field: AuditGuiRuleField;
  pattern: string;
  /** When set, the row's `source` must equal it as well. */
  source: string | null;
  reason: string;
  date_of_entry: string;
  deleted: number;
}

export type AuditGuiRules = {[audit_gui_rule_id: number]: AuditGuiRule};

/**
 * One row per request to the public api. Written only when the caller presented an api key, so
 * nothing the gui does lands here.
 *
 * `usage` is what the request cost, filled in once the response is built. Null means it never
 * finished, or predates the column.
 */
export interface AuditApi {
  audit_api_id: number;
  api_key_id: number | null;
  class: string | null;
  function: string | null;
  arguments: string | null;
  usage: number | null;
  date_of_entry: string;
  deleted: number;
}

export type AuditApis = {[audit_api_id: number]: AuditApi};

/**
 * A failure inside the api, one row per occurrence -- unlike `audit_gui` these are not grouped.
 */
export interface AuditError {
  audit_error_id: number;
  api_key_id: number | null;
  class: string | null;
  function: string | null;
  arguments: string | null;
  error: string | null;
  date_of_entry: string;
  deleted: number;
}

export type AuditErrors = {[audit_error_id: number]: AuditError};

export interface AuditCreated {
  audit_created_id: number;
  api_key_id: number | null;
  table: string | null;
  id: string | null;
  date_of_entry: string;
  deleted: number;
}

export type AuditCreateds = {[audit_created_id: number]: AuditCreated};

/**
 * One row per *column* changed by a generic update, not one per update.
 */
export interface AuditUpdated {
  audit_updated_id: number;
  api_key_id: number | null;
  table: string | null;
  id: string | null;
  column: string | null;
  old_value: string | null;
  new_value: string | null;
  date_of_entry: string;
  deleted: number;
}

export type AuditUpdateds = {[audit_updated_id: number]: AuditUpdated};

export interface ShishaLog {
  shisha_log_id: number;
  message: string | null;
  class: string | null;
  file: string | null;
  pid: number | null;
  date_of_entry: string;
  deleted: number;
}


export type ShishaLogs = {[shisha_log_id: number]: ShishaLog};
