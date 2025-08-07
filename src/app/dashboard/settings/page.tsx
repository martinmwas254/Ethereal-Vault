import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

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
            </div>
        </div>
    )
}
