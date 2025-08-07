import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { CheckIcon, Star } from "lucide-react"

export default function SettingsPage() {
    // This is a mock state. In a real app, you'd get this from your backend/auth.
    const isPremium = true; 

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Settings</h1>
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Storage</CardTitle>
                        <CardDescription>
                          You are using {isPremium ? '64 GB of 4 TB' : '64 GB of 256 GB'}.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Progress value={isPremium ? 1.6 : 25} aria-label="storage used" />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Privacy</CardTitle>
                        <CardDescription>
                            Manage your privacy settings.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="profile-public" className="flex flex-col space-y-1">
                                <span>Make Profile Public</span>
                                <span className="text-xs font-normal text-muted-foreground">
                                    Allow others to see your profile.
                                </span>
                            </Label>
                            <Switch id="profile-public" />
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                            <Label htmlFor="activity-status" className="flex flex-col space-y-1">
                                <span>Show Activity Status</span>
                                <span className="text-xs font-normal text-muted-foreground">
                                   Let others see when you are online.
                                </span>
                            </Label>
                            <Switch id="activity-status" defaultChecked />
                        </div>
                         <Separator />
                         <div className="flex items-center justify-between">
                            <Label htmlFor="targeted-ads" className="flex flex-col space-y-1">
                                <span>Targeted Advertising</span>
                                <span className="text-xs font-normal text-muted-foreground">
                                   Allow us to use your data for targeted ads.
                                </span>
                            </Label>
                            <Switch id="targeted-ads" disabled={isPremium} />
                        </div>
                        <Separator />
                         <div className="flex items-center justify-between">
                            <Label htmlFor="block-ads" className="flex flex-col space-y-1">
                                <span>Block All Ads</span>
                                <span className="text-xs font-normal text-muted-foreground">
                                   Enjoy an ad-free experience (premium feature).
                                </span>
                            </Label>
                            <Switch id="block-ads" checked={isPremium} disabled={!isPremium} />
                        </div>
                    </CardContent>
                </Card>
                
                {!isPremium && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Upgrade to Premium</CardTitle>
                            <CardDescription>
                                Get more storage and an ad-free experience.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-lg border bg-secondary/50">
                                <div>
                                    <h3 className="text-lg font-bold">Premium Plan</h3>
                                    <p className="text-sm text-muted-foreground">4TB Storage</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-2xl font-bold">Ksh 5000</p>
                                    <p className="text-xs text-muted-foreground">per month</p>
                                </div>
                            </div>
                            <ul className="space-y-2 text-sm text-muted-foreground">
                                <li className="flex items-center gap-2">
                                    <CheckIcon className="h-4 w-4 text-primary" />
                                    <span>4TB of secure storage</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckIcon className="h-4 w-4 text-primary" />
                                    <span>Ad-free experience</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckIcon className="h-4 w-4 text-primary" />
                                    <span>Priority support</span>
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" asChild>
                                <Link href="/dashboard/checkout">Upgrade Now</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                )}
            </div>
        </div>
    )
}
