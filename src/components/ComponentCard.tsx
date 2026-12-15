import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Eye, Code, SunMedium, Moon, Code2, ArrowUpRight } from "lucide-react";

interface ComponentCardProps {
  liked: boolean;
  id: string;
  title?: string;
  html: string;
  css: string;
  js?: string;
  category: {
    _id: string;
    name: string;
  };
  author: string;
  likes: {
    userId: string;
  }[];
  views: number;
  onLike?: (likeBody: { userId: string; componentId: string }) => void;
}

const MAX_CONTENT = 4000;

const sizeCache = new Map<string, { w: number; h: number }>();

function PreviewFrame({
  srcDoc,
  title,
  background,
  cacheKey,
}: {
  srcDoc: string;
  title: string;
  background: string;
  cacheKey: string;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [content, setContent] = useState<{ w: number; h: number } | null>(
    () => sizeCache.get(cacheKey) ?? null
  );
  // Stay hidden until the real size is known, so there is no visible jump
  const [ready, setReady] = useState(() => sizeCache.has(cacheKey));

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setBox({
        w: entry.contentRect.width,
        h: entry.contentRect.height,
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.source !== iframeRef.current?.contentWindow) return;
      const d = e.data;
      if (!d || d.__atomicPreview !== true) return;
      const w = Number(d.w);
      const h = Number(d.h);
      if (!Number.isFinite(w) || !Number.isFinite(h)) return;
      const size = {
        w: Math.min(Math.max(w, 1), MAX_CONTENT),
        h: Math.min(Math.max(h, 1), MAX_CONTENT),
      };
      sizeCache.set(cacheKey, size);
      setContent(size);
      setReady(true);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [cacheKey]);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const contentW = Math.max(content?.w ?? box.w, box.w, 1);
  const contentH = Math.max(content?.h ?? box.h, box.h, 1);
  const scale =
    box.w > 0 && box.h > 0
      ? Math.min(1, box.w / contentW, box.h / contentH)
      : 1;
  const left = Math.max(0, (box.w - contentW * scale) / 2);
  const top = Math.max(0, (box.h - contentH * scale) / 2);

  return (
    <div
      ref={boxRef}
      className="absolute inset-0 overflow-hidden"
      style={{ background }}
    >
      {box.w > 0 && box.h > 0 && (
      <iframe
        ref={iframeRef}
        title={title}
        sandbox="allow-scripts"
        srcDoc={srcDoc}
        loading="lazy"
        style={{
          display: "block",
          width: contentW,
          height: contentH,
          transformOrigin: "top left",
          transform: `translate(${left}px, ${top}px) scale(${scale})`,
          opacity: ready && box.w > 0 ? 1 : 0,
          transition: "opacity 150ms ease",
        }}
        className="border-0"
      />
      )}
    </div>
  );
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  liked,
  id,
  title = "Component",
  html,
  css,
  js,
  author,
  likes,
  views,
  category,
  onLike,
}) => {
  // false = dark preview background (default), true = light preview background
  const [light, setLight] = useState(false);
  const background = light ? "#ffffff" : "#161719";

  const srcDoc = useMemo(() => {
    const safeCss = css.replace(/<\/style/gi, "<\\/style");
    const safeJs = (js ?? "").replace(/<\/script/gi, "<\\/script");
    return `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  /* Same base as your site (Tailwind preflight essentials) */
  *,*::before,*::after{box-sizing:border-box;border:0 solid #e5e7eb;}
  html{line-height:1.5;-webkit-text-size-adjust:100%;overflow:hidden;
       font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;}
  body,h1,h2,h3,h4,h5,h6,p,figure,blockquote,dl,dd,ul,ol{margin:0;}
  ul,ol{list-style:none;padding:0;}
  img,svg,video,canvas{display:block;max-width:100%;}
  button,input,select,textarea{font:inherit;color:inherit;margin:0;}
  button{cursor:pointer;background:transparent;}
  a{color:inherit;text-decoration:inherit;}

  /* Centered stage. "safe center" keeps oversized content measurable */
  html,body{height:100%;}
  body{display:flex;align-items:center;justify-content:center;
       align-items:safe center;justify-content:safe center;
       padding:16px;background:${background};}
</style>
<style>${safeCss}</style>
</head><body>${html}<script>${safeJs}</script>
<script>
(function(){
  function send(){
    var d=document.documentElement,b=document.body;
    var w=Math.max(d.scrollWidth,b.scrollWidth);
    var h=Math.max(d.scrollHeight,b.scrollHeight);
    var all=b.querySelectorAll("*");
    for(var i=0;i<all.length;i++){
      var r=all[i].getBoundingClientRect();
      if(r.width===0&&r.height===0)continue;
      w=Math.max(w,Math.ceil(r.right)+16);
      h=Math.max(h,Math.ceil(r.bottom)+16);
    }
    parent.postMessage({__atomicPreview:true,w:w,h:h},"*");
  }
  window.addEventListener("load",function(){setTimeout(send,400);});
})();
</script></body></html>`;
  }, [html, css, js, background]);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    const userId = localStorage.getItem("Id") || "";
    onLike?.({ userId, componentId: id });
  };

  return (
    <article className="component-card group">
      <div className="card-preview">
        <PreviewFrame
          title={`${title} preview`}
          srcDoc={srcDoc}
          background={background}
          cacheKey={id}
        />

        <span className="preview-category text-white">{category.name}</span>

        <button
          type="button"
          aria-label="Toggle preview background"
          onClick={() => setLight((v) => !v)}
          className="absolute right-4 top-3 z-10 h-4 w-4 cursor-pointer xl:opacity-0 group-hover:opacity-100"
        >
          {light ? (
            <Moon color="#161719" strokeWidth={1} />
          ) : (
            <SunMedium color="white" strokeWidth={1} />
          )}
        </button>
      </div>

      <div className="component-info">
        <div className="component-title-row">
          <h3>{title}</h3>
          <Code2 size={15} />
        </div>
        <Link to="/profile" className="author">
          <span className={`avatar-mini capitalize`}>{author[0]}</span>
          {author}
        </Link>
        <div className="card-bottom">
          <div className="metrics">
            <button
              aria-label={`Like ${title}`}
              aria-pressed={liked}
              onClick={handleLike}
              className={liked ? "liked" : ""}
            >
              <Heart size={14} fill={liked ? "currentColor" : "none"} />
              {likes?.length}
            </button>
            <span>
              <Eye size={14} />
              {views}
            </span>
          </div>
          <Link to={`/components/${id}`} className="view-code">
            View Code <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ComponentCard;