import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import type { Testimonial } from '@/types'

interface TestimonialCarouselProps {
  testimonials: Testimonial[]
  perPage?: number
}

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function TestimonialCarousel({
  testimonials,
  perPage = 3,
}: TestimonialCarouselProps) {
  const [page, setPage] = useState(0)
  const totalPages = Math.max(1, Math.ceil(testimonials.length / perPage))
  const current = Math.min(page, totalPages - 1)
  const visible = testimonials.slice(current * perPage, current * perPage + perPage)

  const go = (next: number) => setPage((next + totalPages) % totalPages)

  return (
    <div className="testimonial-carousel">
      <motion.div
        className="testimonial-track"
        key={current}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        {visible.map((testimonial) => (
          <article className="testimonial" key={testimonial.id}>
            <div className="testimonial__stars" aria-label={`${testimonial.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={16}
                  fill={index < testimonial.rating ? 'currentColor' : 'none'}
                  strokeWidth={index < testimonial.rating ? 0 : 1.5}
                />
              ))}
            </div>
            <p className="testimonial__quote">“{testimonial.quote}”</p>
            <div className="testimonial__person">
              {testimonial.avatar ? (
                <img
                  className="testimonial__avatar"
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  loading="lazy"
                  width={46}
                  height={46}
                />
              ) : (
                <span
                  className="testimonial__avatar"
                  aria-hidden="true"
                  style={{
                    display: 'grid',
                    placeItems: 'center',
                    background: 'var(--blush)',
                    color: 'var(--wine-800)',
                    fontWeight: 700,
                    fontFamily: 'var(--font-serif)',
                  }}
                >
                  {initials(testimonial.name)}
                </span>
              )}
              <span>
                <span className="testimonial__name">{testimonial.name}</span>
                <br />
                <span className="testimonial__role">{testimonial.role}</span>
              </span>
            </div>
          </article>
        ))}
      </motion.div>

      <div className="carousel-nav">
        <button type="button" onClick={() => go(current - 1)} aria-label="Previous testimonials">
          <ChevronLeft size={20} />
        </button>
        <button type="button" onClick={() => go(current + 1)} aria-label="Next testimonials">
          <ChevronRight size={20} />
        </button>
      </div>

      {totalPages > 1 && (
        <div className="carousel-dots">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              type="button"
              className={index === current ? 'is-active' : ''}
              onClick={() => setPage(index)}
              aria-label={`Go to testimonials page ${index + 1}`}
              aria-current={index === current}
            />
          ))}
        </div>
      )}
    </div>
  )
}
