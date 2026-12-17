
import { useState, useEffect, useRef } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react'

interface ProductGalleryProps {
  images: string[]
  productName: string
  activeImage: string
  onImageChange: (image: string) => void
}

export default function ProductGallery({
  images,
  productName,
  activeImage,
  onImageChange,
}: ProductGalleryProps) {
  const [zoomOpen, setZoomOpen] = useState(false)

  const dialogRef = useRef<HTMLDialogElement>(null)

  const activeIndex = Math.max(0, images.indexOf(activeImage))
  const displayedImage = images[activeIndex]

  function nextImage() {
    onImageChange(images[(activeIndex + 1) % images.length])
  }

  function previousImage() {
    onImageChange(images[(activeIndex - 1 + images.length) % images.length])
  }

  useEffect(() => {
    const dialog = dialogRef.current

    if (zoomOpen && dialog && !dialog.open) {
      dialog.showModal()
    }

    if (!zoomOpen && dialog?.open) {
      dialog.close()
    }
  }, [zoomOpen])

  if (images.length === 0) {
    return (
      <div className="flex aspect-[3/4] items-center justify-center bg-neutral-200 text-sm text-brand-muted">
        Image unavailable
      </div>
    )
  }

  return (
    <div className="w-full">

      {/* Main Product Image */}
      <div className="group relative aspect-[3/4] overflow-hidden bg-neutral-200">

        <img
          src={displayedImage}
          alt={`${productName} - View ${activeIndex + 1}`}
          className="h-full w-full object-cover"
        />

        {/* Zoom Button */}
        <button
          type="button"
          aria-label="Enlarge product image"
          onClick={() => setZoomOpen(true)}
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm transition-colors hover:bg-neutral-100"
        >
          <Maximize2 size={19} />
        </button>

        {/* Image Navigation */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={previousImage}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-sm"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              aria-label="Next image"
              onClick={nextImage}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-sm"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-2 text-[10px] tracking-widest">
          {activeIndex + 1} / {images.length}
        </div>

      </div>

      {/* Image Thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-3">

          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              aria-label={`View product image ${index + 1}`}
              aria-pressed={activeIndex === index}
              onClick={() => onImageChange(image)}
              className={`aspect-[3/4] overflow-hidden border-2 transition-colors ${
                activeIndex === index
                  ? 'border-brand-black'
                  : 'border-transparent hover:border-neutral-400'
              }`}
            >
              <img
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}

        </div>
      )}

      {/* Full-Screen Image Viewer */}
      <dialog
        ref={dialogRef}
        onClose={() => setZoomOpen(false)}
        className="fixed inset-0 m-auto h-dvh max-h-none w-screen max-w-none bg-black p-5 text-white backdrop:bg-black"
      >

        <div className="relative flex h-full items-center justify-center">

          <button
            type="button"
            autoFocus
            aria-label="Close image viewer"
            onClick={() => setZoomOpen(false)}
            className="absolute right-0 top-0 z-10 rounded-full bg-white/15 p-3 hover:bg-white/25"
          >
            <X size={26} />
          </button>

          <img
            src={displayedImage}
            alt={productName}
            className="max-h-full max-w-full object-contain"
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={previousImage}
                className="absolute left-0 rounded-full bg-white/15 p-3"
              >
                <ChevronLeft size={28} />
              </button>

              <button
                type="button"
                aria-label="Next image"
                onClick={nextImage}
                className="absolute right-0 rounded-full bg-white/15 p-3"
              >
                <ChevronRight size={28} />
              </button>
            </>
          )}

        </div>

      </dialog>

    </div>
  )
}
