"use client";

import AutoInsuranceWebsitesPanel from "./AutoInsuranceWebsitesPanel";

export function InsuranceDefaultSidebar({
  content,
}) {
  return (
    <AutoInsuranceWebsitesPanel
      title={content?.websitePanelTitle}
      websites={content?.topWebsites || []}
    />
  );
}

export default InsuranceDefaultSidebar;
