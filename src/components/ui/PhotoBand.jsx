import Container from "./Container";

/**
 * Wide countryside photo with a short Hindi + English line.
 * Kept short in height so it sets the mood without competing with product photos.
 * photo: { src, alt, credit: { name, url }, localLine, line }
 */
export default function PhotoBand({ photo }) {
  if (!photo?.src) return null;
  const { src, alt, credit, localLine, line } = photo;

  return (
    <figure className="relative h-64 overflow-hidden bg-ink sm:h-80">
      <img src={src} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/10" />
      <Container className="relative flex h-full flex-col justify-center">
        {localLine && (
          <p lang="hi" className="font-deva text-2xl text-yellow sm:text-3xl">
            {localLine}
          </p>
        )}
        {line && (
          <p className="mt-2 max-w-xl font-display text-2xl font-extrabold leading-tight text-white sm:text-4xl">{line}</p>
        )}
      </Container>
      {credit && (
        <figcaption className="absolute bottom-2 right-3 text-[11px] text-white/60">
          Photo:{" "}
          <a href={credit.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
            {credit.name}
          </a>{" "}
          / Unsplash
        </figcaption>
      )}
    </figure>
  );
}
