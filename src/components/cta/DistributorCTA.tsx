import { ArrowRight, Handshake } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { IMAGES } from '@/data/images'

interface DistributorCTAProps {
  title?: string
  text?: string
  image?: string
}

export function DistributorCTA({
  title = 'Partner with Vas Today!',
  text = 'Join a growing community of retailers and distributors bringing healthy goodness to more homes across Nigeria.',
  image = IMAGES.distributor,
}: DistributorCTAProps) {
  return (
    <section className="cta-banner">
      <div>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta-banner__actions">
          <Button variant="light" size="lg" to="/become-a-distributor">
            <Handshake size={18} /> Become a Distributor <ArrowRight size={18} />
          </Button>
        </div>
      </div>
      <div className="cta-banner__media">
        <img
          src={image}
          alt="Vas Ice Yoghurt distributor partner"
          loading="lazy"
          width={380}
          height={280}
        />
      </div>
    </section>
  )
}
