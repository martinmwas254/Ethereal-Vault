"use client"

import * as React from "react"
import Link from "next/link"
import {
  Contact,
  FileImage,
  FileText,
  FileVideo,
  Folder as FolderIcon,
  Music,
  PlusCircle,
  Plus,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type Folder = {
  name: string
  type: string
  icon: React.ReactNode
}

const getFolderIcon = (type: string, className?: string) => {
  switch (type) {
    case "music":
      return <Music className={className} />
    case "documents":
      return <FileText className={className} />
    case "pictures":
      return <FileImage className={className} />
    case "videos":
      return <FileVideo className={className} />
    case "contacts":
      return <Contact className={className} />
    default:
      return <FolderIcon className={className} />
  }
}

const initialFolders: Folder[] = [
  {
    name: "Music",
    type: "music",
    icon: getFolderIcon("music", "h-10 w-10 text-pink-500"),
  },
  {
    name: "Documents",
    type: "documents",
    icon: getFolderIcon("documents", "h-10 w-10 text-blue-500"),
  },
  {
    name: "Pictures",
    type: "pictures",
    icon: getFolderIcon("pictures", "h-10 w-10 text-green-500"),
  },
  {
    name: "Videos",
    type: "videos",
    icon: getFolderIcon("videos", "h-10 w-10 text-purple-500"),
  },
  {
    name: "Contacts",
    type: "contacts",
    icon: getFolderIcon("contacts", "h-10 w-10 text-orange-500"),
  },
]

export default function FoldersPage() {
  const [folders, setFolders] = React.useState<Folder[]>(initialFolders)
  const [isCreateDialogOpen, setCreateDialogOpen] = React.useState(false)
  const [newFolderName, setNewFolderName] = React.useState("")
  const [newFolderType, setNewFolderType] = React.useState("documents")

  const handleCreateFolder = () => {
    if (newFolderName.trim() === "") return

    const newFolder: Folder = {
      name: newFolderName,
      type: newFolderType,
      icon: getFolderIcon(
        newFolderType,
        "h-10 w-10 text-gray-500"
      ),
    }

    setFolders([...folders, newFolder])
    setNewFolderName("")
    setNewFolderType("documents")
    setCreateDialogOpen(false)
  }

  const handlePlusClick = (e: React.MouseEvent, folderName: string) => {
    e.preventDefault();
    e.stopPropagation();
    // Here you would trigger the upload dialog, potentially pre-filled for the selected folder
    alert(`Upload to ${folderName}`);
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Folders</h1>
        <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Folder
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Folder</DialogTitle>
              <DialogDescription>
                Choose a name and type for your new folder.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g. My Music"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  Type
                </Label>
                <Select
                  value={newFolderType}
                  onValueChange={setNewFolderType}
                >
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select a folder type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="music">Music</SelectItem>
                    <SelectItem value="documents">Documents</SelectItem>
                    <SelectItem value="pictures">Pictures</SelectItem>
                    <SelectItem value="videos">Videos</SelectItem>
                    <SelectItem value="contacts">Contacts</SelectItem>
                    <SelectItem value="default">Default</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateFolder}>Create</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <p className="text-muted-foreground">Your folders are listed here.</p>
      <div className="grid gap-4 mt-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {folders.map((folder) => (
          <Link key={folder.name} href={`/dashboard/folders/${folder.name.toLowerCase()}`} className="group block">
            <Card className="cursor-pointer hover:shadow-lg transition-shadow relative">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {folder.name}
                </CardTitle>
                <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => handlePlusClick(e, folder.name)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center pt-4">
                  {folder.icon}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
