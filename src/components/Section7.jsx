import React from 'react'
import './Section7.css'
import man from '../assets/man.jpg'
import woman from '../assets/woman.jpg'
import boy from '../assets/boy.jpg'

function Section7() {
  return (
    <section class="reviews">
  <h2>Отзывы</h2>

  <div class="reviews-wrapper">
    <div class="review-card">
        <img src={man} alt="" />
      <h4>Константин</h4>
      <p>
        С сайтом и сервисом этой компании всё <br /> просто отлично! Качество товара <br />соответствует заявленному. Буду и впреть <br /> пользоваться товарами с этого сайта, и смело могу рекомендовать его людям.
      </p>
    </div>

    <div class="review-card">
      <img src={woman} alt="" />
      <h4>Алина</h4>
      <p>
        Хочу выразить благодарность компании за качественно <br /> выполненную работу по <br />ремонту стиральной машины! Все было <br /> качественно и оперативно: от принятия <br /> заявки диспетчером до работы мастера! 
      </p>
    </div>

    <div class="review-card">
      <img src={boy} alt="" />
      <h4>Дмитрий</h4>
      <p>
        Благодарны за качественное и <br /> профессиональное обслуживание, быстро <br />откликнулись. Мастер Сергей приехал в <br /> назначенное время, сделал все хорошо
      </p>
    </div>
  </div>
</section>

  )
}

export default Section7