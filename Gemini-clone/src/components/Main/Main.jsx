import React, { useContext } from 'react'
import './Main.css'
import profile from '../../assets/GeminiAssets/profile.png'
import timer from '../../assets/GeminiAssets/timer.png'
import hint from '../../assets/GeminiAssets/hint.png'
import thoughtbar from '../../assets/GeminiAssets/thoughtbar.png'
import code from '../../assets/GeminiAssets/code.png'
import addimg from '../../assets/GeminiAssets/addimg.png'
import mic from '../../assets/GeminiAssets/mic.png'
import geminiicon from '../../assets/GeminiAssets/geminiicon.jpg'
import sendimg from '../../assets/GeminiAssets/sendimg.png'
import { Context } from '../../context/Context'
const Main = () => {


    const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context)

    return (
        <div className='main'>
            <div className="nav">
                <p>Gemini</p>
                <img src={profile} alt="" />
            </div>
            <div className="main-container">

                {!showResult ? <>
                    <div className="greet">
                        <p><span>Hello, Dev</span></p>
                        <p> How can I help you today?</p>
                    </div>
                    <div className="cards">
                        <div className="card">
                            <p>Suggest beautiful places to see on an upcoming road trip</p>
                            <img src={timer} alt="" />
                        </div>
                        <div className="card">
                            <p>Briefly summarize this concept: urban planning</p>
                            <img src={hint} alt="" />
                        </div>
                        <div className="card">
                            <p>Brainstorm team bonding activities for our work retreat</p>
                            <img src={thoughtbar} alt="" />
                        </div>
                        <div className="card">
                            <p>Improve the readability of the following code</p>
                            <img src={code} alt="" />
                        </div>
                    </div>
                </> :
                    <div className="result">
                        <div className="result-title">
                            <img src={profile} alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        <div className="result-data">
                            <img className='gemini-ring' src={geminiicon} alt="" />
                            {
                             loading
                              ?<div className='loader'>
                                <hr/>
                                 <hr/>
                                  <hr/>
                                </div> :
                                    <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
                            }

                        </div>
                    </div>
                }
                <div className="main-bottom">
                    <div className="search-box">
                        <input onChange={(e) => setInput(e.target.value)} value={input} type="text" placeholder='Enter a prompt here' />
                        <div >
                            <img src={addimg} alt="" />
                            <img src={mic} alt="" />
                            <img onClick={() => onSent()} src={sendimg} alt="" />
                        </div>
                    </div>
                    <p className='bottom-info'>Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy and Gemini Apps</p>
                </div>
            </div>

        </div>
    )
}

export default Main
