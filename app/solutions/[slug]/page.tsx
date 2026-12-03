import { notFound } from 'next/navigation';
import { ProductPageView, productMetadata } from '../../../components/ProductPageView';
import { PRODUCT_PAGES, getProductPage } from '../../../lib/platform';

const PREFIX = '/solutions/';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_PAGES.filter((p) => p.path.startsWith(PREFIX)).map((p) => ({ slug: p.path.slice(PREFIX.length) }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const page = getProductPage(PREFIX + params.slug);
  return page ? productMetadata(page) : {};
}

export default function Page({ params }: { params: { slug: string } }) {
  const page = getProductPage(PREFIX + params.slug);
  if (!page) notFound();
  return <ProductPageView page={page} />;
}
