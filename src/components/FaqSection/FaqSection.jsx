import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleXmark , faPlus } from '@fortawesome/free-solid-svg-icons';
import './FaqSection.css';

const FAQ_ITEMS = [
  {
    question: 'เลือกสมูทตี้รสชาติได้อย่างไร?',
    answer: 'เปิดเมนูแล้วกดเลือกผลไม้ที่ต้องการ ภาพและรายละเอียดบนหน้าแรกจะเปลี่ยนตามรสชาติที่เลือก',
  },
  {
    question: 'มีสมูทตี้รสชาติอะไรบ้าง?',
    answer: 'มีมะม่วง แครนเบอร์รี บลูเบอร์รี กีวี สตรอว์เบอร์รี และส้ม',
  },
  {
    question: 'ดูรายละเอียดของแต่ละรสชาติได้ที่ไหน?',
    answer: 'ชื่อ คำอธิบาย และราคาจะแสดงใต้ภาพสมูทตี้ที่เลือก ส่วน Ingredients แสดงข้อมูลส่วนผสมโดยรวม',
  },
  {
    question: 'เพิ่มสมูทตี้ลงตะกร้าได้อย่างไร?',
    answer: 'เลือกรสชาติแล้วกด Add to Cart หรือกดปุ่ม + Add ที่รายการในเมนู จากนั้นเปิดตะกร้าเพื่อตรวจรายการ',
  },
  {
    question: 'สมูทตี้มีส่วนผสมของนมหรือไม่?',
    answer: 'คำอธิบายเมนูระบุส่วนผสมอย่างนมและโยเกิร์ต หากมีข้อจำกัดด้านอาหาร โปรดตรวจสอบส่วนผสมก่อนเลือก',
  },
  {
    question: 'แก้จำนวนสินค้าในตะกร้าได้ไหม?',
    answer: 'ได้ เปิดตะกร้าแล้วใช้ปุ่มเพิ่มหรือลดจำนวนข้างรายการที่ต้องการ',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-container">
        <div className="faq-header">
          <span className="faq-eyebrow">FAQ</span>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={`faq-box ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-box-trigger"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="faq-box-spacer">{item.question}</span>
                  <span className={`faq-toggle-icon ${isOpen ? 'is-open' : ''}`}>
                    {isOpen ? <FontAwesomeIcon icon={faCircleXmark} /> : <FontAwesomeIcon icon={faPlus} />}
                  </span>
                </button>
                <div
                  id={`faq-answer-${index}`}
                  className="faq-box-content"
                  aria-hidden={!isOpen}
                >
                  <div className="faq-box-inner">{item.answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
