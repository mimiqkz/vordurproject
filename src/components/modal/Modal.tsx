import React, {useState, useEffect} from 'react';
import './Modal.scss';

interface iModalProps {
  phoneNumber: string,
  closeModal: () => void
}

export default function Modal(props: iModalProps) {
  const [message, setMessage] = useState<string>('')

  useEffect(() => {
    if (props.phoneNumber.length <= 7) {
      setMessage('Varúð, símanúmer þurfa að vera sjö stafir!')
    } else {
      setMessage(`Innskráning tókst!. Símanúmerið þitt er ${props.phoneNumber}`)
    }
  })

  return (
    <div className="Modal">
      <div className="Modal__content">
        <p className="Modal__message">{message}</p>
        <button className="Modal__button" onClick={props.closeModal}>Loka</button>
      </div>
    </div>
  )
}