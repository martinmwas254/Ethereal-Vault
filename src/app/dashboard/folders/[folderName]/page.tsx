"use client"

import { FileBrowser } from "@/components/file-browser";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Folder } from "lucide-react";

export default function FolderPage({ params }: { params: { folderName: string } }) {
    const folderName = decodeURIComponent(params.folderName);

    const capitalizedFolderName = folderName.charAt(0).toUpperCase() + folderName.slice(1);

    return (
        <div>
            <Breadcrumb className="mb-4">
                <BreadcrumbList>
                    <BreadcrumbItem>
                    <BreadcrumbLink href="/dashboard/folders">Folders</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                    <BreadcrumbPage>
                        <div className="flex items-center gap-2">
                            <Folder className="h-4 w-4" />
                            {capitalizedFolderName}
                        </div>
                    </BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <h1 className="text-2xl font-bold">Files in {capitalizedFolderName}</h1>
            <p className="text-muted-foreground">Manage files within this folder.</p>
            <div className="mt-8">
              <FileBrowser folderName={folderName} />
            </div>
        </div>
    )
}
