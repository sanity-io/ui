import { Badge, List } from '@sanity/ui'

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
