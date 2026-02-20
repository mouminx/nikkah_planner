import { Permission } from "@prisma/client";

type Action =
  | "wedding:delete"
  | "wedding:edit_settings"
  | "wedding:edit_cultural_profile"
  | "members:invite"
  | "members:change_role"
  | "events:create"
  | "events:edit"
  | "events:delete"
  | "guests:create"
  | "guests:edit"
  | "guests:delete"
  | "tasks:create"
  | "tasks:edit"
  | "tasks:assign"
  | "tasks:complete_own"
  | "wedding:view"
  | "rsvp:respond"
  | "rsvp:view_own";

const permissionMatrix: Record<Action, Permission[]> = {
  "wedding:delete": [Permission.OWNER],
  "wedding:edit_settings": [Permission.OWNER, Permission.ADMIN],
  "wedding:edit_cultural_profile": [Permission.OWNER, Permission.ADMIN],
  "members:invite": [Permission.OWNER, Permission.ADMIN],
  "members:change_role": [Permission.OWNER, Permission.ADMIN],
  "events:create": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR],
  "events:edit": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR],
  "events:delete": [Permission.OWNER, Permission.ADMIN],
  "guests:create": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR],
  "guests:edit": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR],
  "guests:delete": [Permission.OWNER, Permission.ADMIN],
  "tasks:create": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR],
  "tasks:edit": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR],
  "tasks:assign": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR],
  "tasks:complete_own": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR, Permission.VIEWER],
  "wedding:view": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR, Permission.VIEWER],
  "rsvp:respond": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR, Permission.VIEWER, Permission.GUEST_ONLY],
  "rsvp:view_own": [Permission.OWNER, Permission.ADMIN, Permission.EDITOR, Permission.VIEWER, Permission.GUEST_ONLY],
};

export function canPerform(userPermission: Permission, action: Action): boolean {
  return permissionMatrix[action].includes(userPermission);
}

export type { Action };
