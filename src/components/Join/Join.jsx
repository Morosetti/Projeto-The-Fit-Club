import React, { useRef, useState } from 'react'
import './Join.css'
import emailjs from '@emailjs/browser'

const mensagens = {
    sending: 'Enviando...',
    sent: 'Recebemos seu email! Em breve entraremos em contato.',
    error: 'Não foi possível enviar agora. Tente novamente em instantes.',
}

function Join() {
    const form = useRef()
    // idle | sending | sent | error
    const [status, setStatus] = useState('idle')

    const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs.sendForm('service_g1zpcgq', 'template_p1od16p', form.current, 'mGaxLkyRWJwgc6gbQ')
        .then(() => {
            setStatus('sent');
            form.current.reset();
        }, () => {
            setStatus('error');
        });
    };
    return (
        <div className="Join" id="join-us">
            <div className="esq-j">
                <hr />
                <div>
                    <span className='stroke-text'>PRONTO PARA</span>
                    <span> EVOLUIR SEU</span>
                </div>
                <div>
                    <span>CORPO AO</span>
                    <span className='stroke-text'> NOSSO LADO?</span>
                </div>
            </div>
            <div className="dir-j">
                <div>
                    <form ref={form} className="email-container" onSubmit={sendEmail}>
                        <input type="email" name='user_email' placeholder='Digite seu email' required />
                        <button className='btn btn-j' disabled={status === 'sending'}>Junte-se já</button>
                    </form>
                    <p className={`join-status ${status}`} role="status">
                        {mensagens[status] || ''}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Join