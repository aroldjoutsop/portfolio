import { promises as fs } from 'fs';
import path from 'path';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from 'next/link';
import { postsConfig } from "@/config/posts";
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

const SITE_URL = 'https://www.aroldjoutsop.tech';

// Generate static paths
export async function generateStaticParams() {
  return postsConfig.posts.map((post) => ({
    slug: post.slug.replace('posts/', ''),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = postsConfig.posts.find((p) => p.slug === `posts/${slug}`);
  if (!post) return {};

  const url = `${SITE_URL}/posts/${slug}/`;
  const imageUrl = `${SITE_URL}${post.image}`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    // Articles hérités du template (auteurs fictifs) : exclus de l'index tant
    // qu'ils ne sont pas remplacés par des articles signés Arol Djoutsop.
    robots: (post.author as string) === 'Arol Djoutsop' ? undefined : { index: false, follow: true },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      tags: post.tags ? [...post.tags] : undefined,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [imageUrl],
    },
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = postsConfig.posts.find(p => p.slug === `posts/${slug}`);

  if (!post) {
    notFound();
  }

  const postSlug = post.slug.replace('posts/', '');
  const postHtmlPath = path.join(
    process.cwd(),
    'generated',
    'posts',
    `${postSlug}.html`
  );
  let postHtml: string = post.html;

  try {
    postHtml = await fs.readFile(postHtmlPath, 'utf8');
  } catch (error) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(`Falling back to config HTML for ${postSlug}:`, error);
    }
  }

  const url = `${SITE_URL}/posts/${postSlug}/`;
  const blogPostingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url,
    image: `${SITE_URL}${post.image}`,
    author: { '@type': 'Person', name: 'Arol Djoutsop', url: SITE_URL },
    publisher: { '@type': 'Person', name: 'Arol Djoutsop', url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    keywords: post.tags?.join(', '),
  };

  return (
    <div className="min-h-screen flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <Navbar />

      <main className="flex-grow">
        <header className="relative z-20 bg-[radial-gradient(ellipse_75%_65%_at_30%_45%,#2b8c4c_0%,#1f7a3d_40%,#14532d_100%)] pb-16 pt-36 font-display">
          <div className="mx-auto max-w-3xl px-6">
            <Link
              href="/#posts"
              className="inline-block -rotate-2 rounded-full border-2 border-[#0a2914] bg-white px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.12em] text-[#0a2914] shadow-[0_3px_0_0_#0a2914]"
            >
              &larr; Articles
            </Link>
            <p className="mt-8 text-3xl font-medium tracking-tight text-white sm:text-4xl">{post.title}</p>
          </div>
        </header>
        <article className="relative z-20 mx-auto mb-12 mt-12 max-w-3xl px-6">
          <div className="prose max-w-none dark:prose-invert">
            <div dangerouslySetInnerHTML={{ __html: postHtml }} />
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
} 