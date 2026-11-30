"use client";

import Image from "next/image";
import { blogMediaUrl, parsePostDate } from "@/lib/blog";
import { useState } from "react";
import { BlogPost } from "@/components/shared/BlogCard";

function getPostBanner(post: BlogPost): { src: string; alt: string } {
  const banner = post.content.find((c) => c.type === "banner");
  if (banner && typeof banner.data === "object") {
    return {
      src: blogMediaUrl(banner.data.src || `${post.postId}.jpg`),
      alt: banner.data.altImg || post.altImg,
    };
  }
  return { src: blogMediaUrl(`${post.postId}.jpg`), alt: post.altImg };
}

function getPostHtml(post: BlogPost): string {
  const texto = post.content.find((c) => c.type === "texto");
  if (texto && typeof texto.data === "string") {
    return texto.data
      .replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, "")
      .replace(
        /(<h2\b[^>]*>\s*)(\p{Ll})/gu,
        (_m, prefix, char) => prefix + char.toUpperCase()
      )
      .replace(/<table\b/gi, "<div class='table-scroll'><table")
      .replace(/<\/table>/gi, "</table></div>");
  }
  return "";
}

function ImagePlaceholder() {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(135deg,#006CAD_0%,#012B71_100%)] flex items-center justify-center rounded-[30px]">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="opacity-30">
        <rect x="2" y="2" width="20" height="20" rx="2" stroke="white" strokeWidth="1.5" />
        <circle cx="8.5" cy="8.5" r="2" stroke="white" strokeWidth="1.5" />
        <path d="M2 16L7 11L10 14L15 9L22 16" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

interface PostContentProps {
  post: BlogPost;
}

export default function PostContent({ post }: PostContentProps) {
  const banner = getPostBanner(post);
  const html = getPostHtml(post);
  const published = parsePostDate(post.date);
  const [imgError, setImgError] = useState(false);

  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-[30px] lg:px-[100px] pt-14 lg:pt-20 pb-14 lg:pb-[110px]">
        <article className="max-w-[900px] mx-auto flex flex-col items-center gap-8 lg:gap-[43px]">
          <header className="flex flex-col items-center gap-3 max-w-[600px]">
            <h1 className="text-[24px] lg:text-[36px] font-bold leading-[1.3] text-azul text-center">
              {post.title}
            </h1>
            {published ? (
              <time
                dateTime={published}
                className="text-[16px] lg:text-[18px] leading-[1.4] text-[#666666]"
              >
                {post.date}
              </time>
            ) : (
              <span className="text-[16px] lg:text-[18px] leading-[1.4] text-[#666666]">
                {post.date}
              </span>
            )}
          </header>

          <div className="relative w-full h-[200px] lg:h-[423px] rounded-[30px] overflow-hidden">
            {imgError ? (
              <ImagePlaceholder />
            ) : (
              <Image
                src={banner.src}
                alt={banner.alt}
                fill
                priority
                sizes="(min-width: 1024px) 900px, 100vw"
                className="object-cover"
                onError={() => setImgError(true)}
              />
            )}
          </div>

          {html && (
            <div
              className="w-full"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          )}
        </article>
      </div>
    </section>
  );
}
