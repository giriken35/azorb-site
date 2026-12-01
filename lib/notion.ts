export interface NotionProduct {
  id: string
  name: string
  description: string
  price: string
  url: string
  category: string
  lastEditedTime: string
}

interface NotionRichTextItem {
  plain_text?: string
}

interface NotionPage {
  id: string
  last_edited_time?: string
  properties?: {
    ツール名?: {
      type?: string
      title?: NotionRichTextItem[]
    }
    アイデア詳細?: {
      type?: string
      rich_text?: NotionRichTextItem[]
    }
    価格設定?: {
      type?: string
      rich_text?: NotionRichTextItem[]
    }
    本番URL?: {
      type?: string
      url?: string | null
    }
    カテゴリ?: {
      type?: string
      select?: {
        name?: string | null
      } | null
    }
  }
}

interface NotionQueryResponse {
  results: NotionPage[]
  has_more: boolean
  next_cursor: string | null
}

function extractPlainText(items?: NotionRichTextItem[]): string {
  if (!Array.isArray(items)) return ""
  return items.map((item) => item.plain_text ?? "").join("").trim()
}

export async function getNotionProducts(): Promise<NotionProduct[]> {
  const apiKey = process.env.NOTION_API_KEY
  const databaseId = process.env.NOTION_DATABASE_ID

  if (!apiKey || !databaseId) {
    console.warn("[Notion] NOTION_API_KEY or NOTION_DATABASE_ID is not configured.")
    return []
  }

  try {
    const allPages: NotionPage[] = []
    let startCursor: string | undefined = undefined

    while (true) {
      const requestBody: Record<string, unknown> = {
        filter: {
          and: [
            {
              property: "ステータス",
              select: {
                equals: "完了",
              },
            },
            {
              property: "Azorb掲載",
              checkbox: {
                equals: true,
              },
            },
          ],
        },
        sorts: [
          {
            timestamp: "last_edited_time",
            direction: "descending",
          },
        ],
        page_size: 100,
      }

      if (startCursor) {
        requestBody.start_cursor = startCursor
      }

      const response = await fetch(
        `https://api.notion.com/v1/databases/${databaseId}/query`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Notion-Version": "2022-06-28",
            "Content-Type": "application/json",
          },
          body: JSON.stringify(requestBody),
          next: { revalidate: 3600 },
        }
      )

      if (!response.ok) {
        const errorText = await response.text().catch(() => "")
        console.error(
          `[Notion] Failed to query database: ${response.status} ${response.statusText}`,
          errorText
        )
        return []
      }

      const data = (await response.json()) as NotionQueryResponse
      if (Array.isArray(data.results)) {
        allPages.push(...data.results)
      }

      if (!data.has_more || !data.next_cursor) {
        break
      }
      startCursor = data.next_cursor
    }

    const products: NotionProduct[] = []

    for (const page of allPages) {
      const props = page.properties
      const url = props?.本番URL?.url?.trim() ?? ""
      if (!url) continue

      const name = extractPlainText(props?.ツール名?.title)
      if (!name) continue

      const description = extractPlainText(props?.アイデア詳細?.rich_text)
      const price = extractPlainText(props?.価格設定?.rich_text)
      const category = props?.カテゴリ?.select?.name?.trim() || "その他"

      products.push({
        id: page.id,
        name,
        description,
        price,
        url,
        category,
        lastEditedTime: page.last_edited_time ?? "",
      })
    }

    return products
  } catch (error) {
    console.error("[Notion] Unexpected error while fetching products:", error)
    return []
  }
}
