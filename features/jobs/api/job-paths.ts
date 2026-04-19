export const JOB_PATHS = {
  list: "/jobs",
  detail: (id: string) => `/jobs/${id}` as const,
} as const
