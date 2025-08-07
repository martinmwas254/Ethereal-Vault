import type { FileIcon, Folder, Share2, Trash2, Users } from "lucide-react"

export type File = {
  id: string
  name: string
  type: "folder" | "file"
  fileType?: "document" | "image" | "pdf" | "video" | "audio" | "other"
  owner: string
  modified: string
  size: string
  folder?: string
}

export const mockFiles: File[] = [
    {
        id: "1",
        name: "Ethereal Echoes.mp3",
        type: "file",
        fileType: "audio",
        owner: "shadcn",
        modified: "2024-07-29",
        size: "4.2 MB",
        folder: "music",
    },
    {
        id: "2",
        name: "Midnight Mirage.mp3",
        type: "file",
        fileType: "audio",
        owner: "shadcn",
        modified: "2024-07-28",
        size: "3.8 MB",
        folder: "music",
    },
    {
        id: "3",
        name: "Celestial Serenade.mp3",
        type: "file",
        fileType: "audio",
        owner: "shadcn",
        modified: "2024-07-27",
        size: "5.1 MB",
        folder: "music",
    },
    {
        id: "4",
        name: "Project Brief.pdf",
        type: "file",
        fileType: "pdf",
        owner: "Jane Doe",
        modified: "2024-07-25",
        size: "1.2 MB",
        folder: "documents",
    },
    {
        id: "8",
        name: "Q3 Financials.docx",
        type: "file",
        fileType: "document",
        owner: "shadcn",
        modified: "2024-07-26",
        size: "850 KB",
        folder: "documents",
    },
    {
        id: "5",
        name: "Summer Vacation.jpg",
        type: "file",
        fileType: "image",
        owner: "shadcn",
        modified: "2024-07-24",
        size: "2.5 MB",
        folder: "pictures",
    },
    {
        id: "9",
        name: "Team Photo.png",
        type: "file",
        fileType: "image",
        owner: "shadcn",
        modified: "2024-07-23",
        size: "3.1 MB",
        folder: "pictures",
    },
     {
        id: "6",
        name: "Company All-Hands.mp4",
        type: "file",
        fileType: "video",
        owner: "John Smith",
        modified: "2024-07-22",
        size: "128.7 MB",
        folder: "videos",
    },
    {
        id: "10",
        name: "Product Demo.mp4",
        type: "file",
        fileType: "video",
        owner: "shadcn",
        modified: "2024-07-21",
        size: "75.4 MB",
        folder: "videos",
    },
    {
        id: "7",
        name: "Client Contacts.csv",
        type: "file",
        fileType: "document",
        owner: "shadcn",
        modified: "2024-07-20",
        size: "300 KB",
        folder: "contacts",
    },
]
