import { FileBrowser } from "@/components/file-browser";

export default function DashboardPage() {
    return (
        <div className="space-y-4">
            <h1 className="text-2xl font-bold">My Files</h1>
            <p className="text-muted-foreground">All your files in one place.</p>
            <FileBrowser folderName="dashboard" />
        </div>
    )
}
