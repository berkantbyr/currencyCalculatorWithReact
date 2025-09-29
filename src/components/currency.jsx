import React, { useState } from 'react'
import '../css/currency.css'
import { FaArrowAltCircleRight } from "react-icons/fa";
import axios from 'axios';



let url = "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_qulJ7nfItMWwH0grHYfc4GPhuUwaYuR6Y2PhXO1D&currencies=EUR%2CUSD%2CCAD%2CTRY";
let apiKey = "yourApıKey";





function Currency() {

    const [amount, setAmount] = useState(0);
    const [fromCurrency, setFromCurrency] = useState("TRY");
    const [toCurrency, setToCurrency] = useState("USD");
    const [convertedAmount, setConvertedAmount] = useState(0);


    const exchange = async () => {

        const response = await axios.get(`${url}&base_currency=${fromCurrency}`);

        const result = (response.data.data[toCurrency]) * amount;

        setConvertedAmount(result);

    }

    return (
        <div className='main-div'>

            <div className='Header'>
                Currency App

            </div>

            <div className='currency-div'>
                <div className='input-row'>
                    <input type="number" className='input'
                        value={amount} onChange={(e) => setAmount(e.target.value)} />

                    <select className='currency-option'
                        value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} >
                        <option >TRY</option>
                        <option >USD</option>
                        <option >EUR</option>
                    </select>

                    <FaArrowAltCircleRight className='arrow-icon' />

                    <select className='to-currency-option'
                        value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
                        <option >TRY</option>
                        <option >USD</option>
                        <option >EUR</option>
                    </select>

                    <input type="number" className='output'
                        value={convertedAmount} readOnly />
                </div>
            </div>

            <button
                onClick={exchange}
                className='convert-button'>Çevir</button>

        </div>
    )
}

export default Currency