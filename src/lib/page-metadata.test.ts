import { metadata as blog } from "@/app/blog/page";
import { metadata as oss } from "@/app/oss/page";
import { metadata as projects } from "@/app/projects/page";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const pages = { "/blog": blog, "/projects": projects, "/oss": oss };

for (const [route, metadata] of Object.entries(pages)) {
  test(`${route} sets its own title, description, and share preview`, () => {
    const { title, description, openGraph, twitter } = metadata;

    assert.ok(title, "missing title");
    assert.ok(description, "missing description");
    assert.equal(openGraph?.title, title);
    assert.equal(openGraph?.description, description);
    assert.equal(openGraph?.url, `https://alexkates.dev${route}`);
    assert.ok(openGraph?.images, "missing Open Graph image");
    assert.equal(twitter?.title, title);
    assert.equal(twitter?.description, description);
    assert.ok(twitter?.images, "missing Twitter image");
  });
}

test("index pages do not share titles or descriptions", () => {
  const all = Object.values(pages);

  assert.equal(new Set(all.map(({ title }) => title)).size, all.length);
  assert.equal(new Set(all.map(({ description }) => description)).size, all.length);
});

test("resume lists each skills category as its own item", () => {
  const resume = readFileSync("public/resume.md", "utf8");
  const skills = resume.match(/^## Technical Skills\n\n([\s\S]*?)\n\n## /m)?.[1];

  assert.ok(skills, "missing Technical Skills section");
  for (const line of skills.split("\n")) {
    assert.match(line, /^- [^:]+: .+/);
  }
});

test("resume keeps consecutive plain lines apart with hard breaks", () => {
  const lines = readFileSync("public/resume.md", "utf8").split("\n");
  const isPlain = (line: string | undefined) => Boolean(line?.trim()) && !/^[-#]/.test(line ?? "");

  lines.forEach((line, index) => {
    if (isPlain(line) && isPlain(lines[index + 1])) assert.match(line, / {2}$/, `line ${index + 1} runs into the next one`);
  });
});
