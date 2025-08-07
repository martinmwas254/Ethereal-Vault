import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"

export default function BillingPage() {
    // This is a mock state. In a real app, you'd get this from your backend/auth.
    const isPremium = true;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Billing</h1>
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Current Plan</CardTitle>
                        <CardDescription>
                          You are currently on the {isPremium ? 'Premium' : 'Free'} plan.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <div className="flex items-center justify-between p-4 rounded-lg border bg-secondary/50">
                            <div>
                                {isPremium ? (
                                    <div className="flex items-center gap-2">
                                        <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                                        <h3 className="text-lg font-bold">Premium Plan</h3>
                                    </div>
                                ) : (
                                    <h3 className="text-lg font-bold">Free Plan</h3>
                                )}
                                <p className="text-sm text-muted-foreground pl-7">{isPremium ? '4TB' : '256GB'} Storage</p>
                            </div>
                            {!isPremium && (
                                <Button variant="outline" asChild>
                                    <Link href="/dashboard/settings">Upgrade</Link>
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Payment Methods</CardTitle>
                        <CardDescription>
                           Manage your saved payment methods.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8"><rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" /></svg>
                                <div>
                                    <p className="font-medium">Visa ending in 4242</p>
                                    <p className="text-sm text-muted-foreground">Expires 12/2026</p>
                                </div>
                            </div>
                            <Button variant="outline">Remove</Button>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button>Add Payment Method</Button>
                    </CardFooter>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Billing History</CardTitle>
                        <CardDescription>
                            View your past invoices and payments.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell>2024-06-01</TableCell>
                                    <TableCell>Premium Plan - Monthly</TableCell>
                                    <TableCell>Ksh 5000</TableCell>
                                    <TableCell><Badge>Paid</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm">Download</Button>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>2024-05-01</TableCell>
                                    <TableCell>Premium Plan - Monthly</TableCell>
                                    <TableCell>Ksh 5000</TableCell>
                                    <TableCell><Badge>Paid</Badge></TableCell>
                                     <TableCell className="text-right">
                                        <Button variant="outline" size="sm">Download</Button>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>2024-04-01</TableCell>
                                    <TableCell>Premium Plan - Monthly</TableCell>
                                    <TableCell>Ksh 5000</TableCell>
                                    <TableCell><Badge>Paid</Badge></TableCell>
                                     <TableCell className="text-right">
                                        <Button variant="outline" size="sm">Download</Button>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
