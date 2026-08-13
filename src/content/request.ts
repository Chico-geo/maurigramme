/**
 * Project request form vocabulary. Budget and deadline are the requester's
 * own self-reported bands — not a claim about our pricing — so they are safe
 * to define with concrete figures, unlike the packages/services pricing
 * (ADR-023) which never invents a number that reads as *our* rate.
 */

export const budgetRanges = [
  "under-50k",
  "50k-150k",
  "150k-300k",
  "over-300k",
  "not-sure",
] as const;

export type BudgetRange = (typeof budgetRanges)[number];

export const deadlineOptions = [
  "asap",
  "within-month",
  "one-to-three-months",
  "flexible",
] as const;

export type DeadlineOption = (typeof deadlineOptions)[number];

/** Accepted upload types: PDF, common images, and Word documents. */
export const acceptedFileTypes = {
  "application/pdf": [0x25, 0x50, 0x44, 0x46], // %PDF
  "image/png": [0x89, 0x50, 0x4e, 0x47],
  "image/jpeg": [0xff, 0xd8, 0xff],
  "application/msword": [0xd0, 0xcf, 0x11, 0xe0],
  // .docx is a zip container (PK\x03\x04); shared with other Office Open XML
  // formats, but scoped to `.docx` by extension in the validator.
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [
    0x50, 0x4b, 0x03, 0x04,
  ],
} as const;

export const maxFileSizeBytes = 10 * 1024 * 1024; // 10 MB
