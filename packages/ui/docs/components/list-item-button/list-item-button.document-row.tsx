import {ArchiveIcon} from '@sanity/icons/Archive'
import {CheckmarkCircleIcon} from '@sanity/icons/CheckmarkCircle'
import {EditIcon} from '@sanity/icons/Edit'
import {Badge, List} from '@sanity/ui'
import {useState} from 'react'

type Status = 'draft' | 'published' | 'archived'

type Document = {
  id: string
  title: string
  updatedAt: string
  thumbnailUrl: string
  status: Status
}

// Each status gets a matching icon and tone, so the state is never carried by color alone.
const STATUS_BADGE = {
  draft: {icon: EditIcon, tone: 'caution', text: 'Draft'},
  published: {icon: CheckmarkCircleIcon, tone: 'positive', text: 'Published'},
  archived: {icon: ArchiveIcon, tone: 'neutral', text: 'Archived'},
} as const

export function Example({documents}: {documents: Document[]}) {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <List>
      {documents.map((doc) => {
        const badge = STATUS_BADGE[doc.status]

        return (
          <List.Item key={doc.id}>
            <List.ItemButton
              onClick={() => setActiveId(doc.id)}
              current={activeId === doc.id}
              text={doc.title}
              subtext={doc.updatedAt}
              start={<List.ItemImage src={doc.thumbnailUrl} alt="" />}
              end={<Badge iconStart={badge.icon} tone={badge.tone} text={badge.text} />}
            />
          </List.Item>
        )
      })}
    </List>
  )
}
