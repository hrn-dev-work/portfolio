import type { LucideIcon } from "lucide-react";

export type FeaturedSkillKey = "ddd" | "vibeCoding";
export type SkillCategoryKey = "languages" | "frontend" | "backend" | "infra";
export type ProjectKey =
  | "opsInboxApi"
  | "laravelOutboundApi"
  | "javaTraining"
  | "medicalApp"
  | "vulnerabilityPlatform"
  | "hrSystem";
export type WorkKey =
  | "reservation"
  | "stripeCheckout"
  | "aiMailTriage"
  | "formAutoReply"
  | "lineBot"
  | "invoicePdf"
  | "ecCsvSummary"
  | "webWatch"
  | "vbaToGas"
  | "caseManager"
  | "wordpressFix";
export type WorkCategory = "web" | "automation" | "wordpress";
export type CareerKey = "senior" | "midlevel" | "junior";

export type FeaturedSkillView = {
  key: FeaturedSkillKey;
  icon: LucideIcon;
  accent: string;
};

export type SkillItemView = {
  name: string;
  icon: LucideIcon;
};

export type SkillCategoryView = {
  key: SkillCategoryKey;
  icon: LucideIcon;
  items: SkillItemView[];
};

export type ProjectView = {
  key: ProjectKey;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
  demoNoteKey?: "demoNoteDb";
};

export type CareerView = {
  key: CareerKey;
};

export type WorkImage = {
  src: string;
  width: number;
  height: number;
};

export type WorkView = {
  key: WorkKey;
  category: WorkCategory;
  stack: string[];
  /** 自動テストの本数（README記載の値） */
  tests: number;
  /** 一覧の先頭に「代表作」として目立たせる */
  featured?: boolean;
  /** 公開準備中（画面画像なし）の作品 */
  inProgress?: boolean;
  repoUrl?: string;
  images: WorkImage[];
};
