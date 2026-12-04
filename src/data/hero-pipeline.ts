import type { Localized } from '../i18n/utils';

// The animated pipeline in the hero: how TicketOps goes from a commit to the
// database. Every stage is a fact from the TicketOps write-up
// (src/content/projects/*/ticketops.md), not an illustration.

export interface PipelineStage {
  /** Stage name, the same in every language. */
  name: string;
  detail: Localized;
}

export interface PipelineRuntime {
  provider: string;
  service: string;
}

export const heroPipeline = {
  /** Slug of the project the pipeline belongs to; the caption links to it. */
  project: 'ticketops',
  stages: [
    { name: 'commit', detail: { pt: 'main', en: 'main' } },
    // REVIEW(reinaldo): generated translation (EN details)
    { name: 'CI', detail: { pt: 'testes', en: 'tests' } },
    { name: 'build', detail: { pt: 'imagem :sha', en: 'image :sha' } },
    { name: 'deploy', detail: { pt: 'via WIF', en: 'via WIF' } },
  ] satisfies PipelineStage[],
  compute: { provider: 'Google Cloud', service: 'Cloud Run' } satisfies PipelineRuntime,
  link: 'mTLS',
  database: { provider: 'Oracle Cloud', service: 'Autonomous DB' } satisfies PipelineRuntime,
};
