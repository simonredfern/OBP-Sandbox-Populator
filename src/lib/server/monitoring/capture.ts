/*
 * Copyright (C) 2025-2026 TESOBE GmbH
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */
// Copied from OBP-Frontend's packages/shared/src/lib/server/monitoring, so this app serves its log
// cache and Telemetry in the same shape as the API Manager, the Portal and Cohort. Keep them in step.
// Imported first in hooks.server.ts, so lines logged while the other modules load are kept too.
import { captureConsole } from './logCache.js';

captureConsole();
