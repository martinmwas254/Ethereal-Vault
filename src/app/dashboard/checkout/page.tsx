"use client"
import Link from "next/link"
import * as React from "react"
import { useRouter } from "next/navigation"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { CreditCard, KeyRound } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function CheckoutPage() {
    const [paymentMethod, setPaymentMethod] = React.useState("credit-card");
    const [isProcessing, setIsProcessing] = React.useState(false);
    const [isPinDialogOpen, setPinDialogOpen] = React.useState(false);
    const [pin, setPin] = React.useState("");
    const router = useRouter();
    const { toast } = useToast();

    const handleMpesaPayment = () => {
        if (pin !== '1234') {
            toast({
                title: "Incorrect PIN",
                description: "The M-Pesa PIN you entered is incorrect. Please try again.",
                variant: "destructive",
            });
            return;
        }

        setIsProcessing(true);
        setPinDialogOpen(false);
        toast({
            title: "Processing Payment",
            description: "Please wait while we confirm your M-Pesa payment.",
        });

        // Simulate a delay for the USSD push
        setTimeout(() => {
            setIsProcessing(false);
            router.push('/dashboard/premium');
        }, 3000);
    }

    const handlePayment = () => {
        if (paymentMethod === 'mpesa') {
            setPinDialogOpen(true);
        } else {
            // For credit card, we can just redirect for now
            setIsProcessing(true)
            setTimeout(() => {
                setIsProcessing(false)
                router.push('/dashboard/premium');
            }, 1000)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)]">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle>Checkout</CardTitle>
                    <CardDescription>
                        You are about to upgrade to the Ethereal Vault Premium plan.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6">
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

                    <div className="grid gap-4">
                        <Label>Payment Method</Label>
                        <div className="grid grid-cols-2 gap-4">
                            <Button variant={paymentMethod === 'credit-card' ? 'default' : 'outline'} onClick={() => setPaymentMethod('credit-card')} disabled={isProcessing}>
                                <CreditCard className="mr-2 h-4 w-4" />
                                Credit Card
                            </Button>
                             <Button variant={paymentMethod === 'mpesa' ? 'default' : 'outline'} onClick={() => setPaymentMethod('mpesa')} disabled={isProcessing}>
                                <svg xmlns="http://www.w3.org/2000/svg"  width="24" height="24" viewBox="0 0 16 16" fill="none" className="mr-2 h-4 w-4">
                                <path d="M12.247 9.873c0 .35-.113.666-.338.948-.225.282-.52.423-.885.423-.338 0-.63-.134-.878-.403-.247-.269-.37-.589-.37-.961 0-.325.088-.603.262-.836.175-.232.427-.348.756-.348.282 0 .523.091.721.273.2.182.299.42.299.704h.431zm-1.129 3.033c-.45 0-.85-.067-1.2-.2-.35-.134-.644-.33-.885-.59a2.3 2.3 0 01-.582-.885c-.134-.35-.2-.731-.2-1.144 0-.46.07-.881.211-1.265.14-.384.354-.711.639-.98.284-.27.62-.477.993-.62.373-.142.775-.214 1.207-.214.39 0 .742.052 1.058.157.316.105.59.27.82.494l-.324.384c-.182-.164-.38-.288-.59-.37a2.04 2.04 0 00-.672-.13c-.35 0-.663.07-.94.208-.276.139-.504.338-.684.598-.18.26-.27.568-.27.925 0 .373.102.692.308.956.205.264.48.396.822.396.225 0 .43-.046.615-.137.185-.091.35-.229.494-.415l.338.37c-.206.26-.46.463-.765.611-.304.148-.646.222-1.025.222zm-4.706-3.033c0 .35-.113.666-.338.948-.225.282-.52.423-.885.423-.338 0-.63-.134-.878-.403-.247-.269-.37-.589-.37-.961 0-.325.088-.603.262-.836.175-.232.427-.348.756-.348.282 0 .523.091.721.273.2.182.299.42.299.704h.431zm-1.128 3.033c-.45 0-.85-.067-1.2-.2-.35-.134-.644-.33-.885-.59a2.3 2.3 0 01-.582-.885c-.134-.35-.2-.731-.2-1.144 0-.46.07-.881.211-1.265.14-.384.354-.711.639-.98.284-.27.62-.477.993-.62.373-.142.775-.214 1.207-.214.39 0 .742.052 1.058.157.316.105.59.27.82.494l-.324.384c-.182-.164-.38-.288-.59-.37a2.04 2.04 0 00-.672-.13c-.35 0-.663.07-.94.208-.276.139-.504.338-.684.598-.18.26-.27.568-.27.925 0 .373.102.692.308.956.205.264.48.396.822.396.225 0 .43-.046.615-.137.185-.091.35-.229.494-.415l.338.37c-.206.26-.46.463-.765.611-.304.148-.646.222-1.025.222zm-3.264-5.326h.423V6.2h-.423v1.377zm-.05 1.545c-.015.11-.022.228-.022.353v.15h-.93v-.157c0-.282.048-.54.144-.773.097-.233.242-.423.438-.57l.47-.362V7.47h.416v.33l-.43.338c-.14.11-.25.242-.327.396-.076.153-.115.32-.115.498v.11zm1.745 2.158V6.2h-.423v3.85h.423v-.89h.015l.383.89h.445l-.423-.96.438-.89h-.463l-.398.863-.015-.863zm5.66 1.25H2.38V4.896h11.24v6.982h.001zM1.957 4.57h12.086V2.6H1.957v1.97zM0 1.957v12.086h16V1.957H0z" fill="currentColor"/>
                                </svg>
                                M-Pesa
                            </Button>
                        </div>
                    </div>
                     <Separator />
                    {paymentMethod === 'credit-card' && (
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="card-number">Card Number</Label>
                                <Input id="card-number" placeholder="**** **** **** ****" disabled={isProcessing}/>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="expiry">Expires</Label>
                                    <Input id="expiry" placeholder="MM/YY" disabled={isProcessing}/>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="cvc">CVC</Label>
                                    <Input id="cvc" placeholder="123" disabled={isProcessing}/>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="zip">ZIP</Label>
                                    <Input id="zip" placeholder="94103" disabled={isProcessing}/>
                                </div>
                            </div>
                        </div>
                    )}
                    {paymentMethod === 'mpesa' && (
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="phone-number">Phone Number</Label>
                                <Input id="phone-number" placeholder="0712 345 678" disabled={isProcessing}/>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                You will receive a prompt on your phone to complete the payment.
                            </p>
                        </div>
                    )}
                </CardContent>
                <CardFooter className="flex justify-between">
                     <Button variant="outline" asChild disabled={isProcessing}>
                        <Link href="/dashboard/settings">Cancel</Link>
                    </Button>
                    <Button onClick={handlePayment} disabled={isProcessing}>
                        {isProcessing ? 'Processing...' : 'Pay Ksh 5000'}
                    </Button>
                </CardFooter>
            </Card>

            <Dialog open={isPinDialogOpen} onOpenChange={setPinDialogOpen}>
                <DialogContent className="sm:max-w-xs">
                    <DialogHeader>
                        <DialogTitle>Enter M-Pesa PIN</DialogTitle>
                        <DialogDescription>
                            Enter your M-Pesa PIN to complete the payment of Ksh 5000.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="pin" className="sr-only">M-Pesa PIN</Label>
                            <Input id="pin" type="password" placeholder="****" value={pin} onChange={(e) => setPin(e.target.value)} />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setPinDialogOpen(false)}>Cancel</Button>
                        <Button onClick={handleMpesaPayment}>Confirm Payment</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
