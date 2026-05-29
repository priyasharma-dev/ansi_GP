"use client";

import { useMemo } from "react";

import datingConfig from "../config/datingConfig";
import datingData from "../data/datingData";

export default function useDatingSearch() {
  return useMemo(
    () => ({
      config: datingConfig,
      data: datingData,
    }),
    []
  );
}
