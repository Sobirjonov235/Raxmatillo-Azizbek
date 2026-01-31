import React from 'react'
import './Section8.css'

function Section8() {
  return (
    <div className="sec8">
        <h1>Ответы и вопросы</h1>
        <div className="faq_w">
            <div className="faq_line1">
                <div className="faq_t1">
                <h3> Как узнать стоимость ремонта?</h3>
                <h3>↓</h3>
            </div>
            <div className="faq_t1">
                <h3>Сколько будет длиться диагностика?</h3>
                <h3>↓</h3>
            </div>
            <div className="faq_t1">
                <h3> Даете ли вы гарантию на ремонт?</h3>
                <h3>↓</h3>
            </div>
            </div>
            <div className="faq_line2">
                <div className="faq_t1">
                <h3>Можно ли вызвать мастера на дом или в офис?</h3>
                <h3>↓</h3>
            </div>
            <div className="faq_t2">
                <div className="faq-h3">
                    <h3>Не появятся ли новые проблемы после ремонта?</h3>
                <h3>↓</h3>
                </div>
                <div className="faq_p">
                    После ремонта устройства проходят контроль качества выполненной работы по <br /> 47 пунктам. Это означает, что после ремонта вы получите устройство с работоспособностью в 100%.
                </div>
            </div>
            </div>
        </div>
    </div>
  )
}

export default Section8