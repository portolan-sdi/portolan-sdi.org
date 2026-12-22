import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import test from "node:test";
import { NextRequest } from "next/server";
import {
  isGenericRegistryId,
  isUsableRegistryId,
  registryEntryExists,
  registryIdFromCatalog,
  registryIdFromCatalogId,
} from "../src/lib/catalog-submission";

test("the registry id comes from the root catalog id", async () => {
  let requestedUrl = "";
  const registryId = await registryIdFromCatalog(
    "https://example.org/releases/main/catalog.json",
    async (input) => {
      requestedUrl = input.toString();
      return Response.json({
        id: "madrid-datos-abiertos",
        title: "Catálogo de Datos Abiertos del Ayuntamiento de Madrid",
      });
    },
  );

  assert.equal(requestedUrl, "https://example.org/releases/main/catalog.json");
  assert.equal(registryId, "madrid-datos-abiertos");
});

test("catalog ids become safe registry file stems", () => {
  assert.equal(registryIdFromCatalogId(" Île de France / 2026 "), "ile-de-france-2026");
});

test("a missing catalog id cannot fall back to the URL folder", async () => {
  await assert.rejects(
    registryIdFromCatalog(
      "https://example.org/releases/main/catalog.json",
      async () => Response.json({ title: "Example" }),
    ),
    /no string id/,
  );
});

test("the website detects an existing registry id before branch creation", async () => {
  let authorization = "";
  const exists = await registryEntryExists(
    "https://api.github.com/repos/portolan-sdi/portolan-registry/contents/catalogs/example.yaml?ref=main",
    "installation-token",
    async (_input, init) => {
      authorization = new Headers(init?.headers).get("Authorization") ?? "";
      return Response.json({ name: "example.yaml" });
    },
  );

  assert.equal(exists, true);
  assert.equal(authorization, "Bearer installation-token");
});

test("a missing registry id remains available", async () => {
  const exists = await registryEntryExists(
    "https://api.github.com/example.yaml",
    "installation-token",
    async () => new Response(null, { status: 404 }),
  );

  assert.equal(exists, false);
});

test("only an exact generic id is generic", () => {
  assert.equal(isGenericRegistryId(registryIdFromCatalogId("My Catalog")), true);
  assert.equal(isGenericRegistryId("city-data"), false);
});

test("a typed registry id is refused, never repaired", () => {
  assert.equal(isUsableRegistryId("madrid-open-data"), true);
  assert.equal(isUsableRegistryId("a".repeat(80)), true);
  for (const id of [
    undefined, null, 7, ["madrid"], "", "catalog", "Madrid", "a--b", "-a", "a-",
    "a_b", "a b", "a\n", "../a", "a/b", "a.yaml", "a?ref=x", "\u00e1", "a".repeat(81),
  ]) {
    assert.equal(isUsableRegistryId(id), false, JSON.stringify(id));
  }
});

test("the submit route checks the url and takes a typed id only for a generic catalog id", async (t) => {
  const { privateKey } = generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs1", format: "pem" },
  });
  // The route reads its credentials at import.
  process.env.GITHUB_APP_ID = "1";
  process.env.GITHUB_INSTALLATION_ID = "1";
  process.env.GITHUB_PRIVATE_KEY = privateKey;
  const { POST } = await import("../src/app/api/submit-catalog/route");

  // Every request is answered here, so no test reaches GitHub.
  let catalogId: unknown;
  let requests: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request, init?: RequestInit) => {
    const url = input.toString();
    requests.push(`${init?.method ?? "GET"} ${url}`);
    if (url === "https://example.org/catalog.json") return Response.json({ id: catalogId });
    if (url.endsWith("/access_tokens")) return Response.json({ token: "t" });
    if (url.endsWith("/catalogs/taken.yaml?ref=main")) return Response.json({});
    if (url.endsWith("?ref=main")) return new Response(null, { status: 404 });
    if (url.endsWith("/git/ref/heads/main")) return Response.json({ object: { sha: "s" } });
    return Response.json({ html_url: "https://example.org/pr", number: 1 });
  });
  t.mock.method(console, "error", () => {});

  const submit = async (
    id: unknown,
    registryId?: unknown,
    url = "https://example.org/catalog.json",
    submitterEmail = "a@example.org",
  ) => {
    catalogId = id;
    requests = [];
    const response = await POST(
      new NextRequest("https://example.org/api/submit-catalog", {
        method: "POST",
        body: JSON.stringify({
          url,
          submitterEmail,
          registryId,
        }),
      }),
    );
    const file = requests.find((request) => request.startsWith("PUT "));
    return { status: response.status, body: await response.json(), file: file?.split("/").pop() };
  };

  for (const typed of [undefined, "data", "../x"]) {
    const refused = await submit("Catalog", typed);
    assert.equal(refused.status, 422);
    assert.deepEqual(refused.body, { code: "generic_id" });
    assert.equal(requests.length, 1, "no GitHub call");
  }

  const unreadable = await submit(undefined, "madrid");
  assert.equal(unreadable.status, 422);
  assert.deepEqual(unreadable.body, {});

  assert.equal((await submit("catalog", "taken")).status, 409);
  assert.equal((await submit("catalog", "madrid")).file, "madrid.yaml");
  assert.equal((await submit("own-id", "madrid")).file, "own-id.yaml");

  for (const gap of ["\n", "\r", "\t", " ", "\u0085", "\u2028"]) {
    const url = `https://example.org/a${gap}deprecated:${gap}x/catalog.json`;
    assert.equal((await submit("own-id", undefined, url)).status, 400, JSON.stringify(gap));
    assert.deepEqual(requests, [], "no outgoing request");

    const email = `a@example.org${gap}url:`;
    assert.equal((await submit("own-id", undefined, undefined, email)).status, 400, JSON.stringify(gap));
    assert.deepEqual(requests, [], "no outgoing request");
  }
});
