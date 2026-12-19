import { readFileSync, writeFileSync } from "node:fs";

const data = readFileSync("POSTS.json", "utf-8");
const posts = JSON.parse(data) as { posts: string[] };

writeFileSync("output.json", JSON.stringify(posts, null, 2) + "\n");
console.log(posts.posts.join("\n"));
