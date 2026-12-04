import Marquee from "../lib/Marquee";
import { PEOPLE } from "../lib/people";
import SectionHeading from "./SectionHeading";

const POSTS = [
  {
    person: PEOPLE.feyisayo,
    role: "NYSC · Ogun State",
    text:
      "Posted my service year project on Monday, had two interview requests by Friday. Didn't send a single cold email.",
    likes: 61,
    comments: 9,
  },
  {
    person: PEOPLE.musa,
    role: "Final-year, Zaria",
    text:
      "Resume help rewrote my bullet points around actual numbers. Recruiters started replying the same week.",
    likes: 44,
    comments: 5,
  },
  {
    person: PEOPLE.preye,
    role: "Logistics Intern · PH",
    text:
      "Found an internship 1.4km from my hostel. I didn't know a role that close even existed until it showed up here.",
    likes: 73,
    comments: 14,
  },
  {
    person: PEOPLE.zainab,
    role: "Marketing Intern · Kaduna",
    text:
      "Messaged a hiring manager directly through the feed. She replied in an hour and I had an interview by Thursday.",
    likes: 58,
    comments: 11,
  },
  {
    person: PEOPLE.ayo,
    role: "NYSC · Kano",
    text:
      "Followed three design leads in my state the first week. One of them messaged me about an opening before I even applied.",
    likes: 52,
    comments: 7,
  },
];

export default function FeedProof() {
  return (
    <section className="section section--paper feed-proof" id="feed">
      <div className="container">
        <SectionHeading
          title="What shows up in the feed."
          lead="Real posts look like this — people on Ibisee talking about what actually moved their search forward."
        />
      </div>

      <div className="feed-marquee">
        <Marquee pauseOnHover gradient={false} speed={32}>
          {POSTS.map((p) => (
            <PostCard key={p.person.name} post={p} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function PostCard({ post }) {
  return (
    <article className="feed-card feed-card--standalone feed-card--marquee">
      <div className="feed-card__head">
        <img src={post.person.photo} alt="" className="feed-card__avatar" />
        <div>
          <p className="feed-card__name">{post.person.name}</p>
          <p className="feed-card__meta">{post.role}</p>
        </div>
      </div>
      <p className="feed-card__text">{post.text}</p>
      <div className="post-actions">
        <button type="button">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 13.6S2.4 10.3 2.4 6.4A3.1 3.1 0 0 1 8 4.6a3.1 3.1 0 0 1 5.6 1.8c0 3.9-5.6 7.2-5.6 7.2Z"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
          Like &middot; {post.likes}
        </button>
        <button type="button">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2.5 4.5h11v6.5H6.6L3.5 13.5v-2.5h-1v-6.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
          Comment &middot; {post.comments}
        </button>
        <button type="button">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 6.5V5.8A2.3 2.3 0 0 1 5.3 3.5H11M11 3.5 9 1.5M11 3.5 9 5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13 9.5v0.7a2.3 2.3 0 0 1-2.3 2.3H5M5 12.5l2-2M5 12.5l2 2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Repost
        </button>
      </div>
    </article>
  );
}
