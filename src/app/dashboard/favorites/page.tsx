
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/lib/services";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { HeartOff } from "lucide-react";

export default function FavoritesPage() {

    const favoriteServices = services.slice(0, 3);

    return (
        <Card>
            <CardHeader>
                <CardTitle>My Favorites</CardTitle>
                <CardDescription>A collection of your saved services and experiences.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                {favoriteServices.length > 0 ? (
                    favoriteServices.map(service => {
                        const serviceImage = PlaceHolderImages.find(img => img.id === service.slug);
                        return (
                            <Card key={service.id} className="flex items-center gap-4 p-4">
                                {serviceImage && (
                                    <Image
                                        src={serviceImage.imageUrl}
                                        alt={service.title}
                                        width={100}
                                        height={100}
                                        className="rounded-md object-cover"
                                    />
                                )}
                                <div className="flex-grow">
                                    <h3 className="font-semibold">{service.title}</h3>
                                    <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
                                </div>
                                <Button variant="ghost" size="icon">
                                    <HeartOff className="h-5 w-5 text-red-500" />
                                    <span className="sr-only">Remove from favorites</span>
                                </Button>
                            </Card>
                        )
                    })
                ) : (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">You haven't saved any favorites yet.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
