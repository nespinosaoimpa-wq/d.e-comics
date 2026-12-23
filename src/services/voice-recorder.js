/* ============================================
   CHISPA CREATIVA — Voice Recorder Service
   Allows children to easily record their own voice & sound FX
   ============================================ */

import { sounds } from './audio.js';

export class VoiceRecorder {
  constructor() {
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.isRecording = false;
    this.audioBlob = null;
    this.audioUrl = null;
  }

  async startRecording(onTick) {
    sounds.playPop();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(stream);
      this.audioChunks = [];

      this.mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) this.audioChunks.push(e.data);
      };

      this.mediaRecorder.onstop = () => {
        this.audioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
        this.audioUrl = URL.createObjectURL(this.audioBlob);
        sounds.playSparkle();
      };

      this.mediaRecorder.start();
      this.isRecording = true;

      return true;
    } catch (err) {
      console.warn("Microphone access not granted or supported", err);
      return false;
    }
  }

  stopRecording() {
    sounds.playPop();
    if (this.mediaRecorder && this.isRecording) {
      this.mediaRecorder.stop();
      this.mediaRecorder.stream.getTracks().forEach(t => t.stop());
      this.isRecording = false;
    }
  }

  play() {
    if (this.audioUrl) {
      const audio = new Audio(this.audioUrl);
      audio.play();
    }
  }
}
