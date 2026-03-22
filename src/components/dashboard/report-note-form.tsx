"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { ReportCard } from "./report-card"

const schema = z.object({
  note: z.string().max(280, "Max 280 characters").optional(),
})

type FormValues = z.infer<typeof schema>

export function ReportNoteForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { note: "" },
  })

  return (
    <ReportCard
      title="Analyst note (react-hook-form demo)"
      description="Client-only — replace with a mutation when the API exists"
    >
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={handleSubmit(() => reset())}
      >
        <div className="flex-1 space-y-2">
          <Label htmlFor="report-note">Quick insight</Label>
          <Input
            id="report-note"
            placeholder="e.g. Pickleball demand spiking at Downtown after 6pm…"
            {...register("note")}
          />
          {errors.note ? (
            <p className="text-destructive text-xs">{errors.note.message}</p>
          ) : null}
        </div>
        <Button type="submit" variant="secondary">
          Save (clears form)
        </Button>
      </form>
    </ReportCard>
  )
}
