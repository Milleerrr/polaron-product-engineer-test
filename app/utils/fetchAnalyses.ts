import data from "../data/analyses.json";

import type { AnalysesData } from '../page'

export const fetchAnalyses = (): Promise<AnalysesData[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data as any), 2_00);
  });
};