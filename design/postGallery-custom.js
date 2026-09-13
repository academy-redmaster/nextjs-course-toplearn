import Image from "next/image";

function PostGallery({ images = [], title }) {
  const validImages = images.filter(
    (image) => typeof image === "string" && image.trim().length > 0,
  );

  if (validImages.length === 0) {
    return null;
  }

  return (
    <section className="mt-10">
      {/* Heading */}
      <div className="mb-5 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Gallery
          </p>

          <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight">
            Visual notes
          </h2>
        </div>

        <span className="text-xs text-muted-foreground">
          {validImages.length} {validImages.length === 1 ? "image" : "images"}
        </span>
      </div>

      {/* Images */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {validImages.map((image, index) => (
          <div
            key={`${image}-${index}`}
            className="group relative aspect-4/3 overflow-hidden rounded-xl border border-border bg-secondary"
          >
            <Image
              src={image}
              alt={`${title} — gallery image ${index + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/25" />

            {/* Number */}
            <span className="absolute bottom-2.5 left-2.5 flex h-7 min-w-7 items-center justify-center rounded-md border border-white/15 bg-black/45 px-1.5 text-[11px] font-medium text-white backdrop-blur-md">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PostGallery;
