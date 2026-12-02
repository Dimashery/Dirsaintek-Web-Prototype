import type { IconType } from "react-icons";

export type StatCardData = {
  id: string;
  label: string;
  value: string;
  Icon: IconType;
  trend: string;
  up: boolean; // true = tampil panah naik
  note: string;
};

export type TrendMonth = {
  month: string;
  previous: number; // tahun lalu
  current: number; // tahun ini
};

export type StatusSlice = {
  label: string;
  value: number;
  color: string;
};

export type SubmissionStatus = "Disetujui" | "Ditinjau" | "Revisi";

export type Submission = {
  id: string;
  name: string;
  requester: string;
  date: string;
  status: SubmissionStatus;
};

export type ActionItem = {
  id: string;
  count: string;
  title: string;
  linkLabel: string;
  href: string;
  tone: "green" | "amber" | "blue";
};