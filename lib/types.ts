export type Slide = {
  src: string;
  alt: string;
  caption: string;
  /** Show the whole photo (no cropping), with dark bars if needed. */
  fit?: boolean;
  /** CSS object-position, e.g. "50% 35%", to choose what stays in view when cropped. */
  position?: string;
};

export type Volunteer = {
  name: string;
  role: string;
  bio: string;
  initials: string;
  /** Path under /public, e.g. "/images/volunteers/khumbo-chilamwa.jpg". Leave out for an initials placeholder. */
  photo?: string;
};

export type Cohort = {
  title: string;
  photo: { src: string; alt: string; caption: string; width: number; height: number };
  names: string[];
};
