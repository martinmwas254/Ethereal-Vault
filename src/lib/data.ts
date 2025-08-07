import type { FileIcon, Folder, Share2, Trash2, Users } from "lucide-react"

export type File = {
  id: string
  name: string
  type: "folder" | "file"
  fileType?: "document" | "image" | "pdf" | "video" | "audio" | "other"
  owner: string
  modified: string
  size: string
}

export const mockFiles: File[] = []
