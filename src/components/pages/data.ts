export type DirectoryEntry = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  label: string;
};

export const stars: DirectoryEntry[] = [
  {
    slug: "sample-actor",
    name: "Sample Actor",
    category: "Actor",
    summary: "An illustrative performer profile for the VIN Stars directory.",
    label: "Demo profile",
  },
  {
    slug: "sample-actress",
    name: "Sample Actress",
    category: "Actress",
    summary: "An illustrative performer profile for the VIN Stars directory.",
    label: "Demo profile",
  },
  {
    slug: "sample-stage-artist",
    name: "Sample Stage Artist",
    category: "Performer",
    summary: "A sample profile representing a multidisciplinary performer.",
    label: "Demo profile",
  },
];

export const episodes: DirectoryEntry[] = [
  {
    slug: "the-first-step",
    name: "The First Step",
    category: "Creative journeys",
    summary: "A sample episode concept about beginnings and creative practice.",
    label: "Concept preview",
  },
  {
    slug: "building-with-purpose",
    name: "Building with Purpose",
    category: "Entrepreneurship",
    summary: "A sample episode concept about ideas, craft and persistence.",
    label: "Concept preview",
  },
  {
    slug: "behind-the-story",
    name: "Behind the Story",
    category: "Film & culture",
    summary: "A sample episode concept about the work behind a story.",
    label: "Concept preview",
  },
];

export const opportunities: DirectoryEntry[] = [
  {
    slug: "audition-preview",
    name: "Audition & open call preview",
    category: "Auditions",
    summary: "An example listing format for a future performer call.",
    label: "Preview only",
  },
  {
    slug: "creative-collaboration",
    name: "Creative collaboration preview",
    category: "Film projects",
    summary: "An example listing format for a future creative project.",
    label: "Preview only",
  },
  {
    slug: "brand-partnership",
    name: "Brand partnership preview",
    category: "Partnerships",
    summary: "An example listing format for a future brand opportunity.",
    label: "Preview only",
  },
  {
    slug: "founder-feature",
    name: "Founder story preview",
    category: "Business",
    summary: "An example listing format for a future entrepreneur feature.",
    label: "Preview only",
  },
];

export const entrepreneurs: DirectoryEntry[] = [
  {
    slug: "sample-studio",
    name: "Sample Studio",
    category: "Creative business",
    summary: "A fictional showcase entry demonstrating the directory format.",
    label: "Illustrative startup",
  },
  {
    slug: "sample-goods",
    name: "Sample Goods",
    category: "Consumer brand",
    summary: "A fictional showcase entry demonstrating the directory format.",
    label: "Illustrative startup",
  },
  {
    slug: "sample-ventures",
    name: "Sample Ventures",
    category: "Technology",
    summary: "A fictional showcase entry demonstrating the directory format.",
    label: "Illustrative startup",
  },
];
