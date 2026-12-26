import React, { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import { highlight } from 'sugar-high';
import MdxImage from './components/mdx/MdxImage';
import { Press_Start_2P } from "next/font/google";
import { SeedLab, WorldMap } from "./components/mdx/random-demos";

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"] });
type HeadingProps = ComponentPropsWithoutRef<'h1'>;
type ParagraphProps = ComponentPropsWithoutRef<'p'>;
type ListProps = ComponentPropsWithoutRef<'ul'>;
type ListItemProps = ComponentPropsWithoutRef<'li'>;
type AnchorProps = ComponentPropsWithoutRef<'a'>;
type BlockquoteProps = ComponentPropsWithoutRef<'blockquote'>;

const components = {
  SeedLab,
  WorldMap,
  MdxImage: MdxImage,
  h1: (props: HeadingProps) => (
    <h1
    className={`${pixel.className} text-lg sm:text-xl leading-relaxed uppercase text-yellow-300 [text-shadow:3px_3px_0_#be185d] pt-12 mt-6 mb-0`}
    {...props}
  />
  ),
  h2: (props: HeadingProps) => (
    <h3
      className="text-base text-zinc-200 font-mono mt-4 mb-3 before:content-['['] after:content-[']'] before:text-pink-400 after:text-pink-400 "
      {...props}
    />
  ),
  h3: (props: HeadingProps) => (
    <h3
      className="text-base text-zinc-200 font-mono mt-4 mb-3"
      {...props}
    />
  ),
  h4: (props: HeadingProps) => <h4 className="font-mono" {...props} />,
  p: (props: ParagraphProps) => (
    <p className="text-sm leading-6 text-zinc-200 font-mono  mt-5 mb-3" {...props} />
  ),
  ol: (props: ListProps) => (
    <ol
      className="text-sm text-zinc-200 font-mono list-decimal mt-5 pl-5 space-y-2"
      {...props}
    />
  ),
  ul: (props: ListProps) => (
    <ul
      className="text-sm text-zinc-200 font-mono  list-disc mt-5 pl-5 space-y-1"
      {...props}
    />
  ),
  li: (props: ListItemProps) => <li className="pl-1 " {...props} />,
  em: (props: ComponentPropsWithoutRef<'em'>) => (
    <em className="font-medium" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong className="font-medium" {...props} />
  ),
  a: ({ href, children, ...props }: AnchorProps) => {
    const className =
  "font-mono text-sm text-teal-300 no-underline " +
  "before:content-['['] after:content-[']'] before:text-pink-400 after:text-pink-400 " +
  "hover:bg-teal-300 hover:text-zinc-900 focus-visible:bg-teal-300 focus-visible:text-zinc-900";
    if (href?.startsWith('/')) {
      return (
        <Link href={href} className={className} {...props}>
          {children}
        </Link>
      );
    }
    if (
      href?.startsWith("#") ||
      href?.startsWith("mailto:") ||
      href?.startsWith("tel:")
    ) {
      return (
        <a href={href} className={className} {...props}>
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  },
  code: ({ children, ...props }: ComponentPropsWithoutRef<'code'>) => {
    const codeHTML = highlight(children as string);
    return <code  dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} className="text-sm text-zinc-200 font-mono bg-fuchsia-950" />;
  },
  Table: ({ data }: { data: { headers: string[]; rows: string[][] } }) => (
    <table>
      <thead>
        <tr>
          {data.headers.map((header, index) => (
            <th key={index}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td key={cellIndex}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
  blockquote: (props: BlockquoteProps) => (
    <blockquote
      className="ml-[0.075em] border-l-3 border-gray-300 pl-4 text-gray-700 dark:border-zinc-600 dark:text-zinc-300"
      {...props}
    />
  ),
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}