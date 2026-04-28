import { NextResponse } from 'next/server'

export async function GET() {
  const script = `(function () {
  var root = document.getElementById('s22-plugin-root');
  if (!root) return;
  var key = root.getAttribute('data-key') || '';
  if (!key) {
    root.innerHTML = '<div style="color:red;padding:10px;border:1px solid red;border-radius:4px;">Error: Missing license key (data-key).</div>';
    return;
  }
  var iframe = document.createElement('iframe');
  var appUrl = '${process.env.NEXT_PUBLIC_APP_URL || 'https://your-app.vercel.app'}';
  iframe.src = appUrl + '/wordpress-UI?embed=1&key=' + encodeURIComponent(key);
  iframe.style.cssText = 'width:100%;min-height:600px;border:none;overflow:hidden;';
  iframe.setAttribute('frameborder', '0');
  iframe.setAttribute('scrolling', 'no');
  
  // Responsive height handling (optional enhancement)
  window.addEventListener('message', function(e) {
    if (e.origin === appUrl && e.data.type === 'resize') {
       iframe.style.height = e.data.height + 'px';
    }
  }, false);

  root.appendChild(iframe);
})();`

  return new NextResponse(script, {
    headers: {
      'Content-Type': 'application/javascript',
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  })
}
