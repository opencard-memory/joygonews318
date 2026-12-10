(() => {
  if (!['joygonews.uk','www.joygonews.uk'].includes(location.hostname)) return;
  const ua = navigator.userAgent || '';
  const isMobile = (navigator.userAgentData && navigator.userAgentData.mobile) || /Android|iPhone|iPad|iPod|Windows Phone|IEMobile|Mobile|BlackBerry|Opera Mini/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!isMobile) return;
  const url = new URL(location.href);
  url.hostname = 'm.joygonews.uk'; url.protocol = 'https:'; url.port = '';
  if (/^\/beta(?:\/|$)/i.test(url.pathname)) url.pathname = url.pathname.replace(/^\/beta(?=\/|$)/i, '/Beta');
  if (url.pathname === '/Beta') url.pathname = '/Beta/';
  if (url.pathname === '/Beta/jebo.html') url.pathname = '/jebo/';
  location.replace(url.href);
})();
