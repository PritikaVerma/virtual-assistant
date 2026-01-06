import React, { useContext, useEffect, useState, useRef } from "react";
import { userDataContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import aiImg from "../assets/ai.gif";
import userImg from "../assets/user.gif";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
let assistantTab=null;
function Home() {
  const { userData, setUserData, serverurl, getgeminiresponse } =
    useContext(userDataContext);
  const navigate = useNavigate();

  const [userText, setUserText] = useState("");
  const [AiText, setAiText] = useState("");
  const [listening, setListening] = useState(false);
  const isSpeakingRef = useRef(false);
  const recognitionRef = useRef(null);
  const[ham,setham]=useState(false);
    const isRecognizingRef = useRef (false);
    
  const synth = window.speechSynthesis;

useEffect(() => {
  const unlockAudio = () => {
    try {
      // Unlock speech synthesis
      const u = new SpeechSynthesisUtterance("unlock");
      u.volume = 0;
      window.speechSynthesis.speak(u);

      // 🔥 PRE-OPEN TAB (browser allows this)
      if (!assistantTab || assistantTab.closed) {
        assistantTab = window.open("about:blank", "_blank");
      }

      console.log("Audio + popup unlocked");
    } catch (e) {
      console.log("Unlock error:", e);
    }

    // Run only once
    window.removeEventListener("click", unlockAudio);
  };

  window.addEventListener("click", unlockAudio);
}, []);


  // Logout
  const handlelogout = async () => {
    try {

  
    const result=await axios.get(`${serverurl}/api/auth/logout`, { withCredentials: true });
    setUserData(null);
      navigate("/signup");
    } catch (error) {
      setUserData(null)
      console.log("Logout error:", error);
    }
  };

  // Start recognition safely
  const startRecognition = () => {
    if(!isSpeakingRef.current && !isRecognizingRef.current){
    try {
      recognitionRef.current?.start();
      console.log("recognition request to start")

    } catch (error) {
      if (!error.name!="InvalidstateError") {
        console.error("start error:", error);
      }
    }}
  };

  // Speak function
  const speak = (text) => {

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "hi-IN";
    const voices = window.speechSynthesis.getVoices();
    const hindivoice = voices.find(v => v.lang === "hi-IN");
    if (hindivoice){ utterance.voice = hindivoice;
    }

    isSpeakingRef.current = true;
    utterance.onend = () => {
      setAiText("")
      isSpeakingRef.current = false;
     setTimeout(()=>{
      startRecognition();
    },800);
    
    };
    synth.cancel();
    synth.speak(utterance);

  };


  const openInAssistantTab = (url) => {
  if (assistantTab && !assistantTab.closed) {
    assistantTab.location.href = url;
    assistantTab.focus();
  } else {
    assistantTab = window.open(url, "_blank");
  }
};


const cleanQuery = (text) => {
  let query = text.toLowerCase();

  // remove assistant name
  query = query.replace(userData.assistantName.toLowerCase(), "");

  // remove trigger words
  const removeWords = [
    "who is",
    "tell me about",
    "what is",
    "explain",
    "on google",
    "search",
    "google"
  ];

  removeWords.forEach(word => {
    query = query.replace(word, "");
  });

  return query.trim();
};



const handleCommand = (data) => {
  const { type, userInput, response } = data;
  const cleanedQuery = cleanQuery(query || userInput);

  if (type === "google_search") {
    openInAssistantTab(
      `https://www.google.com/search?q=${encodeURIComponent(cleanedQuery)}`
    );
  } 
  else if (type === "calculator_open") {
    openInAssistantTab("https://www.google.com/search?q=calculator");
  } 
  else if (type === "instagram_open") {
    openInAssistantTab("https://www.instagram.com/");
  } 
  else if (type === "facebook_open") {
    openInAssistantTab("https://www.facebook.com/");
  } 
  else if (type === "weather_show") {
    openInAssistantTab("https://www.google.com/search?q=weather");
  } 
  else if (type === "youtube_search" || type === "youtube_play") {
    openInAssistantTab(
      `https://www.youtube.com/results?search_query=${encodeURIComponent(cleanedQuery)}`
    );
  }

  // Speak AFTER opening
  speak(response);
};

  // Voice recognition
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
        
    if (!SpeechRecognition) {
      console.log("SpeechRecognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = "en-US";
    recognition.interimResults=false;
    recognitionRef.current = recognition;
let isMounted=true;
 const startTimeout=setTimeout(()=>{
  if(isMounted && !isSpeakingRef.current && !isRecognizingRef.current ){
      if (!isSpeakingRef.current && !isRecognizingRef.current) {
        try {
          recognition.start();
          console.log("recognition requested to start")
        } catch (error) {
          if (error.name !== "InvalidStateError") {
            console.error(error);
          }
        }
      }
    }
  },1000);

    recognition.onstart = () => {
      isRecognizingRef.current = true;
      setListening(true);
      
    };

    recognition.onend = () => {
      isRecognizingRef.current = false;
      setListening(false);
      if(isMounted && !isSpeakingRef.current){
        setTimeout(()=>{
          try {
            recognition.start();
            console.log("recognition restarted")
          } catch (error) {
            if(error.name!="InvalidStateError")
              console.error(error)
          }
        },1000);
      }
    
    };

    recognition.onerror = (event) => {
      console.warn("Recognition error:", event.error);
      isRecognizingRef.current = false;
      setListening(false);
      if (event.error !== "aborted" && isMounted && !isSpeakingRef.current) {
        setTimeout(()=>{
          try {
            recognition.start();
            console.log("recognition restarted after error ")
          
          } catch (error) {
             if(error.name!="InvalidStateError")
              console.error(error)
          
          }
        },1000)
        ;
      }  };

    recognition.onresult = async (e) => {
      const transcript = e.results[e.results.length - 1][0].transcript.trim();
     
      if (transcript.toLowerCase().includes(userData.assistantName.toLowerCase())) {
        setAiText("")
        setUserText(transcript)
        recognition.stop();
      
        isRecognizingRef.current = false;
        setListening(false);

        const data = await getgeminiresponse(transcript);
      
        handleCommand(data);
        setAiText(data.response);
        setUserText("")
      }

    };

window.speechSynthesis.onvoiceschanged=()=>{
  const greeting=new SpeechSynthesisUtterance(`Hello ${userData.name},what can i help you with?`)
   greeting.lang='hi-IN';
   greeting.onend=()=>{
    startTimeout();
   };
   window.speechSynthesis.speak(greeting)
};

    return () => {
      isMounted=false;
    clearTimeout(startTimeout);
      recognition.stop();
      setListening(false);
      isRecognizingRef.current=false;
    };
  }, []);

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-black to-[#030334] flex justify-center items-center flex-col gap-[20px]">
<GiHamburgerMenu className=" lg:hidden text-white absolute top-[20px] right-[20px] w-[25px] h-[25px]" onClick={()=>setham(true)}/>
<div
  className={`absolute top-0 w-full h-full bg-[#00000070] backdrop-blur-lg p-[20px] flex flex-col gap-[20px] items-start 
    ${ham ? "translate-x-0" : "-translate-x-full transition-transform"}
  `}
>

<ImCross
  className="lg:hidden text-white absolute top-[20px] right-[20px] w-[25px] h-[25px] z-50 mt-3"
  onClick={() => setham(false)}
/>

<div className="absolute top-[70px] right-[20px] flex flex-col gap-4">
  <button
    className="min-w-[150px] h-[50px] text-black font-semibold text-[19px] bg-white rounded-full"
    onClick={handlelogout}
  >
    Logout
  </button>

  <button
    className="min-w-[300px] h-[50px]  text-black font-semibold text-[19px] bg-white rounded-full"
    onClick={() => navigate("/customize")}
  >
    Customize Your Assistant
  </button>
</div>

<div className="w-full h-[2px] bg-gray-400"></div>
<h1 className="text-white font-semibold text-[19px]">History</h1>
<div className="w-full h-[60%] overflow-auto flex flex-col gap-[20px] px-5">
  {userData?.history?.map((his, index) => (
    <span key={`${index}-${his}`} className="text-white text-[17px]">
      {his}
    </span>
  ))}
</div>

</div>      
<button
        className="min-w-[150px] h-[60px] mt-2 ml-330 text-black font-semibold text-[19px] hidden lg:block top-[20px] right-[20px] bg-white rounded-full"
        onClick={handlelogout}
      >
        Logout
      </button>

      <button
        className="min-w-[300px] h-[70px] ml-300 text-black font-semibold hidden lg:block text-[19px]  top-[100px] right-[20px] bg-white rounded-full"
        onClick={() => navigate("/customize")}
      >
        Customize Your Assistant
      </button>

      <div className="w-[300px] h-[400px] flex justify-center items-center overflow-hidden rounded-4xl shadow-2xl">
        <img
          src={userData?.assistantImage}
          alt="assistant"
          className="h-full object-cover shadow-blue-950 rounded-2xl"
        />
      </div>

      <h1 className="text-white text-xl mt-4 font-semibold">
        Hi, I'm {userData?.assistantName}
      </h1>

      {!AiText && (
        <img
          src={userImg}
          alt="User"
          className="w-[200px]"
        />
      )}

      {AiText && (
        <img
          src={aiImg}
          alt="AI"
          className="w-[200px]"
        />
      )}

      <h1 className='text-white text-[20px] font-semibold text-wrap'>{userText?userText:AiText?AiText:null}</h1>
    
    </div>
  );
}

export default Home;
