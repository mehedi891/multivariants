import type { HomeContent } from "@/i18n/content";
import { REVIEWS, REVIEWS_URL, TOP_REVIEW } from "./data";
import { Stars } from "./Icons";
import Reveal from "./Reveal";
import ReviewsScroller from "./ReviewsScroller";
import { rich } from "./text";

function ReviewColumns({ starsLabel, hidden }: { starsLabel: string; hidden?: boolean }) {
  return (
    <div className="rv-cols" aria-hidden={hidden || undefined}>
      {REVIEWS.map((r) => (
        <figure key={r.by} className="rv card">
          <Stars label={starsLabel} />
          <blockquote>{r.quote}</blockquote>
          <figcaption>
            <b>{r.by}</b>
            <span>{r.meta}</span>
            <span>{r.date}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** One featured review, then a slowly scrolling wall of the rest. */
export default function Reviews({ reviews, a11y }: { reviews: HomeContent["reviews"]; a11y: HomeContent["a11y"] }) {
  return (
    <section id="reviews" className="sec" aria-labelledby="rv-h">
      <div className="wrap">
        <Reveal className="sec-head sec-head--c">
          <p className="eyebrow">{reviews.eyebrow}</p>
          <h2 id="rv-h" className="h2">
            {reviews.title}
          </h2>
          <p className="rv-rate">
            <Stars label={a11y.fiveStars} />
            <span>{rich(reviews.rate)}</span>
          </p>
        </Reveal>
        <Reveal as="figure" className="rv-top card">
          <blockquote>
            <p>{TOP_REVIEW.quote}</p>
            <details className="rv-more">
              <summary>{reviews.readFull}</summary>
              <p>{TOP_REVIEW.more}</p>
            </details>
          </blockquote>
          <figcaption className="rv-by">
            <Stars label={a11y.fiveOfFive} />
            <b>{TOP_REVIEW.by}</b>
            <span>{TOP_REVIEW.country}</span>
            <span>{TOP_REVIEW.usage}</span>
            <span className="soft">{TOP_REVIEW.date}</span>
          </figcaption>
        </Reveal>
        {/* The second copy makes the upward loop seamless. */}
        <ReviewsScroller>
          <ReviewColumns starsLabel={a11y.fiveOfFive} />
          <ReviewColumns starsLabel={a11y.fiveOfFive} hidden />
        </ReviewsScroller>
        <p className="rv-foot">
          <a className="tlink" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" data-cta="reviews-all">
            {reviews.all}
          </a>
        </p>
      </div>
    </section>
  );
}
