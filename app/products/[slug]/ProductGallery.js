"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";

export default function ProductGallery({ productName, images }) {
  const galleryImages = useMemo(() => [...new Set((images || []).filter(Boolean))], [images]);
  const [active, setActive] = useState(0);
  const touchStart = useRef(null);

  if (!galleryImages.length) return null;

  const move = (direction) => {
    setActive((current) => (current + direction + galleryImages.length) % galleryImages.length);
  };

  const onTouchStart = (event) => {
    touchStart.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const end = event.changedTouches[0]?.clientX ?? touchStart.current;
    const delta = end - touchStart.current;
    if (Math.abs(delta) > 42) move(delta > 0 ? -1 : 1);
    touchStart.current = null;
  };

  return (
    <div className="gallery">
      <div className="gallery-main" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <Image
          className="main-product-image"
          src={galleryImages[active]}
          alt={`${productName} image ${active + 1}`}
          width={1200}
          height={800}
          priority
        />
        {galleryImages.length > 1 ? (
          <>
            <button className="gallery-arrow gallery-arrow-left" type="button" onClick={() => move(-1)} aria-label="Previous image">
              <ChevronLeft size={24} />
            </button>
            <button className="gallery-arrow gallery-arrow-right" type="button" onClick={() => move(1)} aria-label="Next image">
              <ChevronRight size={24} />
            </button>
          </>
        ) : null}
      </div>
      <div className="thumb-row" aria-label="Product image thumbnails">
        {galleryImages.map((image, index) => (
          <button
            className={index === active ? "thumb-button active" : "thumb-button"}
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show image ${index + 1}`}
          >
            <Image src={image} alt={`${productName} gallery ${index + 1}`} width={180} height={120} />
          </button>
        ))}
      </div>
    </div>
  );
}
