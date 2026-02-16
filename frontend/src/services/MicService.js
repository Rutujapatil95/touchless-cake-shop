// Lightweight singleton mic service using Web Speech API
class MicService {
  constructor() {
    if (window.__MIC_SERVICE__) return window.__MIC_SERVICE__;

    this._SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    this.recognition = null;
    this.isActive = false;
    this._onResult = () => {};
    this._onError = () => {};
    this._onState = () => {};
    this._autoRestart = true;

    window.__MIC_SERVICE__ = this;
    this._bindUnload();
    return this;
  }

  _bindUnload() {
    window.addEventListener("beforeunload", () => this.stop());
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        this._wasActiveBeforeHidden = this.isActive;
      } else if (document.visibilityState === "visible") {
        if (
          this._wasActiveBeforeHidden &&
          this.isActive === false &&
          this._autoRestart
        ) {
          this.start();
        }
      }
    });
  }

  _ensureRecognition() {
    if (!this._SR) return null;
    if (this.recognition) return this.recognition;

    const rec = new this._SR();
    rec.lang = "en-US";
    rec.continuous = true; // we will manage restarts ourselves
    rec.interimResults = false;

    rec.onresult = (e) => {
      const text = e.results[e.results.length - 1][0].transcript
        .toLowerCase()
        .trim();
      this._onResult(text);
    };

    rec.onerror = (e) => {
      this._onError(e);
    };

    rec.onend = () => {
      this.isActive = false;
      this._onState(this.isActive);
      if (this._autoRestart) {
        setTimeout(() => {
          try {
            rec.start();
            this.isActive = true;
            this._onState(this.isActive);
          } catch (err) {
            // ignore start errors
          }
        }, 250);
      }
    };

    this.recognition = rec;
    return rec;
  }

  start() {
    if (!this._SR) {
      this._onError({ error: "not-supported" });
      return;
    }

    if (this.isActive) return;

    const rec = this._ensureRecognition();
    if (!rec) return;

    try {
      rec.start();
      this.isActive = true;
      this._onState(true);
    } catch (err) {
      this._onError(err);
    }
  }

  stop() {
    this._autoRestart = false;
    if (this.recognition) {
      try {
        this.recognition.onend = null;
        this.recognition.stop();
      } catch (e) {}
    }
    this.isActive = false;
    this._onState(false);
    window.speechSynthesis && window.speechSynthesis.cancel();
    this.recognition = null;
  }

  onResult(fn) {
    this._onResult = fn;
  }
  onError(fn) {
    this._onError = fn;
  }
  onState(fn) {
    this._onState = fn;
  }
}

const Mic = new MicService();
export default Mic;
