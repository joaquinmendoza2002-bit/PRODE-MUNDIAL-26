'use client'

import { useState, useTransition } from 'react'
import { Plus, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog'
import { EmojiPicker } from '@/components/emoji-picker'
import { crearGrupoAction } from '@/lib/actions'
import { EMOJIS_GRUPO } from '@/lib/constants'

export function CreateGroupDialog() {
  const [open, setOpen] = useState(false)
  const [emoji, setEmoji] = useState(EMOJIS_GRUPO[0])
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    formData.set('emoji', emoji)

    startTransition(async () => {
      const result = await crearGrupoAction(formData)
      if (result?.error) {
        toast.error(result.error)
      }
    })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Crear grupo
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Crear nuevo grupo</DialogTitle>
          <DialogDescription>
            Creá un grupo y compartí el link con tus amigos para que se unan.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="group-name">Nombre del grupo</Label>
            <Input
              id="group-name"
              name="name"
              placeholder="ej: Los Campeones"
              maxLength={30}
              required
              autoComplete="off"
            />
          </div>

          <div className="space-y-2">
            <Label>Avatar del grupo</Label>
            <div className="rounded-lg border p-3">
              <EmojiPicker emojis={EMOJIS_GRUPO} selected={emoji} onSelect={setEmoji} />
            </div>
            <p className="text-xs text-muted-foreground">
              Avatar seleccionado: <span className="text-xl">{emoji}</span>
            </p>
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={isPending}>
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creando...
                </>
              ) : (
                'Crear grupo'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
