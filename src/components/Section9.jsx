import React from 'react'
import './Section9.css'
import { CiLocationOn } from "react-icons/ci";
import { IoMdStopwatch } from "react-icons/io";
import { MdOutlineLocalPhone } from "react-icons/md";


function Section9() {
  return (
    <div className="sec9">
        <div className="contacts">
  <h2>Контакты</h2>

  <div className="contact-item">
    <CiLocationOn />
    <p>Ваш город: Алматы</p>
  </div>

  <div className="contact-item">
    <IoMdStopwatch />
    <p>9:30 до 18:00 Пн-Пт</p>
  </div>

  <div className="contact-item">
    <MdOutlineLocalPhone />
    <div>
      <p>+7(863) 203 60 48</p>
      <p>+7(863) 203 70 33</p>
    </div>
  </div>

  <button className="call-btn">Заказать звонок</button>
</div>

    </div>
  )
}

export default Section9