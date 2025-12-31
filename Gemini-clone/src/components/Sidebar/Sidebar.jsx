import React, { useState } from 'react'
import bar from '../../assets/GeminiAssets/bar.png'
import plus from '../../assets/GeminiAssets/plus.png'
import thoughtbar from '../../assets/GeminiAssets/thoughtbar.png'
import question from '../../assets/GeminiAssets/question.png'
import setting from '../../assets/GeminiAssets/setting.png'
import watch from '../../assets/GeminiAssets/watch.png'






import './Sidebar.css'



const Sidebar = () => {

  const [extented, setExtented] = useState(false)


  return (
    <div className='sidebar'>
      <div className='Top'>
        <img onClick={()=>setExtented(prev=>!prev)}className='menu' src={bar} alt="bar" />

        <div className="new-chat">
          <img src={plus} alt="plusIcon" />
          {extented ? <p>New Chat</p> : null}
        </div>

        <div className="recent">
          {extented ? <p className='recent-title'>
            Recent
          </p> : null}

          {extented ?
            <div className="recent-entry">
              <img src={thoughtbar} alt="thoughtbar" />
              <p>
                What is react ...
              </p>
            </div>
            : null
            }

        </div>
      </div>
      <div className='bottom'>
        <div className="bottom-item">
          <img src={question} alt="query" />
          {extented ? <p>Help</p> : null}
        </div>
        <div className="bottom-item">
          <img src={watch} alt="Activity" />
          {extented ? <p>Activity</p> : null}
        </div>
        <div className="bottom-item">
          <img src={setting} alt="Setting" />
          {extented ? <p>Setting</p> : null}
        </div>
      </div>
    </div>

  )
}

export default Sidebar
