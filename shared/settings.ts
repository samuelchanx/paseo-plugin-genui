import { defineSettings } from "@getpaseo/plugin";
import { z } from "zod";

export const MOBILE_TABLE_LAYOUTS = ["stack", "wrap", "scroll"] as const;
export type MobileTableLayout = (typeof MOBILE_TABLE_LAYOUTS)[number];
export type ResolvedTableLayout = MobileTableLayout;

export const genuiSettings = defineSettings({
  id: "preferences",
  scope: "host",
  version: 1,
  schema: z.object({
    autoInstructions: z.boolean().default(true),
    webLookups: z.boolean().default(true),
    extraFolders: z.string().default(""),
    mobileTableLayout: z.enum(MOBILE_TABLE_LAYOUTS).default("stack"),
  }),
});

export function parseFolders(value: string): string[] {
  return value
    .split(/[,\n]/)
    .map((folder) => folder.trim())
    .filter((folder) => folder !== "");
}

/**
 * Resolves how a table should lay out on the current viewport.
 * Non-compact (desktop/wide) always uses the horizontal table layout;
 * on compact (phone/narrow) screens, 1-2 column tables fit side-by-side
 * with wrapping even in "stack" mode, while 3+ columns stack as cards.
 */
export function resolveTableLayout(
  compact: boolean,
  preference: MobileTableLayout | undefined,
  columnCount: number,
): ResolvedTableLayout {
  if (!compact) return "scroll";
  const mode = preference ?? "stack";
  if (mode === "scroll") return "scroll";
  if (mode === "stack" && columnCount >= 3) return "stack";
  return "wrap";
}
