/** `simple` is the home page version; `full` is the one on the project detail page. */
export type DiagramVariant = 'simple' | 'full';

/** Why one part of the architecture is there. Comes from the project's frontmatter. */
export interface DiagramNote {
  /** Id of the part in the diagram, e.g. `cloud-run`. */
  node: string;
  /** Product name, shown as the note's title. */
  name: string;
  note: string;
}

/** Interface text the diagram needs, already in the page's language. */
export interface DiagramLabels {
  /** Appended to a part's name to form its button label: "Cloud Run: why it's here". */
  why: string;
  close: string;
}

export interface DiagramProps {
  variant: DiagramVariant;
  notes: readonly DiagramNote[];
  labels: DiagramLabels;
}

/** Which cloud a part belongs to; it sets the highlight color. */
export type Cloud = 'gcp' | 'oci' | 'neutral';

/** Clickable area over one part of a drawing, in the drawing's viewBox units. */
export interface Hotspot {
  node: string;
  cloud: Cloud;
  x: number;
  y: number;
  w: number;
  h: number;
}
