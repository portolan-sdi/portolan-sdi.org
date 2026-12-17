"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { COMMUNITY_LINKS } from "@/lib/site";
import { PageHero } from "./page-hero";
import { SiteShell } from "./site-rail";
import { Ltr, ProseLink } from "./ui";

// Community. It owns the `/community` route.
//
// The page states how the project is governed today and how to join its
// spaces. The top bar and the footer point their "Slack" link here instead
// of at the channel URL directly. That URL only resolves for someone
// already signed into the Cloud-Native Geo workspace.
//
// The Google Group is the one door into the weekly meeting and the Slack
// channel. Joining it puts the meeting on the reader's calendar right away
// and adds the reader to Slack within about a week. A reader already in
// that workspace gets a direct link at the end.

const GOVERNANCE_URL =
  "https://github.com/portolan-sdi/portolan-ops/blob/main/policies/CONTRIBUTING.md#governance-and-decision-making";

function groupLink(chunks: ReactNode) {
  return <ProseLink href={COMMUNITY_LINKS.googleGroup}>{chunks}</ProseLink>;
}

function githubLink(chunks: ReactNode) {
  return <ProseLink href={COMMUNITY_LINKS.github}>{chunks}</ProseLink>;
}

function pscLink(chunks: ReactNode) {
  return <ProseLink href={GOVERNANCE_URL}>{chunks}</ProseLink>;
}

function slackLink(chunks: ReactNode) {
  return <ProseLink href={COMMUNITY_LINKS.slack}>{chunks}</ProseLink>;
}

// "Cloud-Native Geo Slack" is a pure-Latin workspace name, so it stays
// left-to-right and in order inside Arabic prose.
function cngChunk(chunks: ReactNode) {
  return <Ltr>{chunks}</Ltr>;
}

export function CommunityPage() {
  const t = useTranslations("community");

  return (
    <SiteShell>
      <PageHero title={t("title")}>
        <p className="mt-6 text-lead text-balance">{t("lead")}</p>
      </PageHero>

      <section className="px-[var(--p-pad-section-x)] pb-[var(--p-pad-section-y)] pt-[clamp(28px,3.5vw,48px)]">
        <div className="mx-auto max-w-[68ch]">
          <p className="text-body leading-[1.7] text-p-ink-2 text-pretty">
            {t.rich("intro1", { psc: pscLink })}
          </p>

          <p className="mt-4 text-body leading-[1.7] text-p-ink-2 text-pretty">
            {t.rich("intro2", {
              github: githubLink,
              cng: cngChunk,
              group: groupLink,
            })}
          </p>

          <ul className="mt-4 list-disc ps-6 text-body leading-[1.7] text-p-ink-2 marker:text-p-ink-3">
            <li className="mt-2 text-pretty">{t("calendarItem")}</li>
            <li className="mt-2 text-pretty">
              {t.rich("slackItem", { cng: cngChunk })}
            </li>
          </ul>

          <p className="mt-6 text-body leading-[1.7] text-p-ink-2 text-pretty">
            {t.rich("alreadyMember", { slack: slackLink })}
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
