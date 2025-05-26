import Button from "@/components/ui/Button"
import { Pencil, Trash2 } from "lucide-react"

export interface Tagline {
  id: string
  title: string
}

interface TaglineListProps {
  taglines: Tagline[]
  onEdit: (tagline: Tagline) => void
  onDelete: (id: string) => void
}

export default function TaglineList({ taglines, onEdit, onDelete }: TaglineListProps) {
  return (
    <div className="space-y-4 w-full max-w-[640px] px-2 sm:px-0 mx-0">
      {taglines.map((tagline) => (
        <div key={tagline.id} className="space-y-4">
          <div
            className="flex items-center justify-between"
            style={{
              width: "100%",
              maxWidth: "312px",
              height: "48px",
              borderRadius: "8px",
              border: "1px solid #D3D6DA",
              padding: "10px",
              gap: "10px",
              background: "#fff"
            }}
          >
            <span className="font-normal text-[16px] truncate">{tagline.title}</span>
            <div className="flex gap-[10px]">
              <Button variant="ghost" size="icon" onClick={() => onEdit(tagline)} className="h-8 w-8">
                <Pencil className="h-4 w-4" />
                <span className="sr-only">Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(tagline.id)}
                className="h-8 w-8 text-red-500 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete</span>
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}