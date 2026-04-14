"use client";

import { useRef, useState } from "react";

type Slide = {
  title: string;
  image: string;
};

type DraggableConsultationSliderProps = {
  slides: Slide[];
};

export default function DraggableConsultationSlider({
  slides,
}: DraggableConsultationSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;

    event.preventDefault();
    setIsDragging(true);
    isDraggingRef.current = true;
    startXRef.current = event.clientX;
    startScrollLeftRef.current = trackRef.current.scrollLeft;

    trackRef.current.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;

    event.preventDefault();
    const delta = event.clientX - startXRef.current;
    trackRef.current.scrollLeft = startScrollLeftRef.current - delta;
  };

  const stopDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;

    setIsDragging(false);
    isDraggingRef.current = false;

    if (trackRef.current.hasPointerCapture(event.pointerId)) {
      trackRef.current.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div className="consultation-slider-wrap" aria-label="Etapas da consulta">
      <div
        ref={trackRef}
        className={`consultation-track ${isDragging ? "is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
      >
        {slides.map((slide) => (
          <article className="consultation-card" key={slide.title}>
            <img
              src={slide.image}
              alt={slide.title}
              loading="lazy"
              draggable={false}
              onDragStart={(event) => event.preventDefault()}
            />
            <div className="consultation-card-caption">
              <p>{slide.title}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
