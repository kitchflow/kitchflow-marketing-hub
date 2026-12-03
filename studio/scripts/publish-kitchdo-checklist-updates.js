/**
 * Write KitchDo checklist updates and publish immediately.
 *
 * Run: npx sanity exec scripts/publish-kitchdo-checklist-updates.js --with-user-token
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { getCliClient } from "sanity/cli";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = join(__dirname, "../../docs/content");
const AUTHOR_ID = "author-kitchflow-team";

const POST_FILES = [
  "2026-09-28-daily-kitchen-checklist-template-en.md",
  "2026-09-28-daily-kitchen-checklist-template-fr.md",
  "2026-09-28-daily-kitchen-checklist-template-ar.md",
  "2026-11-12-restaurant-opening-checklist-template-en.md",
  "2026-11-12-restaurant-opening-checklist-template-fr.md",
  "2026-11-12-restaurant-opening-checklist-template-ar.md",
];

function key() {
  return Math.random().toString(36).slice(2, 11);
}

function parseMetadata(raw) {
  const meta = {};
  for (const line of raw.split("\n")) {
    const match = line.match(/^\|\s\*\*(.+?)\*\*\s\|\s(.+?)\s\|$/);
    if (!match) continue;
    let value = match[2].trim();
    if (value.startsWith("`") && value.endsWith("`")) value = value.slice(1, -1);
    meta[match[1].trim().toLowerCase()] = value;
  }
  return meta;
}

function extractBody(raw) {
  const sections = raw.split("\n---\n");
  if (sections.length < 2) return "";
  let body = sections.slice(1).join("\n---\n");
  body = body.replace(/^# .+\n+/, "");
  const handoffIndex = body.search(/\n## Handoff summary|\n## Handoff Summary/);
  if (handoffIndex >= 0) body = body.slice(0, handoffIndex);
  return body.trim();
}

function parseInline(text) {
  const markDefs = [];
  const children = [];
  let remaining = text;
  while (remaining.length > 0) {
    let match;
    if ((match = remaining.match(/^\*\*(.+?)\*\*/))) {
      children.push({ _type: "span", _key: key(), text: match[1], marks: ["strong"] });
      remaining = remaining.slice(match[0].length);
    } else if ((match = remaining.match(/^`([^`]+)`/))) {
      children.push({ _type: "span", _key: key(), text: match[1], marks: ["code"] });
      remaining = remaining.slice(match[0].length);
    } else if ((match = remaining.match(/^\[([^\]]+)\]\(([^)]+)\)/))) {
      const linkKey = key();
      markDefs.push({ _key: linkKey, _type: "link", href: match[2] });
      children.push({ _type: "span", _key: key(), text: match[1], marks: [linkKey] });
      remaining = remaining.slice(match[0].length);
    } else if ((match = remaining.match(/^([^*`[\n]+)/))) {
      children.push({ _type: "span", _key: key(), text: match[1], marks: [] });
      remaining = remaining.slice(match[0].length);
    } else {
      children.push({ _type: "span", _key: key(), text: remaining[0], marks: [] });
      remaining = remaining.slice(1);
    }
  }
  if (children.length === 0) children.push({ _type: "span", _key: key(), text: "", marks: [] });
  return { children, markDefs };
}

function makeBlock(style, text, listItem) {
  const { children, markDefs } = parseInline(text);
  const block = { _type: "block", _key: key(), style, markDefs, children };
  if (listItem) {
    block.listItem = listItem;
    block.level = 1;
  }
  return block;
}

function isTableRow(line) {
  return line.trim().startsWith("|");
}
function isTableSeparator(line) {
  return /^\|\s*[-:| ]+\|\s*$/.test(line.trim());
}
function parseTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}
function tableToBlocks(lines) {
  const blocks = [];
  const rows = lines.filter((line) => !isTableSeparator(line)).map(parseTableRow);
  if (rows.length === 0) return blocks;
  const headers = rows[0];
  for (const row of rows.slice(1)) {
    blocks.push(makeBlock("normal", headers.map((h, i) => `${h}: ${row[i] ?? ""}`).join(" · ")));
  }
  return blocks;
}

function markdownToPortableText(markdown) {
  const blocks = [];
  const lines = markdown.split("\n");
  let index = 0;
  let paragraph = [];
  const flushParagraph = () => {
    const text = paragraph.join(" ").trim();
    if (text) blocks.push(makeBlock("normal", text));
    paragraph = [];
  };
  while (index < lines.length) {
    const trimmed = lines[index].trim();
    if (!trimmed) {
      flushParagraph();
      index += 1;
      continue;
    }
    if (trimmed === "---") {
      flushParagraph();
      index += 1;
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushParagraph();
      blocks.push(makeBlock("h2", trimmed.slice(3).trim()));
      index += 1;
      continue;
    }
    if (trimmed.startsWith("### ")) {
      flushParagraph();
      blocks.push(makeBlock("h3", trimmed.slice(4).trim()));
      index += 1;
      continue;
    }
    if (trimmed.startsWith("# ")) {
      index += 1;
      continue;
    }
    if (isTableRow(trimmed)) {
      flushParagraph();
      const tableLines = [];
      while (index < lines.length && isTableRow(lines[index].trim())) {
        tableLines.push(lines[index].trim());
        index += 1;
      }
      blocks.push(...tableToBlocks(tableLines));
      continue;
    }
    const bulletMatch = trimmed.match(/^[-*]\s+(?:\[.\]\s+)?(.+)$/);
    if (bulletMatch) {
      flushParagraph();
      blocks.push(makeBlock("normal", bulletMatch[1], "bullet"));
      index += 1;
      continue;
    }
    const orderedMatch = trimmed.match(/^\d+\.\s+(.+)$/);
    if (orderedMatch) {
      flushParagraph();
      blocks.push(makeBlock("normal", orderedMatch[1], "number"));
      index += 1;
      continue;
    }
    paragraph.push(trimmed);
    index += 1;
  }
  flushParagraph();
  return blocks;
}

async function publishFile(client, filename) {
  const raw = readFileSync(join(CONTENT_DIR, filename), "utf8");
  const meta = parseMetadata(raw);
  const language = meta.language;
  const translationKey = meta.translationkey;
  const slug = meta.slug;
  const publishedId = `post-${translationKey}-${language}`;
  const draftId = `drafts.${publishedId}`;
  const body = markdownToPortableText(extractBody(raw));
  const hasKitchDo = JSON.stringify(body).includes("KitchDo");

  const existing = await client.fetch(`*[_id == $id][0]{coverImage, publishedAt}`, {
    id: publishedId,
  });

  const fields = {
    _type: "post",
    language,
    translationKey,
    title: meta.title,
    slug: { _type: "slug", current: slug },
    excerpt: meta.excerpt,
    seoTitle: meta.seotitle,
    seoDescription: meta.seodescription,
    category: meta.category,
    publishedAt: existing?.publishedAt || new Date(`${meta.publishedat}T09:00:00.000Z`).toISOString(),
    readTime: Number(meta.readtime),
    body,
    author: { _type: "reference", _ref: AUTHOR_ID },
  };
  if (existing?.coverImage) fields.coverImage = existing.coverImage;

  // Prefer draft + publish action (works with editor tokens that can publish).
  await client.createOrReplace({ ...fields, _id: draftId });

  try {
    await client.action({
      actionType: "sanity.action.document.publish",
      publishedId,
      draftId,
    });
    console.log(`PUBLISHED: [${language}] ${meta.title}`);
  } catch (actionError) {
    // Fallback: write published id directly.
    await client.createOrReplace({ ...fields, _id: publishedId });
    try {
      await client.delete(draftId);
    } catch {
      // ignore missing draft
    }
    console.log(`PUBLISHED (replace): [${language}] ${meta.title}`);
    console.log(`  action note: ${actionError instanceof Error ? actionError.message : actionError}`);
  }

  console.log(`  id: ${publishedId}`);
  console.log(`  kitchDo: ${hasKitchDo}`);
  console.log(`  blocks: ${body.length}`);
}

export default async function publishKitchDoChecklistUpdates() {
  const client = getCliClient({ apiVersion: "2024-01-01" });

  console.log("Publishing KitchDo checklist updates…\n");
  for (const filename of POST_FILES) {
    console.log(`Processing ${filename}…`);
    await publishFile(client, filename);
  }

  const verify = await client.fetch(
    `*[_type=="post" && translationKey in ["daily-kitchen-checklist-template","restaurant-opening-checklist-template"] && !(_id in path("drafts.**"))]{
      _id, language, "hasKitchDo": pt::text(body) match "*KitchDo*"
    } | order(_id)`,
  );
  console.log("\nVerify published:");
  console.log(JSON.stringify(verify, null, 2));
}

publishKitchDoChecklistUpdates().catch((error) => {
  console.error("Publish failed:", error);
  process.exit(1);
});
