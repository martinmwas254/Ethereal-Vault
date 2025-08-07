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

export const mockFiles: File[] = [
  {
    id: "1",
    name: "Project Documents",
    type: "folder",
    owner: "Me",
    modified: "2024-05-22",
    size: "2.1 GB",
  },
  {
    id: "2",
    name: "design-assets.zip",
    type: "file",
    fileType: "other",
    owner: "Jane Doe",
    modified: "2024-05-21",
    size: "512 MB",
  },
  {
    id: "3",
    name: "Vacation Photos",
    type: "folder",
    owner: "Me",
    modified: "2024-05-20",
    size: "5.4 GB",
  },
  {
    id: "4",
    name: "Annual-Report-2023.pdf",
    type: "file",
    fileType: "pdf",
    owner: "Me",
    modified: "2024-05-19",
    size: "12.3 MB",
  },
  {
    id: "5",
    name: "website-wireframes.fig",
    type: "file",
    fileType: "document",
    owner: "John Smith",
    modified: "2024-05-18",
    size: "78.6 MB",
  },
  {
    id: "6",
    name: "product-demo.mp4",
    type: "file",
    fileType: "video",
    owner: "Me",
    modified: "2024-05-17",
    size: "1.2 GB",
  },
  {
    id: "7",
    name: "system-logo.png",
    type: "file",
    fileType: "image",
    owner: "Me",
    modified: "2024-05-16",
    size: "850 KB",
  },
  {
    id: "8",
    name: "meeting-notes.docx",
    type: "file",
    fileType: "document",
    owner: "Me",
    modified: "2024-05-15",
    size: "256 KB",
  },
]
