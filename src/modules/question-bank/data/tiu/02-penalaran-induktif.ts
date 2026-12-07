import {
  buildPatternQuestions,
  type Question,
} from "@/modules/question-bank/domain/question";
import { penalaranInduktifBatch1Drafts } from "./penalaran-induktif/penalaran-induktif-batch-1";
import { penalaranInduktifBatch2Drafts } from "./penalaran-induktif/penalaran-induktif-batch-2";

const allDrafts = [
  ...penalaranInduktifBatch1Drafts,
  ...penalaranInduktifBatch2Drafts,
];

export const penalaranInduktifQuestions: readonly Question[] = buildPatternQuestions(
  "penalaran-induktif",
  allDrafts,
);
