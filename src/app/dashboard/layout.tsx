"use client"
import Link from "next/link"
import {
  Folder,
  Home,
  LifeBuoy,
  PanelLeft,
  Settings,
  Share2,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { UserNav } from "@/components/user-nav"
import { Logo } from "@/components/icons/logo"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-60 flex-col border-r bg-background sm:flex">
        <nav className="flex flex-col h-full">
          <div className="flex h-16 items-center border-b px-6">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 font-semibold"
            >
              <Logo className="h-6 w-6" />
              <span className="">Ethereal Vault</span>
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <nav className="grid items-start px-4 text-sm font-medium">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary"
              >
                <Home className="h-4 w-4" />
                My Files
              </Link>
              <Link
                href="/dashboard/shared"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Share2 className="h-4 w-4" />
                Shared
              </Link>
              <Link
                href="/dashboard/folders"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Folder className="h-4 w-4" />
                Folders
              </Link>
              <Link
                href="/dashboard/trash"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Trash2 className="h-4 w-4" />
                Trash
              </Link>
            </nav>
          </div>
          <div className="mt-auto p-4">
            <Card>
              <CardHeader className="p-4">
                <CardTitle>Storage</CardTitle>
                <CardDescription>
                  You are using 64 GB of 256 GB.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <Progress value={25} aria-label="25% used" />
              </CardContent>
            </Card>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" className="w-full justify-start gap-3 mt-4">
                  <LifeBuoy className="h-4 w-4" />
                  Support
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>AI-Powered Support</SheetTitle>
                  <SheetDescription>
                    Have a question? Ask our AI assistant. We're here to help you get the most out of Ethereal Vault.
                  </SheetDescription>
                </SheetHeader>
                <div className="py-4">
                  {/* AI Support Chat UI would go here */}
                   <p className="text-sm text-muted-foreground">Support chat functionality coming soon.</p>
                </div>
              </SheetContent>
            </Sheet>

            <Button variant="ghost" className="w-full justify-start gap-3 mt-1">
              <Settings className="h-4 w-4" />
              Settings
            </Button>
          </div>
        </nav>
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <nav className="grid gap-6 text-lg font-medium">
                <Link
                  href="/dashboard"
                  className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
                >
                  <Logo className="h-5 w-5 transition-all group-hover:scale-110" />
                  <span className="sr-only">Ethereal Vault</span>
                </Link>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                >
                  <Home className="h-5 w-5" />
                  My Files
                </Link>
                <Link
                  href="/dashboard/shared"
                  className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                >
                  <Share2 className="h-5 w-5" />
                  Shared
                </Link>
                <Link
                  href="/dashboard/folders"
                  className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                >
                  <Folder className="h-5 w-5" />
                  Folders
                </Link>
                <Link
                  href="/dashboard/trash"
                  className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="h-5 w-5" />
                  Trash
                </Link>
                 <Link
                  href="#"
                  className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                >
                  <Settings className="h-5 w-5" />
                  Settings
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
          
          <div className="relative ml-auto flex-1 md:grow-0">
            {/* Search will be added in file-browser */}
          </div>
          <UserNav />
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          {children}
        </main>
      </div>
    </div>
  )
}
