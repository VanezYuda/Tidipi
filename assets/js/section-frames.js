(() => {
  const frames = document.querySelectorAll(
    '.content-section:not(#tentang-kami) .content-frame'
  );

  const fitFrameToContent = (frame) => {
    const frameDocument = frame.contentDocument;
    if (!frameDocument) return;

    const resizeFrame = () => {
      const contentHeight = Math.max(
        frameDocument.documentElement.scrollHeight,
        frameDocument.body?.scrollHeight ?? 0
      );

      if (contentHeight > 0 && frame.style.height !== `${contentHeight}px`) {
        frame.style.height = `${contentHeight}px`;
      }
    };

    resizeFrame();

    if ('ResizeObserver' in window && frameDocument.body) {
      const observer = new ResizeObserver(resizeFrame);
      observer.observe(frameDocument.documentElement);
      observer.observe(frameDocument.body);
    }
  };

  frames.forEach((frame) => {
    frame.addEventListener('load', () => fitFrameToContent(frame));
    if (frame.contentDocument?.readyState === 'complete') {
      fitFrameToContent(frame);
    }
  });
})();
