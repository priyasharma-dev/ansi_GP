"use client";

import { useMemo } from "react";

import babyShampooConfig from "../config/babyShampooConfig";
import babyShampooData from "../data/babyShampooData";

export default function useBabyShampooSearch() {
  return useMemo(
    () => ({
      config: babyShampooConfig,
      data: babyShampooData,
    }),
    [],
  );
}
