import {CommandController} from "./controller"

export class VoiceAssistent {

    recognition = null;

    startRec() {
        const SpeechRecognition =  window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition() 
        this.recognition.lang = 'en-US'
    
        this.recognition.onstart = () => {
            // console.log("Voice assistent is listening...");
        }

        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            // console.log("User Said:", transcript);
            this.speak(transcript)
            CommandController(transcript)
        }
    }

    start=()=>{
        this.recognition.start()
    }

    speak(text){
       const utterance =  new SpeechSynthesisUtterance(text);
       speechSynthesis.speak(utterance)
    }
}