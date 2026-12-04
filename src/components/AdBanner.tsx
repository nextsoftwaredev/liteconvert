interface AdBannerProps {
  adKey: string;
  width: number;
  height: number;
  className?: string;
}

export function AdBanner({ adKey, width, height, className = '' }: AdBannerProps) {
  const srcDoc = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { margin: 0; padding: 0; overflow: hidden; display: flex; justify-content: center; align-items: center; background: transparent; }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${adKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="https://bauval.org/22/${adKey}"></script>
  </body>
</html>`;

  return (
    <div className={`flex justify-center items-center overflow-hidden ${className}`}>
      <iframe
        title={`ad-${adKey}`}
        srcDoc={srcDoc}
        width={width}
        height={height}
        style={{ border: 'none', overflow: 'hidden', width: `${width}px`, height: `${height}px` }}
      />
    </div>
  );
}
