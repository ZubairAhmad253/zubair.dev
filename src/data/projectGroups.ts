/** Filter buttons on the projects page (separate file, so the browser does not load all project texts) */
export const projectGroups = {
  react: "React & Next.js",
  cms: "WordPress & CMS",
  app: "Web Apps",
};

export type ProjectGroup = keyof typeof projectGroups;
