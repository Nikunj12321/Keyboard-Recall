import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { PRESET_LAYOUTS } from "@/lib/keyboard-layouts";
import { PASSAGES } from "@/components/screens/ProsePickerScreen";

export function buildMcpServer(_userId: string): McpServer {
  const server = new McpServer({
    name: "terminal-telemetry-mcp",
    version: "1.0.0",
  });

  // Tool 1: List available keyboard layouts
  server.tool(
    "list_keyboard_layouts",
    "Return all available preset keyboard layouts (QWERTY, Dvorak, Colemak, Gallium v2) with their key rows and descriptions.",
    {},
    async () => {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              PRESET_LAYOUTS.map((l) => ({
                id: l.id,
                name: l.name,
                subtitle: l.subtitle,
                description: l.description,
                rows: l.rows,
              })),
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // Tool 2: List available prose passages
  server.tool(
    "list_prose_passages",
    "Return all curated prose passages available for typing practice, including title, author, category, and character count.",
    {},
    async () => {
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              PASSAGES.map((p) => ({
                id: p.id,
                title: p.title,
                author: p.author,
                category: p.category,
                charCount: p.text.length,
                wordCount: p.text.trim().split(/\s+/).length,
                preview: p.text.substring(0, 80) + "...",
              })),
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // Tool 3: Get a specific prose passage's full text
  server.tool(
    "get_prose_passage",
    "Get the full text of a specific prose passage by its ID.",
    { passage_id: z.string().describe("The passage ID to retrieve") },
    async ({ passage_id }) => {
      const passage = PASSAGES.find((p) => p.id === passage_id);
      if (!passage) {
        return {
          content: [{ type: "text", text: `Passage '${passage_id}' not found.` }],
          isError: true,
        };
      }
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                id: passage.id,
                title: passage.title,
                author: passage.author,
                category: passage.category,
                text: passage.text,
                charCount: passage.text.length,
                wordCount: passage.text.trim().split(/\s+/).length,
              },
              null,
              2
            ),
          },
        ],
      };
    }
  );

  // Tool 4: Compare keyboard layouts
  server.tool(
    "compare_layouts",
    "Compare two keyboard layouts side-by-side: show key differences between their rows and describe their ergonomic philosophies.",
    {
      layout_a: z.string().describe("First layout ID (e.g. 'qwerty', 'colemak')"),
      layout_b: z.string().describe("Second layout ID (e.g. 'dvorak', 'gallium-v2')"),
    },
    async ({ layout_a, layout_b }) => {
      const a = PRESET_LAYOUTS.find((l) => l.id === layout_a);
      const b = PRESET_LAYOUTS.find((l) => l.id === layout_b);
      if (!a || !b) {
        return {
          content: [{ type: "text", text: `One or both layout IDs not found. Available: ${PRESET_LAYOUTS.map((l) => l.id).join(", ")}` }],
          isError: true,
        };
      }
      const diffs: { position: string; layoutA: string; layoutB: string }[] = [];
      const rowNames = ["top", "home", "bottom"];
      for (let r = 0; r < a.rows.length; r++) {
        for (let c = 0; c < a.rows[r].length; c++) {
          if (a.rows[r][c] !== b.rows[r][c]) {
            diffs.push({
              position: `${rowNames[r]} row, pos ${c + 1}`,
              layoutA: a.rows[r][c],
              layoutB: b.rows[r][c],
            });
          }
        }
      }
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({ layoutA: a.name, layoutB: b.name, differencesCount: diffs.length, differences: diffs }, null, 2),
          },
        ],
      };
    }
  );

  // Tool 5: Suggest a prose passage by word count preference
  server.tool(
    "suggest_prose",
    "Suggest a prose passage matching a desired difficulty (short/medium/long based on character count).",
    {
      difficulty: z.enum(["short", "medium", "long"]).describe("Desired passage length: short (<200 chars), medium (200-280), long (>280)"),
    },
    async ({ difficulty }) => {
      const ranges: Record<string, [number, number]> = {
        short: [0, 200],
        medium: [200, 280],
        long: [280, Infinity],
      };
      const [min, max] = ranges[difficulty];
      const matches = PASSAGES.filter((p) => p.text.length >= min && p.text.length < max);
      const pick = matches.length ? matches[Math.floor(Math.random() * matches.length)] : PASSAGES[0];
      return {
        content: [
          {
            type: "text",
            text: JSON.stringify({
              id: pick.id,
              title: pick.title,
              author: pick.author,
              charCount: pick.text.length,
              reason: `Selected as a ${difficulty} passage (${pick.text.length} characters).`,
            }, null, 2),
          },
        ],
      };
    }
  );

  return server;
}
