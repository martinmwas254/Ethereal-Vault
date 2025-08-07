"use client"

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from "@/hooks/use-toast"

export default function ProfilePage() {
  const { toast } = useToast()
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [firstName, setFirstName] = React.useState("");
  const [lastName, setLastName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [avatar, setAvatar] = React.useState("https://placehold.co/100x100");
  const [fallback, setFallback] = React.useState("U");


  React.useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
        const user = JSON.parse(storedUser);
        setFirstName(user.firstName || "");
        setLastName(user.lastName || "");
        setEmail(user.email || "");
        setAvatar(user.avatar || "https://placehold.co/100x100");

        const newFallback = (user.firstName ? user.firstName.charAt(0) : "") + (user.lastName ? user.lastName.charAt(0) : "");
        setFallback(newFallback || "U");
    }
  }, []);


  const handleSaveChanges = () => {
    const updatedUser = { firstName, lastName, email, avatar };
    localStorage.setItem("user", JSON.stringify(updatedUser));

    // Also update the fallback for the nav
    const newFallback = (firstName ? firstName.charAt(0) : "") + (lastName ? lastName.charAt(0) : "");
    setFallback(newFallback || "U");


    toast({
      title: "Profile Updated",
      description: "Your personal information has been saved.",
    });
  }

  const handlePictureChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newAvatarUrl = reader.result as string;
        setAvatar(newAvatarUrl);
        const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
        const updatedUser = { ...storedUser, avatar: newAvatarUrl };
        localStorage.setItem("user", JSON.stringify(updatedUser));
         toast({
          title: "Profile Picture Updated",
          description: "Your new picture has been set.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePicture = () => {
    const defaultAvatar = "https://placehold.co/100x100";
    setAvatar(defaultAvatar);
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    const updatedUser = { ...storedUser, avatar: defaultAvatar };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    toast({
      title: "Profile Picture Removed",
      description: "Your picture has been reset to the default.",
    });
  };

  const triggerFileSelect = () => fileInputRef.current?.click();


  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>
              Update your personal details and profile picture.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handlePictureChange}
              className="hidden"
              accept="image/*"
            />
            <div className="flex items-center space-x-4 mb-6">
              <Avatar className="h-20 w-20">
                <AvatarImage src={avatar} data-ai-hint="person" />
                <AvatarFallback>{fallback}</AvatarFallback>
              </Avatar>
              <div className="flex gap-2">
                <Button variant="outline" onClick={triggerFileSelect}>Change Picture</Button>
                <Button variant="destructive" onClick={handleRemovePicture}>Remove Picture</Button>
              </div>
            </div>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Your first name"/>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Your last name"/>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com"/>
              </div>
            </form>
          </CardContent>
          <CardFooter>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
