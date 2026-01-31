import React from 'react'
import './Section5.css'
import sms1 from '../assets/sms.png'
import sms2 from '../assets/deliver.png'
import tennis from '../assets/tennis.png'
import tennis4 from '../assets/wallet.png'
import tennis2 from '../assets/calendar.png'
import tennis3 from '../assets/box.png'

function Section5() {
  return (
    <section className='sec5'>
      <h2>Схема работы</h2>

      <div className="steps">
        <div className="step">
          <span className="step-num">1 ШАГ</span>
          <img src={sms1} alt="" />
          <div className="step-num_t">
            <h3>Консультация</h3>
            <p>
              Персональный менеджер <br />
              ответит на все ваши вопросы и <br />
              будет держать вас в курсе всех <br />
              этапов работ
            </p>
          </div>
        </div>

        <div className="step">
          <span className="step-num">2 ШАГ</span>
          <img src={sms2} alt="" />
            <div className="step-num_t">
              <h3>Доставка</h3>
            <p>Курьер приедет в течении 1 часа <br />
            или мы можем принять <br />
            устройство в сервисе
          </p>
            </div>
        </div>

        <div className="step">
          <span className="step-num">3 ШАГ</span>
          <img src={tennis} alt="" />
              <div className="step-num_t">
                <h3>Диагностика</h3>
          <p>
            Осуществим диагностику за счет <br />
            компании, даже если вы <br />
            откажетесь от ремонта
          </p>
              </div>
        </div>

        <div className="step">
          <span className="step-num">4 ШАГ</span>
          <img src={tennis2} alt="" />
            <div className="step-num_t">
              <h3>Согласование</h3>
          <p>
            Персональный менеджер <br />
            согласует с вами сроки и <br />
            стоимость ремонта
          </p>
            </div>
        </div>

        <div className="step">
          <span className="step-num">5 ШАГ</span>
          
          <img src={tennis3} alt="" />
          <div className="step-num_t">
                <h3>Выдача</h3>
          <p>
            Бесплатно доставим устройство <br />
            к вам домой или вы можете <br />
            забрать его сами
          </p>
          </div>
          
        </div>

        <div className="step">
          <span className="step-num">6 ШАГ</span>
          <img src={tennis4} alt="" />
          <div className="step-num_t">
            <h3>Оплата</h3>
          <p>
            Оплата производится после <br />
            ремонта и проверки устройства <br />
            клиентом
          </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Section5
