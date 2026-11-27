import React from 'react';
import './ReviewsSection.css';

const REVIEWS = [
  {
    id: 1,
    name: 'Mina K.',
    flavor: 'Mango Sunset',
    quote: 'เนื้อสมูทตี้เนียนละมุน หอมมะม่วงสุกธรรมชาติ สั่งซ้ำทุกเช้าเลยค่ะ',
    accent: '#FFF3B0',
  },
  {
    id: 2,
    name: 'Petch T.',
    flavor: 'Ruby Cranberry',
    quote: 'เปรี้ยวหวานกำลังดี สดชื่นมาก มีเมล็ดเชียกรุบๆ ให้เคี้ยวเพลิน',
    accent: '#FFD6DE',
  },
  {
    id: 3,
    name: 'Aom S.',
    flavor: 'Emerald Kiwi',
    quote: 'ชอบที่ใช้วัตถุดิบจริง โยเกิร์ตเข้ากับกีวีลงตัวสุดๆ ไม่หวานเลี่ยน',
    accent: '#E2F5C4',
  },
  {
    id: 4,
    name: 'Beam N.',
    flavor: 'Blueberry Acai',
    quote: 'สีสวยน่าดื่ม รสชาติเข้มข้นเหมือนปั่นสดจากผลไม้แท้ทุกแก้ว',
    accent: '#E8DDFF',
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="reviews-section">
      <div className="reviews-container">
        <div className="reviews-header">
          <div className="reviews-stars" aria-label="5 out of 5 stars">
            ★★★★★
          </div>
          <h2 className="reviews-title">
            4.9 / 5 from 50,000+
            <br />
            Smoothy lovers
          </h2>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review) => (
            <article key={review.id} className="review-card">
              <div
                className="review-card-visual"
                style={{ background: review.accent }}
              >
                <span className="review-card-badge">{review.flavor}</span>
              </div>
              <div className="review-card-body">
                <span className="review-card-stars">★★★★★</span>
                <p className="review-card-quote">“{review.quote}”</p>
                <span className="review-card-author">— {review.name}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
