import { EMAIL, SOCIALS, whatsappLink } from "@/lib/site";

/**
 * The HTML layout every Providiustech email uses. This is a copy of the
 * backend's app/services/email_layout.py (password resets, alerts): keep the
 * two in step.
 *
 * It follows the reader's theme: light card in light mode; navy card in dark
 * mode for clients that support prefers-color-scheme (Apple Mail, iOS Mail,
 * Outlook.com via [data-ogsc]). Gmail apps ignore that and invert colours
 * themselves but leave images and background-image alone, so the navy header,
 * the blue button and the icons carry their colour as background-image and
 * the white text on them is protected by the u + .body blend-mode rules.
 *
 * Layout is nested tables with inline styles (Gmail and Outlook drop most CSS),
 * and every value is escaped.
 */

const NAVY_950 = "#081323";
const NAVY_900 = "#0A192F";
const BLUE_800 = "#134988";
const BLUE_600 = "#1A6FD1";
const BLUE_300 = "#7EC0ED";
const BLUE_200 = "#BDDFF6";
const BLUE_100 = "#E1F0FB";
const BLUE_50 = "#F1F8FD";
const PAGE_LIGHT = "#EAF2FB";
const TEXT = NAVY_900;
const MUTED = "#4F6380";
const PANEL_DARK = "#10233F";
const RULE_DARK = "#1C3355";
const MUTED_DARK = "#8FA6C2";

const SITE_URL = "https://www.providiustech.com";
const ASSETS = `${SITE_URL}/img`;
const LOGO_URL = `${ASSETS}/logo.png`; // white wordmark, 720x135

const SOCIAL_LINKS: [string, string, string][] = [
  ["Facebook", SOCIALS.facebook, `${ASSETS}/email/facebook.png`],
  ["Instagram", SOCIALS.instagram, `${ASSETS}/email/instagram.png`],
  ["X", SOCIALS.x, `${ASSETS}/email/x.png`],
  ["WhatsApp", whatsappLink(), `${ASSETS}/email/whatsapp.png`],
];

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const HEADER_BG = `linear-gradient(135deg,${NAVY_900} 0%,${NAVY_900} 30%,${BLUE_800} 75%,${BLUE_600} 100%)`;
const SOLID_BLUE = `linear-gradient(${BLUE_600},${BLUE_600})`;

const DARK = [
  `.em-page{background:${NAVY_950}!important}`,
  `.em-card{background:${NAVY_900}!important}`,
  `.em-text{color:${BLUE_100}!important}`,
  `.em-strong{color:#FFFFFF!important}`,
  `.em-muted{color:${MUTED_DARK}!important}`,
  `.em-panel{background:${PANEL_DARK}!important;border-color:${RULE_DARK}!important}`,
  `.em-rule{border-color:${RULE_DARK}!important}`,
  `.em-link{color:${BLUE_300}!important}`,
  `.em-dot{color:${BLUE_300}!important}`,
];

const STYLE = `<style>
:root{color-scheme:light dark;supported-color-schemes:light dark}
@media (prefers-color-scheme: dark){${DARK.join("\n")}}
${DARK.map((r) => `[data-ogsc] ${r}`).join("\n")}
u + .body .gm-screen{background:#000;mix-blend-mode:screen}
u + .body .gm-diff{background:#000;mix-blend-mode:difference}
@media only screen and (max-width:620px){
.em-pad{padding-left:22px!important;padding-right:22px!important}
.em-h1{font-size:24px!important}
}
</style>`;

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
const e = escapeHtml;

export type EmailContent = {
  label: string; // small tag on the banner, e.g. "NEW LEAD"
  headline: string;
  preheader: string; // inbox preview text
  paragraphs?: string[];
  detailsTitle?: string;
  details?: [string, string][];
  noteTitle?: string;
  note?: string;
  /** Extra panels after the note, each a title and numbered steps (pre-call help guides). Not in the backend copy. */
  sections?: { title: string; steps: string[]; note?: string }[];
  buttonText?: string;
  buttonUrl?: string;
  afterButton?: string[];
  reason: string; // "You received this email because ..."
  /** "icons" (default) for clients; "text" for our team inboxes, which block images. */
  socials?: "icons" | "text";
};

const white = (inner: string) => `<div class="gm-screen"><div class="gm-diff">${inner}</div></div>`;

const p = (text: string, muted = false, size = 16) =>
  `<p class="${muted ? "em-muted" : "em-text"}" style="margin:0 0 16px;font-family:${FONT};font-size:${size}px;line-height:1.6;color:${muted ? MUTED : TEXT};">${e(text)}</p>`;

const panel = (inner: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 24px;"><tr><td class="em-panel" bgcolor="${BLUE_50}" style="background-color:${BLUE_50};border:1px solid ${BLUE_200};border-radius:12px;padding:20px 22px;">${inner}</td></tr></table>`;

const panelTitle = (text: string) =>
  `<p class="em-strong" style="margin:0 0 12px;font-family:${FONT};font-size:17px;font-weight:700;color:${NAVY_900};">${e(text)}</p>`;

const button = (text: string, url: string) => {
  const label = `<span style="font-family:${FONT};font-size:16px;font-weight:700;color:#FFFFFF;line-height:20px;">${e(text)}</span>`;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 24px;"><tr><td bgcolor="${BLUE_600}" style="border-radius:10px;background-color:${BLUE_600};background-image:${SOLID_BLUE};"><a href="${e(url)}" target="_blank" style="display:block;padding:14px 30px;text-decoration:none;border-radius:10px;color:#FFFFFF;">${white(label)}</a></td></tr></table>`;
};

const link = (href: string, text: string) =>
  `<a class="em-link" href="${e(href)}" target="_blank" style="color:${BLUE_600};text-decoration:underline;">${e(text)}</a>`;

// Icons for clients. Text buttons for the team inboxes: Gmail's app on our
// non-Google inboxes blocks every image until "Show images" is tapped, and
// text buttons still show there.
const socialRow = (cells: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 14px;"><tr>${cells}</tr></table>`;

const socialIcons = () =>
  socialRow(
    SOCIAL_LINKS.map(
      ([name, url, icon]) =>
        `<td style="padding:0 10px 4px 0;"><a href="${e(url)}" target="_blank"><img src="${icon}" width="32" height="32" alt="${name}" style="display:block;border:0;outline:none;width:32px;height:32px;color:${BLUE_600};font-family:${FONT};font-size:10px;"></a></td>`,
    ).join(""),
  );

const socialText = () =>
  socialRow(
    SOCIAL_LINKS.map(
      ([name, url]) =>
        `<td style="padding:0 8px 8px 0;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${BLUE_600}" style="border-radius:999px;background-color:${BLUE_600};background-image:${SOLID_BLUE};"><a href="${e(url)}" target="_blank" style="display:block;padding:7px 14px;text-decoration:none;color:#FFFFFF;">${white(`<span style="font-family:${FONT};font-size:13px;font-weight:700;color:#FFFFFF;line-height:16px;">${e(name)}</span>`)}</a></td></tr></table></td>`,
    ).join(""),
  );

export function renderEmail(c: EmailContent): string {
  let body = (c.paragraphs ?? []).map((t) => p(t)).join("");
  if (c.details?.length) {
    body += panel(
      (c.detailsTitle ? panelTitle(c.detailsTitle) : "") +
        c.details
          .map(
            ([k, v]) =>
              `<p class="em-text" style="margin:0 0 8px;font-family:${FONT};font-size:15px;line-height:1.55;color:${TEXT};"><strong class="em-strong" style="color:${NAVY_900};">${e(k)}:</strong> ${e(v)}</p>`,
          )
          .join(""),
    );
  }
  for (const sec of c.sections ?? []) {
    body += panel(
      panelTitle(sec.title) +
        sec.steps
          .map(
            (t, i) =>
              `<p class="em-text" style="margin:0 0 10px;font-family:${FONT};font-size:15px;line-height:1.6;color:${TEXT};"><strong class="em-strong" style="color:${NAVY_900};">${i + 1}.</strong> ${e(t)}</p>`,
          )
          .join("") +
        (sec.note ? `<p class="em-muted" style="margin:6px 0 0;font-family:${FONT};font-size:14px;line-height:1.6;color:${MUTED};">${e(sec.note)}</p>` : ""),
    );
  }
  if (c.note) {
    body += panel(
      (c.noteTitle ? panelTitle(c.noteTitle) : "") +
        `<p class="em-text" style="margin:0;font-family:${FONT};font-size:15px;line-height:1.6;color:${TEXT};white-space:pre-wrap;">${e(c.note)}</p>`,
    );
  }
  if (c.buttonText && c.buttonUrl) body += button(c.buttonText, c.buttonUrl);
  body += (c.afterButton ?? []).map((t) => p(t, true, 14)).join("");

  const label = `<span style="font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:1.5px;color:#FFFFFF;text-transform:uppercase;">${e(c.label)}</span>`;
  const headline = `<h1 class="em-h1" style="margin:0;font-family:${FONT};font-size:28px;line-height:1.25;font-weight:700;color:#FFFFFF;">${e(c.headline)}</h1>`;

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light dark">
<meta name="supported-color-schemes" content="light dark">
<title>${e(c.headline)}</title>
${STYLE}
</head>
<body class="body em-page" style="margin:0;padding:0;background-color:${PAGE_LIGHT};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${e(c.preheader)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table class="em-page" role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${PAGE_LIGHT}" style="background-color:${PAGE_LIGHT};">
<tr><td align="center" style="padding:28px 12px;">
<table class="em-card" role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="width:100%;max-width:600px;background-color:#FFFFFF;border-radius:18px;">
  <tr><td class="em-pad" bgcolor="${NAVY_900}" style="background-color:${NAVY_900};background-image:${HEADER_BG};border-radius:18px 18px 0 0;padding:30px 36px 38px;">
    <a href="${SITE_URL}" target="_blank" style="text-decoration:none;color:#FFFFFF;"><img src="${LOGO_URL}" width="168" height="32" alt="Providiustech" style="display:block;border:0;outline:none;width:168px;height:auto;color:#FFFFFF;font-family:${FONT};font-size:22px;font-weight:700;line-height:32px;"></a>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:34px 0 14px;"><tr>
      <td bgcolor="${BLUE_600}" style="background-color:${BLUE_600};background-image:${SOLID_BLUE};border-radius:6px;padding:6px 12px;">${white(label)}</td>
    </tr></table>
    ${white(headline)}
  </td></tr>
  <tr><td class="em-pad" style="padding:34px 36px 12px;">
    ${body}
  </td></tr>
  <tr><td class="em-pad" style="padding:0 36px 32px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="em-rule" style="border-top:1px solid ${BLUE_200};padding-top:24px;">
        <p class="em-strong" style="margin:0 0 12px;font-family:${FONT};font-size:15px;font-weight:700;color:${NAVY_900};">Follow Providiustech</p>
        ${c.socials === "text" ? socialText() : socialIcons()}
        <p class="em-text" style="margin:0 0 8px;font-family:${FONT};font-size:14px;line-height:1.6;color:${TEXT};">Need help? Email ${link(`mailto:${EMAIL}`, EMAIL)}</p>
        <p class="em-muted" style="margin:0;font-family:${FONT};font-size:13px;line-height:1.6;color:${MUTED};">${e(c.reason)}</p>
      </td>
    </tr></table>
  </td></tr>
</table>
<p class="em-muted" style="margin:18px 0 0;font-family:${FONT};font-size:12px;color:${MUTED};">&copy; Providiustech &nbsp;&middot;&nbsp; ${link(SITE_URL, "providiustech.com")}</p>
</td></tr>
</table>
</body>
</html>`;
}

/** Plain-text version of the same content, sent alongside the HTML. */
export function renderText(c: EmailContent): string {
  const lines = [c.headline, "", ...(c.paragraphs ?? []).flatMap((t) => [t, ""])];
  if (c.details?.length) lines.push(...(c.detailsTitle ? [c.detailsTitle] : []), ...c.details.map(([k, v]) => `${k}: ${v}`), "");
  for (const sec of c.sections ?? []) {
    lines.push(sec.title.toUpperCase(), ...sec.steps.map((t, i) => `${i + 1}. ${t}`), ...(sec.note ? [sec.note] : []), "");
  }
  if (c.note) lines.push(...(c.noteTitle ? [`${c.noteTitle}:`] : []), c.note, "");
  if (c.buttonText && c.buttonUrl) lines.push(`${c.buttonText}: ${c.buttonUrl}`, "");
  lines.push(...(c.afterButton ?? []).flatMap((t) => [t, ""]), "--", `Providiustech | ${SITE_URL} | ${EMAIL}`, c.reason);
  return lines.join("\n");
}
