import { type NextRequest, NextResponse } from "next/server"

import { buildHomepageMarkdown } from "@/lib/homepage-markdown"

const LLMS_LINK = '</llms.txt>; rel="alternate"; type="text/plain"'

function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) {
    return false
  }

  const parts = acceptHeader.split(",").map((part) => {
    const [rawMediaType, ...params] = part.trim().split(";")
    const mediaType = (rawMediaType ?? "").trim().toLowerCase()
    const qParam = params.find((param) => param.trim().startsWith("q="))
    const quality = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1
    return { mediaType, quality: Number.isFinite(quality) ? quality : 1 }
  })

  const markdown = parts.find((part) => part.mediaType === "text/markdown")
  if (!markdown || markdown.quality <= 0) {
    return false
  }

  const html = parts.find((part) => part.mediaType === "text/html")
  const star = parts.find((part) => part.mediaType === "*/*")
  const competing = Math.max(html?.quality ?? 0, star?.quality ?? 0)

  return markdown.quality >= competing
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === "/" && request.method === "GET" && prefersMarkdown(request.headers.get("accept"))) {
    return new NextResponse(buildHomepageMarkdown(), {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Vary: "Accept",
        Link: LLMS_LINK,
        "Cache-Control": "public, max-age=300",
      },
    })
  }

  if (pathname === "/") {
    const response = NextResponse.next()
    response.headers.set("Link", LLMS_LINK)
    response.headers.set("Vary", "Accept")
    return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/"],
}
