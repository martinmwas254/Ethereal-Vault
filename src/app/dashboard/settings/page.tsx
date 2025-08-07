import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

export default function SettingsPage() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Settings</h1>
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Storage</CardTitle>
                        <CardDescription>
                          You are using 64 GB of 256 GB.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Progress value={25} aria-label="25% used" />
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
                            <Switch id="targeted-ads" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
