export interface Project {
  slug: string;
  title: string;
  /** One line under the title: what the thing is and who it was for. */
  context: string;
  /** The short stack shown at the right of the project's row in the list. */
  hint: string;
  summary: string;
  technologies: string[];
  /** Omitted when the project has no website to screenshot. */
  image?: string;
  /** Stands in for the screenshot when there is none. */
  plate?: { rows: { label: string; value: string }[]; note: string };
  /** Omitted when there is no number worth showing. */
  figure?: { value: string; label: string };
  link: string;
  linkLabel: string;
}
