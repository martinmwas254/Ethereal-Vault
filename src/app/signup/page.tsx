"use client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import React from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Logo } from "@/components/icons/logo"
import { useToast } from "@/hooks/use-toast"
import { signInWithGoogle } from "@/lib/firebase"

export default function SignupPage() {
  const router = useRouter()
  const { toast } = useToast()

  const handleGoogleSignup = async () => {
    try {
      await signInWithGoogle()
      router.push("/dashboard")
    } catch (error) {
      console.error("Google signup failed", error)
      toast({
        title: "Signup Failed",
        description: "Could not sign you up with Google. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleEmailSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally handle email/password signup
    // For this prototype, we'll just navigate to the dashboard
    router.push("/dashboard");
  }


  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Logo className="w-16 h-16" />
            </div>
          <CardTitle className="text-xl">Create your Account</CardTitle>
          <CardDescription>
            Enter your information to create an account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleEmailSignup}>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="first-name">First name</Label>
                  <Input id="first-name" placeholder="Max" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name">Last name</Label>
                  <Input id="last-name" placeholder="Robinson" required />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" />
              </div>
              <Button type="submit" className="w-full">
                Create an account
              </Button>
            </div>
          </form>
          <Button variant="outline" className="w-full mt-4" onClick={handleGoogleSignup}>
            Sign up with Google
          </Button>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
