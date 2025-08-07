import { CheckCircle2 } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PremiumPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)]">
            <Card className="w-full max-w-lg text-center p-6">
                <CardHeader>
                    <div className="flex justify-center mb-4">
                        <CheckCircle2 className="w-16 h-16 text-green-500" />
                    </div>
                    <CardTitle className="text-3xl">Congratulations, shadcn!</CardTitle>
                    <CardDescription className="text-lg">
                        You have successfully upgraded to Ethereal Vault Premium.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-6">
                        You now have access to 4TB of storage, an ad-free experience, and priority support.
                    </p>
                    <div className="p-4 rounded-lg border bg-secondary/50 mb-6">
                      <h3 className="text-lg font-bold">Premium Plan</h3>
                      <div className="flex justify-between items-center mt-2">
                        <p className="text-sm text-muted-foreground">4TB Storage</p>
                        <p className="text-sm font-bold">Ksh 5000 / month</p>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5 mt-4">
                        <div className="bg-primary h-2.5 rounded-full" style={{width: "1.6%"}}></div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">You are using 64GB of 4TB.</p>
                    </div>
                    <Button asChild>
                        <Link href="/dashboard">Go to Dashboard</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
