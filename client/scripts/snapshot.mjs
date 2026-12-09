// Build-time snapshot of the API's public content (projects + experience), written to
// src/data/snapshot.json and bundled into the site so pages render instantly; the hooks still
// fetch live data afterwards and replace it.
//
// Runs automatically before `npm run build` (the "prebuild" script). Never fails the build: if
// the API can't be reached or returns something unexpected, it writes an empty snapshot and the
// site falls back to loading everything live (skeletons, cold-start notice).
//
// Site status ("open to work") is deliberately NOT snapshotted: it must always reflect the live
// value, never a stale one from the last deploy.

import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT_FILE = resolve(ROOT, "src/data/snapshot.json");

// Generous: the build may be the request that wakes a scaled-to-zero API
const TIMEOUT_MS = 60_000;
const ATTEMPTS = 2;

// Only public, read-only GET endpoints belong here: whatever is fetched ships in the bundle
const ENDPOINTS = {
    projects: "/api/projects",
    experience: "/api/experience"
};

// CI passes VITE_API_URL as an env var; locally fall back to the .env files Vite would load
const apiUrl = process.env.VITE_API_URL
    ?? loadEnv(process.env.NODE_ENV ?? "production", ROOT, "VITE_").VITE_API_URL;

async function fetchJson(path)
{
    let lastError;

    for (let attempt = 1; attempt <= ATTEMPTS; attempt++)
    {
        try
        {
            const response = await fetch(new URL(path, apiUrl), { signal: AbortSignal.timeout(TIMEOUT_MS) });

            if (!response.ok)
            {
                throw new Error(`HTTP ${response.status}`);
            }

            return await response.json();
        }
        catch (error)
        {
            lastError = error;
            console.warn(`[snapshot] ${path} attempt ${attempt}/${ATTEMPTS} failed: ${error.message}`);
        }
    }

    throw lastError;
}

// Shape checks: a malformed response must not ship as content
function isProjectList(value)
{
    return Array.isArray(value) && value.every((p) =>
        typeof p?.id === "number" && typeof p.title === "string" && Array.isArray(p.skills) && Array.isArray(p.media));
}

function isExperienceList(value)
{
    return Array.isArray(value) && value.every((e) =>
        typeof e?.id === "number" && typeof e.organisation === "string" && Array.isArray(e.highlights) && Array.isArray(e.skills));
}

async function writeSnapshot(snapshot)
{
    await mkdir(dirname(OUT_FILE), { recursive: true });
    await writeFile(OUT_FILE, JSON.stringify(snapshot) + "\n");
}

async function main()
{
    if (!apiUrl)
    {
        console.warn("[snapshot] VITE_API_URL not set; writing an empty snapshot");
        await writeSnapshot({});
        return;
    }

    const snapshot = {};

    // Each endpoint is independent: one failing doesn't drop the other
    const [projects, experience] = await Promise.allSettled([
        fetchJson(ENDPOINTS.projects),
        fetchJson(ENDPOINTS.experience)
    ]);

    if (projects.status === "fulfilled" && isProjectList(projects.value))
    {
        snapshot.projects = projects.value;
    }
    else
    {
        console.warn("[snapshot] projects skipped (unreachable or unexpected shape)");
    }

    if (experience.status === "fulfilled" && isExperienceList(experience.value))
    {
        snapshot.experience = experience.value;
    }
    else
    {
        console.warn("[snapshot] experience skipped (unreachable or unexpected shape)");
    }

    await writeSnapshot(snapshot);
    console.log(`[snapshot] wrote ${snapshot.projects?.length ?? 0} projects, ${snapshot.experience?.length ?? 0} experience entries from ${apiUrl}`);
}

main().catch(async (error) =>
{
    console.warn(`[snapshot] unexpected error, writing an empty snapshot: ${error.message}`);
    await writeSnapshot({});
});
