import { useEffect, useMemo, useRef, useState } from 'react';
import { renderPortfolio } from '../templates';

// Shows a portfolio inside an iframe, scaled to fit the space it gets.
// The iframe keeps the portfolio CSS separate from the DevFolio CSS.
//   viewWidth: width of the pretend screen, for example 1280 or 390
//   thumbnail: true for a small picture that cannot be clicked
export default function PortfolioFrame({ portfolio, viewWidth = 1280, thumbnail = false }) {
  const box = useRef(null);
  const frame = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [ready, setReady] = useState(false);
  const html = useMemo(() => renderPortfolio(portfolio), [portfolio]);

  // Measure the available space, also after the window is resized.
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  // Replace the page content without reloading, so the scroll position stays.
  useEffect(() => {
    if (ready) frame.current.contentDocument.documentElement.innerHTML = html;
  }, [html, ready]);

  function handleLoad() {
    // Menu links such as #projects scroll inside the preview.
    frame.current.contentDocument.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      event.preventDefault();
      frame.current.contentDocument.getElementById(link.getAttribute('href').slice(1))?.scrollIntoView();
    });
    setReady(true);
  }

  const scale = Math.min(1, size.width / viewWidth) || 1;
  return (
    <div className="frame-box" ref={box}>
      <iframe
        ref={frame}
        title={`Portfolio of ${portfolio.full_name}`}
        srcDoc="<!DOCTYPE html><html><body></body></html>"
        sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        onLoad={handleLoad}
        tabIndex={thumbnail ? -1 : undefined}
        aria-hidden={thumbnail || undefined}
        style={{
          width: size.width / scale > viewWidth ? viewWidth : size.width / scale,
          height: size.height / scale,
          transform: `scale(${scale})`,
          left: Math.max(0, (size.width - viewWidth) / 2),
          pointerEvents: thumbnail ? 'none' : undefined,
        }}
      />
    </div>
  );
}
