"use client";

import { useRef, useState } from "react";
import type { Media } from "@/payload-types";

import AngleLeft from "@/components/icons/AngleLeft";
import AngleRight from "@/components/icons/AngleRight";

export default function Gallery({ images, className = "", aspectRatio = 16 / 9 }: { images: Media[]; className?: string; aspectRatio?: number }) {
	const trackRef = useRef<HTMLDivElement>(null);
	const [index, setIndex] = useState(0);
	const targetRef = useRef(0); // where the track is headed, so quick repeated clicks don't get lost mid-scroll

	const last = images.length - 1;

	function goTo(i: number) {
		const track = trackRef.current;
		if (!track) return;

		targetRef.current = Math.max(0, Math.min(i, last));

		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		track.scrollTo({ left: targetRef.current * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
	}

	function step(direction: 1 | -1) {
		goTo(targetRef.current + direction);
	}

	// keep the counter in sync when people swipe or scroll the track themselves
	function handleScroll() {
		const track = trackRef.current;
		if (track) setIndex(Math.round(track.scrollLeft / track.clientWidth));
	}

	function handleScrollEnd() {
		const track = trackRef.current;
		if (track) targetRef.current = Math.round(track.scrollLeft / track.clientWidth);
	}

	function handleKeyDown(e: React.KeyboardEvent) {
		if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
			e.preventDefault();
			step(e.key === "ArrowRight" ? 1 : -1);
		}
	}

	const arrow = "absolute top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full border border-surface-border bg-backdrop/80 text-header backdrop-blur-sm cursor-pointer transition-opacity hover:bg-surface-hover disabled:pointer-events-none disabled:opacity-0 focus-visible:outline-2 focus-visible:outline-purple-400";

	return (
		<section className={`gallery my-6 ${className}`} aria-roledescription="carousel" aria-label="Image gallery">
			<div className="relative overflow-hidden rounded-xl border border-surface-border bg-surface">
				<div ref={trackRef} onScroll={handleScroll} onScrollEnd={handleScrollEnd} onKeyDown={handleKeyDown} tabIndex={0} aria-label="Images, use the arrow keys to move between them" className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-purple-400">
					{images.map((image, i) => {
						// images that (nearly) match the frame fill it edge to edge, the rest are letterboxed
						const fills = !!image.width && !!image.height && Math.abs(image.width / image.height / aspectRatio - 1) < 0.03;

						return (
							<div key={image.id} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${images.length}`} style={{ aspectRatio }} className="flex w-full shrink-0 snap-center items-center justify-center">
								{/* eslint-disable-next-line @next/next/no-img-element -- matches how Payload renders other post images */}
								<img src={image.url ?? ""} alt={image.alt ?? ""} width={image.width ?? undefined} height={image.height ?? undefined} loading={i === 0 ? "eager" : "lazy"} className={`size-full ${fills ? "object-cover" : "object-contain"}`} />
							</div>
						);
					})}
				</div>

				<button type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous image" className={`${arrow} left-3`}>
					<AngleLeft className="size-4" />
				</button>

				<button type="button" onClick={() => step(1)} disabled={index === last} aria-label="Next image" className={`${arrow} right-3`}>
					<AngleRight className="size-4" />
				</button>
			</div>

			<div className="mt-3 flex items-center justify-center gap-2">
				{images.map((image, i) => (
					<button key={image.id} type="button" onClick={() => goTo(i)} aria-label={`Show image ${i + 1}`} aria-current={i === index} className={`size-2 rounded-full cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 ${i === index ? "bg-header" : "bg-surface-border-hover hover:bg-text"}`} />
				))}
			</div>

			<p className="sr-only" aria-live="polite">
				Image {index + 1} of {images.length}
			</p>
		</section>
	);
}
