"use client";

import { useMemo } from "react";

import AutoInsuranceWebsitesPanel from "./AutoInsuranceWebsitesPanel";

function getDisplayWebsites(websites = []) {
  if (!Array.isArray(websites) || websites.length === 0) {
    return [];
  }

  const trimmedWebsites =
    websites.length > 5 ? websites.slice(2, 7) : websites.slice(0, 5);

  return trimmedWebsites.map((website, index) => ({
    ...website,
    rank: index + 1,
  }));
}

export function InsuranceDefaultSidebar({
  content,
}) {
  const displayWebsites = useMemo(
    () => getDisplayWebsites(content?.topWebsites || []),
    [content?.topWebsites]
  );

  return (
    <AutoInsuranceWebsitesPanel
      title={content?.websitePanelTitle}
      websites={displayWebsites}
    />
  );
}

export default InsuranceDefaultSidebar;
