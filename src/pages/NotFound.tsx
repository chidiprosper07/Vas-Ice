import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you were looking for could not be found on the Vas Ice Yoghurt website."
        path="/404"
      />

      <section className="section">
        <div className="container center" style={{ maxWidth: 640, marginInline: 'auto' }}>
          <span className="eyebrow eyebrow--pill">Error 404</span>
          <h1 style={{ margin: '18px 0 12px' }}>We couldn&apos;t find that page</h1>
          <p className="lead" style={{ marginInline: 'auto' }}>
            The page you&apos;re looking for may have been moved or no longer exists. Let&apos;s get
            you back to the good stuff.
          </p>
          <div
            className="hero__actions"
            style={{ justifyContent: 'center', marginTop: 26, marginBottom: 0 }}
          >
            <Button to="/">
              <ArrowLeft size={17} /> Back to home
            </Button>
            <Button variant="outline" to="/products">
              <ShoppingBag size={17} /> Browse products
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
