// decorative icon — next to visible text label; hidden automatically
<Icon icon={SearchIcon} />

// meaningful icon — only icon, no adjacent text
<Icon icon={CloseIcon} aria-label="Close dialog" />

// from 5.0.0-alpha.12 an element works too; its aria-label counts
<Icon icon={<CloseIcon aria-label="Close dialog" />} />
