import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clapperboard,
  Cpu,
  Gamepad2,
  Headphones,
  Leaf,
  Maximize2,
  Minus,
  Move,
  MoveHorizontal,
  Sparkles,
  X,
} from 'lucide-react';

const lifePhotos = Array.from({ length: 8 }, (_, index) => ({
  src: `/img/life-${String(index + 1).padStart(2, '0')}.jpg`,
  alt: `Personal photo ${index + 1}`,
}));
const repeatedPhotos = Array.from({ length: 3 }, () => lifePhotos).flat();
const familyPhotoFiles = [
  'family-01.jpg',
  'family-02.jpg',
  'family-03.jpg',
  'family-04.jpg',
  'family-06.jpg',
];
const familyPhotoCaptions = [
  'Tet Holiday 2024 with Mom',
  "Mom's Side of the Family",
  'Tet Holiday 2025 with Mom',
  "Paternal Grandfather's Longevity Celebration",
  "Dad's Side of the Family",
];
const familyPhotos = familyPhotoFiles.map((file, index) => ({
  src: `/img/${file}`,
  alt: `Family photo ${index + 1}`,
  caption: familyPhotoCaptions[index],
  number: index + 1,
}));

const createHobbyImages = (folder: string, prefix: string, description: string, extensions: string[]) =>
  extensions.map((extension, index) => ({
    src: `/img/${folder}/${prefix}-${String(index + 1).padStart(2, '0')}${extension}`,
    alt: `${description} image ${index + 1}`,
  }));

const hobbyImages = {
  games: createHobbyImages('hobby-games', 'game', 'Game', ['.jfif', '.jfif', '.jfif', '.jpg', '.jpg']),
  books: createHobbyImages('hobby-books', 'book', 'Book and manga cover', [
    '.png', '.jpg', '.jpg', '.jpg', '.jpg', '.jpg', '.jpg', '.jfif', '.jfif', '.jpg', '.webp', '.jpg', '.jpeg', '.jpg',
  ]),
  anime: createHobbyImages('hobby-anime', 'anime', 'Anime and film', [
    '.jpg', '.jpg', '.jpg', '.jfif', '.webp', '.webp', '.webp', '.jfif', '.jfif', '.jpg', '.jpg', '.jpg', '.jpg', '.jpg', '.webp',
  ]),
};

const hobbyCabinets = [
  {
    id: 'games',
    title: 'Games',
    descriptor: 'MOBA · competitive · PC',
    Icon: Gamepad2,
    images: hobbyImages.games,
    topics: ['Arena of Valor', 'Bang Bang Legend', 'Valorant', 'Counter-Strike 2', 'Steam games'],
  },
  {
    id: 'music',
    title: 'Music',
    descriptor: 'Many moods, many genres',
    Icon: Headphones,
    images: [],
    topics: ['Epic music', 'V-pop', 'Orchestra', 'Movie music', 'Rap', 'Rock', 'Metal'],
  },
  {
    id: 'reading',
    title: 'Books & manga',
    descriptor: 'Stories to get lost in',
    Icon: BookOpen,
    images: hobbyImages.books,
    topics: ['Books', 'Novels', 'Manga'],
  },
  {
    id: 'green-time',
    title: 'Green time',
    descriptor: 'Slow down and step outside',
    Icon: Leaf,
    images: [],
    topics: ['Growing plants', 'Walking'],
  },
  {
    id: 'tech-models',
    title: 'Tech & models',
    descriptor: 'Things worth tinkering with',
    Icon: Cpu,
    images: [],
    topics: ['Tech gadgets', 'Models'],
  },
  {
    id: 'screen-worlds',
    title: 'Anime & films',
    descriptor: 'Worlds on screen',
    Icon: Clapperboard,
    images: hobbyImages.anime,
    topics: ['Anime', 'Films'],
  },
];

gsap.registerPlugin(Draggable);

function SpotifyPlaylistPopup({
  isMinimized,
  onMinimize,
  onClose,
}: {
  isMinimized: boolean;
  onMinimize: () => void;
  onClose: () => void;
}) {
  const popupRef = useRef<HTMLDivElement>(null);
  const dragOffsetRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);

  useEffect(() => {
    const popup = popupRef.current;
    if (!popup) return undefined;

    const clampToViewport = () => {
      if (!popup.style.left) return;
      const rect = popup.getBoundingClientRect();
      const maxLeft = Math.max(16, window.innerWidth - rect.width - 16);
      const maxTop = Math.max(16, window.innerHeight - rect.height - 16);
      popup.style.left = `${Math.min(Math.max(rect.left, 16), maxLeft)}px`;
      popup.style.top = `${Math.min(Math.max(rect.top, 16), maxTop)}px`;
    };
    const animationFrame = window.requestAnimationFrame(clampToViewport);
    window.addEventListener('resize', clampToViewport);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', clampToViewport);
    };
  }, [isMinimized]);

  const movePopup = (left: number, top: number) => {
    const popup = popupRef.current;
    if (!popup) return;
    const rect = popup.getBoundingClientRect();
    const maxLeft = Math.max(16, window.innerWidth - rect.width - 16);
    const maxTop = Math.max(16, window.innerHeight - rect.height - 16);
    popup.style.left = `${Math.min(Math.max(left, 16), maxLeft)}px`;
    popup.style.top = `${Math.min(Math.max(top, 16), maxTop)}px`;
    popup.style.right = 'auto';
    popup.style.bottom = 'auto';
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !popupRef.current) return;
    const rect = popupRef.current.getBoundingClientRect();
    dragOffsetRef.current = {
      pointerId: event.pointerId,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const dragOffset = dragOffsetRef.current;
    if (!dragOffset || dragOffset.pointerId !== event.pointerId) return;
    movePopup(event.clientX - dragOffset.x, event.clientY - dragOffset.y);
  };

  const stopDragging = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragOffsetRef.current?.pointerId === event.pointerId) {
      dragOffsetRef.current = null;
    }
  };

  const handleDragKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const rect = popupRef.current?.getBoundingClientRect();
    if (!rect) return;
    const step = event.shiftKey ? 48 : 16;
    const offsets: Record<string, [number, number]> = {
      ArrowDown: [0, step],
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
    };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    movePopup(rect.left + offset[0], rect.top + offset[1]);
  };

  return (
    <section
      ref={popupRef}
      id="spotify-playlist-popup"
      className={`spotify-playlist-popup ${isMinimized ? 'is-minimized' : ''}`}
      role="dialog"
      aria-modal="false"
      aria-labelledby="spotify-playlist-title"
    >
      <header className="spotify-popup-header">
        <div
          className="spotify-popup-drag-handle"
          tabIndex={0}
          aria-label="Move playlist popup. Use arrow keys to reposition."
          onKeyDown={handleDragKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
        >
          <Move className="h-4 w-4" aria-hidden="true" />
          <div>
            <span>SPOTIFY · MY SOUNDTRACK</span>
            <h3 id="spotify-playlist-title">The Playlist I Keep on Repeat</h3>
          </div>
        </div>
        <div className="spotify-popup-actions">
          <button
            type="button"
            className="spotify-popup-action"
            aria-label={isMinimized ? 'Restore playlist' : 'Minimize playlist'}
            title={isMinimized ? 'Restore playlist' : 'Minimize playlist'}
            onClick={onMinimize}
          >
            {isMinimized
              ? <Maximize2 className="h-4 w-4" aria-hidden="true" />
              : <Minus className="h-4 w-4" aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="spotify-popup-action"
            aria-label="Close playlist"
            title="Close playlist"
            onClick={onClose}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>
      {!isMinimized && (
        <iframe
          title="My Spotify playlist"
          src="https://open.spotify.com/embed/playlist/3JiMgrvWuAR79gpKBNAvvK?utm_source=generator&si=ccf6df71b0aa48ad"
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      )}
    </section>
  );
}

export function MyLife() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<{ step: number; wrapX: (value: number) => number } | null>(null);
  const trackPositionRef = useRef(0);
  const syncIndexRef = useRef<() => void>(() => {});
  const hobbyGalleryViewportRef = useRef<HTMLDivElement>(null);
  const hobbyGalleryTrackRef = useRef<HTMLDivElement>(null);
  const hobbyGallerySlidesRef = useRef<(HTMLFigureElement | null)[]>([]);
  const hobbyGalleryPositionRef = useRef(0);
  const hobbyGalleryCycleWidthRef = useRef(0);
  const hobbyGalleryDialogRef = useRef<HTMLElement>(null);
  const hobbyGalleryCloseRef = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openCabinet, setOpenCabinet] = useState<string | null>(null);
  const [activeGalleryId, setActiveGalleryId] = useState<string | null>(null);
  const [hobbyGalleryPosition, setHobbyGalleryPosition] = useState(0);
  const [isMusicPopupOpen, setIsMusicPopupOpen] = useState(false);
  const [isMusicPopupMinimized, setIsMusicPopupMinimized] = useState(false);
  const activeHobbyGallery = hobbyCabinets.find(
    (cabinet) => cabinet.id === activeGalleryId && cabinet.images.length > 0,
  ) ?? null;
  const hobbyGalleryIndex = activeHobbyGallery
    ? hobbyGalleryPosition % activeHobbyGallery.images.length
    : 0;
  const updateHobbyGalleryPosition = (position: number) => {
    hobbyGalleryPositionRef.current = position;
    setHobbyGalleryPosition(position);
  };
  const findNearestGalleryPosition = (track: HTMLDivElement) => {
    const visibleStart = -(Number(gsap.getProperty(track, 'x')) || 0);
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    hobbyGallerySlidesRef.current.forEach((slide, index) => {
      if (!slide) return;
      const distance = Math.abs(slide.offsetLeft - visibleStart);
      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });

    return nearestIndex;
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    let draggable: ReturnType<typeof Draggable.create>[number] | undefined;
    let previousCycleWidth = 0;

    const setupGallery = () => {
      const cards = Array.from(track.querySelectorAll<HTMLElement>('.life-gallery-card'));
      const firstCard = cards[0];
      const nextCard = cards[1];
      const nextCycleCard = cards[lifePhotos.length];
      if (!firstCard || !nextCard || !nextCycleCard) return;

      const cycleWidth = nextCycleCard.offsetLeft - firstCard.offsetLeft;
      const step = nextCard.offsetLeft - firstCard.offsetLeft;
      if (!cycleWidth || !step || Math.abs(cycleWidth - previousCycleWidth) < 1) return;

      previousCycleWidth = cycleWidth;
      draggable?.kill();

      const wrapX = gsap.utils.wrap(-cycleWidth * 2, 0);
      const positionTrack = gsap.quickSetter(track, 'x', 'px');
      trackPositionRef.current = -cycleWidth;
      positionTrack(trackPositionRef.current);
      metricsRef.current = { step, wrapX };

      const updateActiveIndex = () => {
        const viewportCenter = viewport.clientWidth / 2 - trackPositionRef.current;
        let closestIndex = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const cardCenter = card.offsetLeft + card.offsetWidth / 2;
          const distance = Math.abs(cardCenter - viewportCenter);
          if (distance < closestDistance) {
            closestIndex = index % lifePhotos.length;
            closestDistance = distance;
          }
        });

        setActiveIndex(closestIndex);
      };
      syncIndexRef.current = updateActiveIndex;

      const proxy = document.createElement('div');
      let pointerStartX = 0;
      let galleryStartX = trackPositionRef.current;
      let dragInstance: ReturnType<typeof Draggable.create>[number] | undefined;

      dragInstance = Draggable.create(proxy, {
        type: 'x',
        trigger: viewport,
        lockAxis: true,
        allowNativeTouchScrolling: true,
        dragClickables: false,
        onPress: () => {
          gsap.killTweensOf(track);
          trackPositionRef.current = Number(gsap.getProperty(track, 'x'));
          pointerStartX = dragInstance?.x ?? 0;
          galleryStartX = trackPositionRef.current;
        },
        onDrag: () => {
          const pointerX = dragInstance?.x ?? pointerStartX;
          trackPositionRef.current = wrapX(galleryStartX + pointerX - pointerStartX);
          positionTrack(trackPositionRef.current);
        },
        onDragEnd: updateActiveIndex,
      })[0];
      draggable = dragInstance;
    };

    setupGallery();
    const resizeObserver = new ResizeObserver(setupGallery);
    resizeObserver.observe(viewport);

    return () => {
      resizeObserver.disconnect();
      draggable?.kill();
      gsap.killTweensOf(track);
      metricsRef.current = null;
      syncIndexRef.current = () => {};
      gsap.set(track, { clearProps: 'transform' });
    };
  }, []);

  useEffect(() => {
    if (!activeHobbyGallery) return undefined;
    const viewport = hobbyGalleryViewportRef.current;
    const track = hobbyGalleryTrackRef.current;
    if (!viewport || !track) return undefined;

    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const imageCount = activeHobbyGallery.images.length;
    hobbyGalleryCycleWidthRef.current = 0;
    document.body.style.overflow = 'hidden';
    hobbyGallerySlidesRef.current.length = imageCount * 3;
    hobbyGalleryCloseRef.current?.focus();

    let draggable: ReturnType<typeof Draggable.create>[number] | undefined;
    let previousCycleWidth = 0;
    const setupGallery = () => {
      const slides = hobbyGallerySlidesRef.current.slice(0, imageCount * 3);
      const firstSlide = slides[0];
      const nextCycleSlide = slides[imageCount];
      if (!firstSlide || !nextCycleSlide) return;

      const cycleWidth = nextCycleSlide.offsetLeft - firstSlide.offsetLeft;
      if (!cycleWidth || Math.abs(cycleWidth - previousCycleWidth) < 1) return;
      previousCycleWidth = cycleWidth;
      hobbyGalleryCycleWidthRef.current = cycleWidth;
      draggable?.kill();
      gsap.killTweensOf(track);

      const logicalIndex = hobbyGalleryPositionRef.current % imageCount;
      const centeredIndex = imageCount + logicalIndex;
      const centeredSlide = slides[centeredIndex];
      if (!centeredSlide) return;
      updateHobbyGalleryPosition(centeredIndex);

      const initialX = firstSlide.offsetLeft - centeredSlide.offsetLeft;
      const wrapX = gsap.utils.wrap(
        firstSlide.offsetLeft - cycleWidth * 2,
        firstSlide.offsetLeft,
      );
      const positionTrack = gsap.quickSetter(track, 'x', 'px');
      gsap.set(track, { x: initialX });
      const syncIndex = () => {
        let currentX = Number(gsap.getProperty(track, 'x')) || 0;
        let nearestIndex = findNearestGalleryPosition(track);

        if (nearestIndex < imageCount) {
          currentX -= cycleWidth;
          nearestIndex += imageCount;
        } else if (nearestIndex >= imageCount * 2) {
          currentX += cycleWidth;
          nearestIndex -= imageCount;
        }

        const nearestSlide = slides[nearestIndex];
        if (!nearestSlide) return;
        gsap.set(track, { x: currentX });
        updateHobbyGalleryPosition(nearestIndex);
        const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.32;
        gsap.to(track, {
          x: firstSlide.offsetLeft - nearestSlide.offsetLeft,
          duration,
          ease: 'power3.out',
          overwrite: true,
        });
      };

      const proxy = document.createElement('div');
      let pointerStartX = 0;
      let galleryStartX = initialX;
      let dragInstance: ReturnType<typeof Draggable.create>[number] | undefined;

      dragInstance = Draggable.create(proxy, {
        type: 'x',
        trigger: viewport,
        lockAxis: true,
        allowNativeTouchScrolling: true,
        dragClickables: false,
        onPress: () => {
          gsap.killTweensOf(track);
          galleryStartX = Number(gsap.getProperty(track, 'x')) || 0;
          pointerStartX = dragInstance?.x ?? 0;
        },
        onDrag: () => {
          const pointerX = dragInstance?.x ?? pointerStartX;
          positionTrack(wrapX(galleryStartX + pointerX - pointerStartX));
        },
        onDragEnd: syncIndex,
      })[0];
      draggable = dragInstance;
    };

    setupGallery();
    const resizeObserver = new ResizeObserver(setupGallery);
    resizeObserver.observe(viewport);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveGalleryId(null);
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = hobbyGalleryDialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not(:disabled)',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      draggable?.kill();
      gsap.killTweensOf(track);
      gsap.set(track, { clearProps: 'transform' });
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [activeHobbyGallery]);

  const moveHobbyGallery = (direction: -1 | 1) => {
    if (!activeHobbyGallery) return;
    const track = hobbyGalleryTrackRef.current;
    const imageCount = activeHobbyGallery.images.length;
    const cycleWidth = hobbyGalleryCycleWidthRef.current;
    if (!track || !cycleWidth) return;

    let currentIndex = findNearestGalleryPosition(track);
    let currentX = Number(gsap.getProperty(track, 'x')) || 0;
    if (currentIndex < imageCount) {
      currentIndex += imageCount;
      currentX -= cycleWidth;
    } else if (currentIndex >= imageCount * 2) {
      currentIndex -= imageCount;
      currentX += cycleWidth;
    }

    const nextIndex = currentIndex + direction;
    const slide = hobbyGallerySlidesRef.current[nextIndex];
    if (!slide) return;
    gsap.killTweensOf(track);
    gsap.set(track, { x: currentX });
    updateHobbyGalleryPosition(nextIndex);
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.4;

    gsap.to(track, {
      x: (hobbyGallerySlidesRef.current[0]?.offsetLeft ?? 0) - slide.offsetLeft,
      duration,
      ease: 'power3.out',
      overwrite: true,
    });
  };

  const moveGallery = (direction: -1 | 1) => {
    const track = trackRef.current;
    const metrics = metricsRef.current;
    if (!track || !metrics) return;

    gsap.killTweensOf(track);
    trackPositionRef.current = Number(gsap.getProperty(track, 'x'));
    const targetX = trackPositionRef.current - direction * metrics.step;
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.7;

    gsap.to(track, {
      x: targetX,
      duration,
      ease: 'power3.out',
      onUpdate: () => {
        trackPositionRef.current = Number(gsap.getProperty(track, 'x'));
      },
      onComplete: () => {
        trackPositionRef.current = metrics.wrapX(trackPositionRef.current);
        gsap.set(track, { x: trackPositionRef.current });
        syncIndexRef.current();
      },
    });
  };

  return (
    <div className="life-page">
      <section className="life-intro flex items-center">
        <div className="container mx-auto px-6 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#00A86B]/10 px-4 py-2 text-[#00A86B]">
              <Sparkles className="h-4 w-4" />
              THE PERSONAL SIDE
            </span>
            <h1 className="mb-6 text-5xl font-bold text-black dark:text-white">
              My Life
            </h1>
            <p className="mx-auto max-w-2xl text-gray-600 dark:text-gray-300">
              A little glimpse into the moments, places, and memories that make
              life meaningful beyond work.
            </p>
          </div>
        </div>
      </section>

      <section id="life-gallery" className="life-gallery-section">
        <div className="container mx-auto px-6">
          <div className="life-gallery-heading-row">
            <div>
              <span className="life-gallery-eyebrow">PERSONAL ARCHIVE · 08 FRAMES</span>
              <h2 className="life-gallery-heading">
                The side quests that make the main story.
              </h2>
              <p className="life-gallery-subtitle">
                Good people, great memories, and moments worth replaying.
              </p>
            </div>
            <div className="life-gallery-controls">
              <span className="life-gallery-counter" aria-live="polite">
                {String(activeIndex + 1).padStart(2, '0')}
                <span> / {String(lifePhotos.length).padStart(2, '0')}</span>
              </span>
              <button
                type="button"
                className="life-gallery-arrow"
                aria-label="Previous photo"
                onClick={() => moveGallery(-1)}
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="life-gallery-arrow"
                aria-label="Next photo"
                onClick={() => moveGallery(1)}
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={viewportRef}
            className="life-gallery-viewport"
            role="region"
            aria-label="Infinite draggable photo gallery"
            aria-roledescription="carousel"
          >
            <div ref={trackRef} className="life-gallery-track">
              {repeatedPhotos.map((photo, index) => {
                const photoIndex = index % lifePhotos.length;
                const isAccessibleCopy = index >= lifePhotos.length && index < lifePhotos.length * 2;

                return (
                  <figure
                    key={`${photo.src}-${index}`}
                    className="life-gallery-card"
                    aria-hidden={!isAccessibleCopy}
                  >
                    <img
                      src={photo.src}
                      alt={isAccessibleCopy ? photo.alt : ''}
                      className="life-gallery-image"
                      loading={isAccessibleCopy ? 'eager' : 'lazy'}
                      draggable={false}
                    />
                    <figcaption className="life-gallery-caption">
                      <span>{String(photoIndex + 1).padStart(2, '0')}</span>
                      <span className="life-gallery-caption-mark">QH · LIFE LOG</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>

          <div className="life-gallery-hint">
            <MoveHorizontal className="h-4 w-4" />
            <span>Drag to drift through the memories</span>
            <span className="life-gallery-hint-dot" aria-hidden="true" />
            <span>Loops forever</span>
          </div>
        </div>
      </section>

      <section id="my-hobbies" className="hobby-section">
        <div className="container mx-auto px-6">
          <div className="hobby-heading">
            <h2>My Hobbies</h2>
            <p>A few things I like to spend time with.</p>
          </div>

          <div className="hobby-cabinet">
            <div className="hobby-drawers">
              {hobbyCabinets.map(({ id, title, descriptor, Icon, images, topics }) => {
                const isOpen = openCabinet === id;
                const isImageGallery = images.length > 0;
                const isMusic = id === 'music';
                const isExpanded = isImageGallery
                  ? activeGalleryId === id
                  : isMusic
                    ? isMusicPopupOpen
                    : isOpen;
                const panelId = `hobby-drawer-${id}`;

                return (
                  <motion.article
                    layout
                    key={id}
                    className={`hobby-drawer ${isExpanded ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="hobby-drawer-button"
                      aria-expanded={isExpanded}
                      aria-haspopup={isImageGallery || isMusic ? 'dialog' : undefined}
                      aria-controls={
                        isImageGallery
                          ? 'hobby-gallery-dialog'
                          : isMusic
                            ? 'spotify-playlist-popup'
                            : panelId
                      }
                      onClick={() => {
                        if (isImageGallery) {
                          const selectedGallery = hobbyCabinets.find((cabinet) => cabinet.id === id);
                          updateHobbyGalleryPosition(selectedGallery?.images.length ?? 0);
                          setActiveGalleryId(id);
                        } else if (isMusic) {
                          setOpenCabinet(null);
                          setIsMusicPopupOpen(true);
                          setIsMusicPopupMinimized(false);
                        } else {
                          setOpenCabinet(isOpen ? null : id);
                        }
                      }}
                    >
                      <span className="hobby-drawer-icon">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="hobby-drawer-copy">
                        <span className="hobby-drawer-title">{title}</span>
                        <span className="hobby-drawer-descriptor">{descriptor}</span>
                      </span>
                      <ChevronDown
                        className={`hobby-drawer-chevron h-4 w-4 ${isExpanded ? 'is-open' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {!isImageGallery && isOpen && (
                        <motion.div
                          id={panelId}
                          className="hobby-drawer-panel"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: 'easeInOut' }}
                        >
                          <div className="hobby-topic-list">
                            {topics.map((topic) => (
                              <span className="hobby-topic" key={topic}>
                                {topic}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {isMusicPopupOpen && (
        <SpotifyPlaylistPopup
          isMinimized={isMusicPopupMinimized}
          onMinimize={() => setIsMusicPopupMinimized((minimized) => !minimized)}
          onClose={() => {
            setIsMusicPopupOpen(false);
            setIsMusicPopupMinimized(false);
          }}
        />
      )}

      <AnimatePresence>
        {activeHobbyGallery && (
          <motion.div
            className="hobby-gallery-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setActiveGalleryId(null);
            }}
          >
            <motion.section
              ref={hobbyGalleryDialogRef}
              id="hobby-gallery-dialog"
              className="hobby-gallery-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="hobby-gallery-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              <header className="hobby-gallery-header">
                <div>
                  <span className="hobby-gallery-eyebrow">MY HOBBIES</span>
                  <h2 id="hobby-gallery-title">{activeHobbyGallery.title}</h2>
                </div>
                <div className="hobby-gallery-header-controls">
                  <span className="hobby-gallery-counter" aria-live="polite">
                    {String(hobbyGalleryIndex + 1).padStart(2, '0')}
                    <span> / {String(activeHobbyGallery.images.length).padStart(2, '0')}</span>
                  </span>
                  <button
                    ref={hobbyGalleryCloseRef}
                    type="button"
                    className="hobby-gallery-close"
                    aria-label="Close gallery"
                    onClick={() => setActiveGalleryId(null)}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </header>

              <div className="hobby-gallery-controls">
                <button
                  type="button"
                  className="hobby-gallery-arrow"
                  aria-label="Previous image"
                  onClick={() => moveHobbyGallery(-1)}
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div
                  ref={hobbyGalleryViewportRef}
                  className="hobby-gallery-viewport"
                  role="region"
                  aria-label={`${activeHobbyGallery.title} photo gallery`}
                  aria-roledescription="carousel"
                >
                  <div ref={hobbyGalleryTrackRef} className="hobby-gallery-track">
                    {[0, 1, 2].map((copyIndex) =>
                      activeHobbyGallery.images.map((image, imageIndex) => {
                        const position = copyIndex * activeHobbyGallery.images.length + imageIndex;
                        return (
                          <figure
                            key={`${image.src}-${copyIndex}`}
                            ref={(element) => {
                              hobbyGallerySlidesRef.current[position] = element;
                            }}
                            className="hobby-gallery-slide"
                            aria-hidden={position !== hobbyGalleryPosition}
                          >
                            <img src={image.src} alt={image.alt} draggable={false} />
                          </figure>
                        );
                      }),
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className="hobby-gallery-arrow"
                  aria-label="Next image"
                  onClick={() => moveHobbyGallery(1)}
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="my-family" className="family-section">
        <div className="container mx-auto px-6">
          <div className="family-heading">
            <h2>My Family</h2>
            <p>A few keepsakes from the people closest to me.</p>
          </div>

          <div className="family-polaroid-grid">
            {familyPhotos.map((photo, index) => (
              <motion.figure
                key={photo.src}
                className="family-polaroid"
                initial={{ opacity: 0, y: 24, rotate: index % 2 === 0 ? -3 : 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: index % 2 === 0 ? -2 : 2 }}
                whileHover={{ scale: 1.04, y: -6, rotate: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="family-polaroid-image"
                  loading="eager"
                  decoding="async"
                />
                <figcaption className="family-polaroid-caption">
                  <span>{photo.caption}</span>
                  <span>{String(photo.number).padStart(2, '0')}</span>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
