import {Badge, List} from '@sanity/ui'
import {useState} from 'react'

type Document = {
  id: string
  title: string
  updatedAt: string
  thumbnailUrl: string
  status: string
}

export function Example({documents}: {documents: Document[]}) {
  const [activeId, setActiveId] = useState<string | null>(null)

  return (
    <List>
      {documents.map((doc) => (
        <List.Item key={doc.id}>
          <List.ItemButton
            onClick={() => setActiveId(doc.id)}
            current={activeId === doc.id}
            text={doc.title}
            subtext={doc.updatedAt}
            start={<List.ItemImage src={doc.thumbnailUrl} alt="" />}
            end={<Badge>{doc.status}</Badge>}
          />
        </List.Item>
      ))}
    </List>
  )
}
