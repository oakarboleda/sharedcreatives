import { engagements } from "@/lib/engagements"
import { faqAnswerText, faqs } from "@/lib/faqs"
import { SITE, SITE_PAGES } from "@/lib/site"

export function buildHomepageMarkdown(): string {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.shortDescription}`,
    "",
    SITE.description,
    "",
    `Contact: [${SITE.email}](mailto:${SITE.email})`,
    "",
    "## Pages",
    "",
  ]

  for (const page of SITE_PAGES) {
    lines.push(`- [${page.title}](${SITE.url}${page.path === "/" ? "/" : page.path}): ${page.summary}`)
  }

  lines.push("", "## Pricing", "")

  for (const engagement of [engagements.project, engagements.retainer]) {
    lines.push(`### ${engagement.label}`, "", engagement.body, "")
    for (const option of engagement.options) {
      lines.push(`- **${option.name}** (${option.timeline}, ${option.budget}): ${option.description}`)
    }
    lines.push("")
  }

  lines.push("## FAQ", "")
  for (const item of faqs) {
    lines.push(`### ${item.question}`, "", faqAnswerText(item), "")
  }

  return `${lines.join("\n").trim()}\n`
}
