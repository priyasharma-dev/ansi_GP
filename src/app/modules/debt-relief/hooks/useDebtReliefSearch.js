"use client";

import { useMemo } from "react";

import debtReliefConfig from "../config/debtReliefConfig";
import debtReliefData from "../data/debtReliefData";

export default function useDebtReliefSearch() {
  return useMemo(
    () => ({
      config: debtReliefConfig,
      data: debtReliefData,
    }),
    []
  );
}
