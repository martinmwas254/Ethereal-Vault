"use client"

import * as React from "react"
import {
  Download,
  File as FileIcon,
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  Folder,
  MoreHorizontal,
  PlusCircle,
  Search,
  Share2,
  Trash2,
  UploadCloud,
  FileUp,
  Link as LinkIcon,
} from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { mockFiles, type File } from "@/lib/data"
import { useToast } from "@/hooks/use-toast"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "./ui/badge"

const getFileIcon = (fileType?: string) => {
  switch (fileType) {
    case "folder":
      return <Folder className="h-5 w-5 text-sky-500" />
    case "document":
      return <FileText className="h-5 w-5 text-blue-500" />
    case "image":
      return <FileImage className="h-5 w-5 text-green-500" />
    case "pdf":
      return <FileText className="h-5 w-5 text-red-500" />
    case "video":
      return <FileVideo className="h-5 w-5 text-purple-500" />
    case "audio":
      return <FileAudio className="h-5 w-5 text-orange-500" />
    default:
      return <FileIcon className="h-5 w-5 text-gray-500" />
  }
}

export function FileBrowser({ folderName }: { folderName?: string }) {
  const [files, setFiles] = React.useState(() => {
    if (!folderName || folderName === 'dashboard') return [];
    return mockFiles.filter(file => file.folder === folderName);
  });
  const [searchTerm, setSearchTerm] = React.useState("")
  const [isUploadDialogOpen, setUploadDialogOpen] = React.useState(false)
  const [isShareDialogOpen, setShareDialogOpen] = React.useState(false)
  const [selectedFile, setSelectedFile] = React.useState<File | null>(null)
  const [uploadProgress, setUploadProgress] = React.useState(0)
  const [isUploading, setIsUploading] = React.useState(false)
  const [fileToUpload, setFileToUpload] = React.useState<FileList | null>(null)

  const { toast } = useToast()

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
  }

  const handleDelete = (id: string) => {
    setFiles(files.filter((file) => file.id !== id))
    toast({
      title: "File Deleted",
      description: "The file has been moved to the trash.",
      variant: "default",
    })
  }
  
  const handleUpload = () => {
    if (folderName === 'music' && fileToUpload) {
        const file = fileToUpload[0];
        if (file && file.type !== 'audio/mpeg') {
            toast({
                title: "Invalid File Type",
                description: "Only MP3 files are allowed in the Music folder.",
                variant: "destructive"
            })
            return;
        }
    }

    setIsUploading(true);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setUploadDialogOpen(false);
          setUploadProgress(0);
          setFileToUpload(null);
          toast({
            title: "Upload Complete",
            description: "Your file has been successfully uploaded.",
          });
          // Add the new file to the list
          if(fileToUpload) {
              const newFile: File = {
                  id: (files.length + 1).toString(),
                  name: fileToUpload[0].name,
                  type: 'file',
                  fileType: 'audio',
                  owner: 'shadcn',
                  modified: new Date().toISOString().split('T')[0],
                  size: `${(fileToUpload[0].size / (1024 * 1024)).toFixed(1)} MB`,
                  folder: folderName,
              }
              setFiles([...files, newFile])
          }
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  }

  const filteredFiles = files.filter((file) =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const renderEmptyState = () => (
    <div className="flex flex-col items-center justify-center py-16 text-center">
        <Folder className="h-16 w-16 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">No files in this folder</h3>
        <p className="mt-2 text-sm text-muted-foreground">
            Upload a file to get started.
        </p>
    </div>
    )

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search files..."
            className="pl-8 sm:w-full"
            onChange={handleSearch}
          />
        </div>
        <Dialog open={isUploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Upload File
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Upload a File</DialogTitle>
              <DialogDescription>
                Drag and drop your file here or click to browse.
                {folderName === 'music' && <p className="text-sm text-blue-500 mt-1">Only .mp3 files are allowed in this folder.</p>}
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted relative">
                <input 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                    onChange={(e) => setFileToUpload(e.target.files)}
                    accept={folderName === 'music' ? '.mp3' : undefined}
                />
                <UploadCloud className="w-10 h-10 text-muted-foreground" />
                <p className="mt-2 text-sm text-muted-foreground">
                    {fileToUpload ? fileToUpload[0].name : "Click or drag file to this area to upload"}
                </p>
            </div>
            {isUploading && <Progress value={uploadProgress} className="mt-2" />}
            <DialogFooter>
              <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>Cancel</Button>
              <Button onClick={handleUpload} disabled={isUploading || !fileToUpload}>
                {isUploading ? "Uploading..." : "Upload"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
     {filteredFiles.length === 0 ? renderEmptyState() : (
       <div className="border shadow-sm rounded-lg mt-4">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]"></TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Last Modified</TableHead>
              <TableHead>Size</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredFiles.map((file) => (
              <TableRow key={file.id}>
                <TableCell>
                  {getFileIcon(file.type === "folder" ? "folder" : file.fileType)}
                </TableCell>
                <TableCell className="font-medium">{file.name}</TableCell>
                <TableCell>{file.owner}</TableCell>
                <TableCell>{file.modified}</TableCell>
                <TableCell>{file.size}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => {
                        setSelectedFile(file)
                        setShareDialogOpen(true)
                      }}>
                        <Share2 className="mr-2 h-4 w-4" />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-500 focus:text-red-500 focus:bg-red-50"
                        onClick={() => handleDelete(file.id)}
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
     )}

       <Dialog open={isShareDialogOpen} onOpenChange={setShareDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Share {selectedFile?.name}</DialogTitle>
            <DialogDescription>
              Anyone with the link can view this file.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <div className="grid flex-1 gap-2">
                <Label htmlFor="link" className="sr-only">
                  Link
                </Label>
                <Input
                  id="link"
                  defaultValue={`https://etherealvault.com/share/${selectedFile?.id}`}
                  readOnly
                />
              </div>
              <Button type="submit" size="sm" className="px-3" onClick={() => toast({ title: "Link Copied!" })}>
                <span className="sr-only">Copy</span>
                <LinkIcon className="h-4 w-4" />
              </Button>
            </div>
             <div className="space-y-2">
                <Label htmlFor="password">Password (optional)</Label>
                <Input id="password" type="password" placeholder="Add a password for extra security" />
            </div>
          </div>
          <DialogFooter className="sm:justify-between">
             <div className="flex items-center space-x-2">
                <Badge variant="secondary">Expires in 7 days</Badge>
            </div>
            <Button variant="outline" onClick={() => setShareDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
