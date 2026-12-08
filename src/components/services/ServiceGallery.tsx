import { useState } from "react";
import { Expand } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ServicePhoto } from "@/data/servicePhotos";

interface ServiceGalleryProps {
  serviceTitle: string;
  photos: ServicePhoto[];
}

export function ServiceGallery({ serviceTitle, photos }: ServiceGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const activePhoto = selectedPhoto === null ? null : photos[selectedPhoto];

  return (
    <div className="mt-10">
      <h2 className="font-heading text-2xl font-bold sm:text-3xl">A Closer Look at {serviceTitle}</h2>
      <p className="mt-2 text-sm text-body sm:text-base">Explore the preparation, tools and finishes involved. Tap a photo to enlarge it.</p>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setSelectedPhoto(index)}
            className={`group relative overflow-hidden rounded-xl border border-border bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${index === 0 ? "col-span-2 aspect-[16/9] sm:col-span-1 sm:row-span-2 sm:aspect-auto sm:min-h-[21rem]" : "aspect-[4/3]"}`}
            aria-label={`Enlarge photo ${index + 1}: ${photo.alt}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md backdrop-blur-sm transition-transform group-hover:scale-105" aria-hidden="true">
              <Expand className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>

      <Dialog open={selectedPhoto !== null} onOpenChange={(open) => { if (!open) setSelectedPhoto(null); }}>
        <DialogContent className="max-h-[92vh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto p-3 sm:p-5">
          {activePhoto && (
            <>
              <DialogTitle className="pr-8 text-base sm:text-lg">{serviceTitle} — Photo {(selectedPhoto ?? 0) + 1}</DialogTitle>
              <DialogDescription className="sr-only">{activePhoto.alt}</DialogDescription>
              <div className="flex min-h-0 items-center justify-center overflow-hidden rounded-lg bg-muted">
                <img src={activePhoto.src} alt={activePhoto.alt} className="max-h-[75vh] w-full object-contain" />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
