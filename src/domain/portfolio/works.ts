import type { WorkView } from "./types";

const repo = (name: string) => `https://github.com/hrn-dev-work/${name}`;

/**
 * 制作実績（受託を想定した見本アプリ）。並び順がそのまま一覧の表示順。
 * 画像は public/works/ 配下。1枚目がカードの表紙になる。
 */
export const workViews: WorkView[] = [
  {
    key: "reservation",
    category: "web",
    featured: true,
    stack: ["Laravel 13", "PHP 8.3", "Blade", "SQLite / MySQL", "PHPUnit"],
    tests: 37,
    repoUrl: repo("portfolio-reservation-laravel"),
    images: [
      { src: "/works/reservation/1-calendar.png", width: 1280, height: 820 },
      { src: "/works/reservation/2-booking.png", width: 1280, height: 940 },
      { src: "/works/reservation/3-double-booking.png", width: 1280, height: 800 },
      { src: "/works/reservation/4-customer.png", width: 1280, height: 640 }
    ]
  },
  {
    key: "stripeCheckout",
    category: "web",
    featured: true,
    stack: ["Laravel 13", "PHP 8.3", "Stripe Checkout", "Webhook", "PHPUnit"],
    tests: 19,
    repoUrl: repo("portfolio-stripe-checkout-laravel"),
    images: [
      { src: "/works/stripe/1-form.png", width: 1280, height: 800 },
      { src: "/works/stripe/2-success.png", width: 1280, height: 800 },
      { src: "/works/stripe/3-admin.png", width: 1280, height: 800 }
    ]
  },
  {
    key: "aiMailTriage",
    category: "automation",
    featured: true,
    stack: ["Google Apps Script", "Gmail", "Claude API", "Node.js"],
    tests: 44,
    repoUrl: repo("portfolio-ai-mail-triage-gas"),
    images: [
      { src: "/works/ai-mail-triage/2-log.png", width: 1262, height: 680 },
      { src: "/works/ai-mail-triage/1-inbox.png", width: 2495, height: 801 },
      { src: "/works/ai-mail-triage/3-draft.png", width: 2495, height: 592 }
    ]
  },
  {
    key: "formAutoReply",
    category: "automation",
    stack: ["Google Apps Script", "Googleフォーム", "Slack", "Node.js"],
    tests: 14,
    repoUrl: repo("portfolio-form-auto-reply-gas"),
    images: [
      { src: "/works/form-auto-reply/2-auto-reply.png", width: 980, height: 490 },
      { src: "/works/form-auto-reply/1-form.png", width: 690, height: 1195 },
      { src: "/works/form-auto-reply/3-sheet.png", width: 1365, height: 157 }
    ]
  },
  {
    key: "lineBot",
    category: "automation",
    stack: ["Google Apps Script", "LINE Messaging API", "スプレッドシート", "Node.js"],
    tests: 45,
    repoUrl: repo("portfolio-line-bot-gas"),
    images: [
      { src: "/works/line-bot/0-cover.png", width: 1600, height: 1000 },
      { src: "/works/line-bot/1-faq.png", width: 433, height: 530 },
      { src: "/works/line-bot/2-reservation.png", width: 711, height: 1270 },
      { src: "/works/line-bot/3-sheet.png", width: 660, height: 90 }
    ]
  },
  {
    key: "invoicePdf",
    category: "automation",
    stack: ["Google Apps Script", "Googleドキュメント", "Gmail", "Node.js"],
    tests: 30,
    repoUrl: repo("portfolio-invoice-pdf-gas"),
    images: [
      { src: "/works/invoice/2-invoice-pdf.png", width: 806, height: 704 },
      { src: "/works/invoice/1-lines.png", width: 660, height: 551 },
      { src: "/works/invoice/3-issue-log.png", width: 760, height: 193 }
    ]
  },
  {
    key: "ecCsvSummary",
    category: "automation",
    stack: ["Google Apps Script", "CSV（UTF-8 / Shift_JIS）", "スプレッドシート", "Node.js"],
    tests: 44,
    repoUrl: repo("portfolio-ec-csv-summary-gas"),
    images: [
      { src: "/works/ec-csv/3-summary.png", width: 1030, height: 693 },
      { src: "/works/ec-csv/1-before-csv.png", width: 1720, height: 480 },
      { src: "/works/ec-csv/2-unified.png", width: 1060, height: 528 }
    ]
  },
  {
    key: "webWatch",
    category: "automation",
    stack: ["Google Apps Script", "UrlFetchApp", "スプレッドシート", "Slack", "Node.js"],
    tests: 31,
    repoUrl: repo("portfolio-web-watch-gas"),
    images: [
      { src: "/works/web-watch/0-cover.png", width: 1600, height: 1000 },
      { src: "/works/web-watch/2-latest.png", width: 1040, height: 298 },
      { src: "/works/web-watch/3-notice-log.png", width: 1056, height: 120 }
    ]
  },
  {
    key: "vbaToGas",
    category: "automation",
    stack: ["Excel VBA", "Google Apps Script", "Node.js", "Python"],
    tests: 11,
    repoUrl: repo("portfolio-excel-vba-to-gas"),
    images: [
      { src: "/works/vba-to-gas/3-diff-check.png", width: 980, height: 440 },
      { src: "/works/vba-to-gas/1-vba.png", width: 900, height: 870 },
      { src: "/works/vba-to-gas/2-gas-result.png", width: 990, height: 151 }
    ]
  },
  {
    key: "caseManager",
    category: "automation",
    stack: ["Google Apps Script", "スプレッドシート", "Node.js"],
    tests: 0,
    images: [
      { src: "/works/case-manager/2-input-check.png", width: 1280, height: 800 },
      { src: "/works/case-manager/1-menu.png", width: 1280, height: 800 },
      { src: "/works/case-manager/3-monthly-summary.png", width: 1280, height: 800 }
    ]
  },
  {
    key: "wordpressFix",
    category: "wordpress",
    stack: ["WordPress", "Contact Form 7", "子テーマ（CSS / PHP）", "WP-CLI"],
    tests: 7,
    repoUrl: repo("portfolio-wordpress-form-fix"),
    images: [
      { src: "/works/wordpress/1-mobile-before-after.png", width: 1540, height: 1590 },
      { src: "/works/wordpress/2-form-before-after.png", width: 1540, height: 1590 },
      { src: "/works/wordpress/3-mail-before-after.png", width: 1100, height: 1110 }
    ]
  }
];

export const workCategories = ["web", "automation", "wordpress"] as const;
