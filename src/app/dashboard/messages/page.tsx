
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const mockMessages = [
    { id: 1, sender: "Host @ Premium Accommodation", subject: "Re: Your upcoming stay", preview: "We're excited to welcome you! Just confirming your check-in time...", timestamp: "2 hours ago", unread: true },
    { id: 2, sender: "Chillers Hub Support", subject: "Your booking is confirmed!", preview: "Thank you for booking the Open Bar experience. Your digital ticket is ready.", timestamp: "1 day ago", unread: false },
    { id: 3, sender: "Fun Zone VR Arcade", subject: "Special Offer for your next visit", preview: "Hi Jane, as a thank you, enjoy 20% off your next VR session with us!", timestamp: "3 days ago", unread: false },
]

export default function MessagesPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>My Messages</CardTitle>
                <CardDescription>Communications from hosts and Chillers Hub support.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {mockMessages.map(message => (
                        <div key={message.id} className={`flex items-start gap-4 p-4 rounded-lg border cursor-pointer hover:bg-muted/50 ${message.unread ? "bg-muted/30" : "bg-transparent"}`}>
                             <Avatar className="h-10 w-10 border">
                                <AvatarImage src={`https://picsum.photos/seed/${message.sender.replace(/\s/g, '-')}/100/100`} />
                                <AvatarFallback>{message.sender.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-grow">
                                <div className="flex justify-between items-center">
                                    <p className={`font-semibold ${message.unread ? 'text-primary' : ''}`}>{message.sender}</p>
                                    <p className="text-xs text-muted-foreground">{message.timestamp}</p>
                                </div>
                                <p className={`text-sm font-medium ${message.unread ? 'text-foreground' : 'text-muted-foreground'}`}>{message.subject}</p>
                                <p className="text-sm text-muted-foreground line-clamp-1">{message.preview}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
