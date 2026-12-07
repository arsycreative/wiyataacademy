import {
  buildPatternQuestions,
  type Question,
} from "@/modules/question-bank/domain/question";
import { perbandinganBatch1Drafts } from "./perbandingan-kuantitatif/perbandingan-batch-1";
import { perbandinganBatch2Drafts } from "./perbandingan-kuantitatif/perbandingan-batch-2";
import { perbandinganBatch3Drafts } from "./perbandingan-kuantitatif/perbandingan-batch-3";
import { perbandinganBatch4KecukupanOptimasiDrafts } from "./perbandingan-kuantitatif/perbandingan-batch-4-kecukupan-optimasi";
import { perbandinganBatch5TigaKuantitasDrafts } from "./perbandingan-kuantitatif/perbandingan-batch-5-tiga-kuantitas";

const allDrafts = [
  ...perbandinganBatch1Drafts,
  ...perbandinganBatch2Drafts,
  ...perbandinganBatch3Drafts,
  ...perbandinganBatch4KecukupanOptimasiDrafts,
  ...perbandinganBatch5TigaKuantitasDrafts,
];

export const perbandinganKuantitatifQuestions: readonly Question[] = buildPatternQuestions(
  "perbandingan-kuantitatif",
  allDrafts,
);
