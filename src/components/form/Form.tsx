import React, {useState} from 'react';
import './Form.scss';
import Modal from '../modal/Modal';


export default function Form() {
  const [value, setValue] = useState<string>('');
  const [openModal, setOpenModal] = useState<boolean>(false);

  const checkFormat = (e: React.KeyboardEvent<HTMLDivElement>) => {
    e.preventDefault();

    if (e.keyCode === 8) {
      const newVal = value.slice(0, -1)
      setValue(newVal)
    }

    if (value.length > 7) {
        return;
    }

    if ((e.keyCode >= 48 && e.keyCode <= 57) || (e.keyCode >= 96 && e.keyCode <= 105)) {
      const inputVal = String.fromCharCode(e.keyCode)
      const newVal = value.length === 3 
          ? value + '-' + inputVal : value + inputVal
      setValue(newVal)
    }
  }

  const closeModal = () => {
    setOpenModal(!openModal);
  }

  return (
    <div className="Form">
      <h1 className="Form__title">Skráðu þig inn á <strong> þínar síður</strong></h1>
      <p className="Form__text">Mínar síður eru þitt eigið persónulega vefsvæði hjá Verði. Hér er
hægt að nálgast allar upplýsingar um.</p>
      <div className="Form__tab">
        <button className="Form__tab--onlineAuthentication"><strong>Rafræn skilríki</strong></button>
        <button className="Form__tab--personalId">Kennitala</button>
      </div>
      <div className="Form__input">
        <label htmlFor="phoneInput"><strong>Hvað er símanúmerið þitt?</strong></label>
        <input
          className="Form__phoneInput"
          onKeyDown={e => checkFormat(e)}
          id="phoneInput"
          x-autocompletetype="tel"
          maxLength={7}
          value={value}
          type="tel"/>
        <button className="Form__button" onClick={() => setOpenModal(true)}>Innskráning</button>
      </div>
      {openModal && <Modal phoneNumber={value} closeModal={closeModal} />}
      <div className="Form__externalLink">
        <strong><a href="some link">Ekki með rafræn skilríki?</a></strong>
      </div>
    </div>
  )
}