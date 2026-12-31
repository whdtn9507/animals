export function trackSectionNavigation(navigation: HTMLElement) {
  const sections = [...navigation.querySelectorAll<HTMLAnchorElement>('a')].flatMap((link) => {
    const target = document.getElementById(link.hash.slice(1));
    return target ? [{ link, target }] : [];
  });
  if (!sections.length) return;

  let current: HTMLAnchorElement | undefined;
  let frame = 0;

  function show(link: HTMLAnchorElement) {
    if (link === current) return;
    navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'location');
    current = link;
  }

  function updateFromScroll() {
    frame = 0;
    const marker = Math.min(window.innerHeight * 0.25, 120);
    const visible = sections.findLast(({ target }) => target.getBoundingClientRect().top <= marker);
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    show((atEnd ? sections.at(-1) : visible)?.link ?? sections[0].link);
  }

  function updateFromHash() {
    const id = window.location.hash.slice(1);
    const target = document.getElementById(id);
    const match = target && sections.find((section) => section.target.contains(target));
    if (match) show(match.link);
    else updateFromScroll();
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateFromScroll);
  }

  updateFromHash();
  window.addEventListener('hashchange', updateFromHash);
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) scheduleUpdate();
  });
}
