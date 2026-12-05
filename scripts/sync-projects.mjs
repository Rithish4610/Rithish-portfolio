import { mkdir, writeFile } from "node:fs/promises";

const USERNAME = "Rithish4610";
const TOKEN = process.env.PORTFOLIO_TOKEN;

if (!TOKEN) {
  throw new Error("PORTFOLIO_TOKEN is missing.");
}

const headers = {
  Authorization: `Bearer ${TOKEN}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
};

// Fetch all public repositories owned by the user
async function getRepositories() {
  const repositories = [];
  let page = 1;

  while (true) {
    const response = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&page=${page}&type=owner`,
      { headers }
    );

    if (!response.ok) {
      throw new Error(`GitHub REST API: ${response.status}`);
    }

    const data = await response.json();

    repositories.push(...data);

    if (data.length < 100) break;

    page++;
  }

  return repositories;
}

// Fetch pinned repositories using GraphQL
async function getPinnedRepositories() {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        pinnedItems(first: 6, types: [REPOSITORY]) {
          nodes {
            ... on Repository {
              name
              nameWithOwner
              description
              url
              homepageUrl
              stargazerCount
              forkCount
              updatedAt
              isPrivate
              isFork
              primaryLanguage {
                name
              }
              repositoryTopics(first: 20) {
                nodes {
                  topic {
                    name
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const response = await fetch(
    "https://api.github.com/graphql",
    {
      method: "POST",
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query,
        variables: {
          login: USERNAME,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`GitHub GraphQL API: ${response.status}`);
  }

  const result = await response.json();

  if (result.errors?.length) {
    throw new Error(JSON.stringify(result.errors));
  }

  return result.data.user.pinnedItems.nodes;
}

// Fetch both repository categories
const [repositories, pinned] = await Promise.all([
  getRepositories(),
  getPinnedRepositories(),
]);

const projects = new Map();

// Add pinned repositories first
for (const repo of pinned) {
  if (!repo || repo.isPrivate) continue;

  projects.set(repo.nameWithOwner.toLowerCase(), {
    name: repo.name,
    fullName: repo.nameWithOwner,
    description: repo.description,
    url: repo.url,
    homepage: repo.homepageUrl,
    language: repo.primaryLanguage?.name || "",
    stars: repo.stargazerCount,
    forks: repo.forkCount,
    updatedAt: repo.updatedAt,
    topics: repo.repositoryTopics.nodes.map(
      (item) => item.topic.name
    ),
    pinned: true,
    starred:
      repo.nameWithOwner.split("/")[0].toLowerCase() ===
        USERNAME.toLowerCase() &&
      repo.stargazerCount > 0,
  });
}

// Add owned repositories with at least one star
const starred = repositories
  .filter(
    (repo) =>
      !repo.private &&
      repo.owner.login.toLowerCase() ===
        USERNAME.toLowerCase() &&
      repo.stargazers_count > 0
  )
  .sort(
    (a, b) => b.stargazers_count - a.stargazers_count
  );

for (const repo of starred) {
  const key = repo.full_name.toLowerCase();

  // Prevent duplicate project cards
  if (projects.has(key)) {
    projects.get(key).starred = true;
    continue;
  }

  projects.set(key, {
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description,
    url: repo.html_url,
    homepage: repo.homepage,
    language: repo.language || "",
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    updatedAt: repo.updated_at,
    topics: repo.topics || [],
    pinned: false,
    starred: true,
  });
}

// Create the JSON file used by React
const output = {
  username: USERNAME,
  lastUpdated: new Date().toISOString(),
  projects: Array.from(projects.values()),
};

await mkdir("public", { recursive: true });

await writeFile(
  "public/github-projects.json",
  JSON.stringify(output, null, 2)
);

console.log("GitHub synchronization completed.");
console.log(`Total projects: ${output.projects.length}`);
console.log(`Pinned repositories: ${output.projects.filter(p => p.pinned).length}`);
console.log(`Starred repositories: ${output.projects.filter(p => p.starred).length}`);