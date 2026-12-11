import Link from 'next/link'
import { cva } from 'class-variance-authority'
import { Button } from '@/components/atoms/button'
import { Input } from '@/components/atoms/input'
import { Label } from '@/components/atoms/label'
import { cn } from '@/utils/tailwind'

const styles = {
  root: cva('bg-background text-foreground mx-auto max-w-3xl space-y-8 px-6 py-16'),
  title: cva('text-3xl font-bold'),
  description: cva('text-muted-foreground'),
  actions: cva('flex flex-wrap gap-4'),
  field: cva('max-w-sm space-y-2')
}

type FoundationSpecimenProps = {
  content: {
    title: string
    description: string
    primary: string
    secondary: string
    disabled: string
    label: string
    placeholder: string
    back: string
  }
}

const FoundationSpecimen = ({ content }: FoundationSpecimenProps) => {
  // jsx
  return (
    <main className={cn(styles.root())}>
      <h1 className={cn(styles.title())}>{content.title}</h1>
      <p className={cn(styles.description())}>{content.description}</p>
      <div className={cn(styles.actions())}>
        <Button asChild>
          <Link href="/plan">{content.primary}</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">{content.secondary}</Link>
        </Button>
        <Button disabled>{content.disabled}</Button>
      </div>
      <div className={cn(styles.field())}>
        <Label htmlFor="specimen-caption">{content.label}</Label>
        <Input id="specimen-caption" placeholder={content.placeholder} />
      </div>
      <Button variant="outline" asChild>
        <Link href="/plan">{content.back}</Link>
      </Button>
    </main>
  )
}

export { FoundationSpecimen }
