const voiceBtn = document.getElementById("voice-btn");
const videoBtn = document.getElementById("video-btn");
const voiceToggle = document.getElementById("voice-toggle");
const videoToggle = document.getElementById("video-toggle");
const screenToggle = document.getElementById("screen-toggle");
const fileUpload = document.getElementById("file-upload");
const fileStatus = document.getElementById("file-status");
const voiceStatus = document.getElementById("voice-status");
const videoStatus = document.getElementById("video-status");
const screenStatus = document.getElementById("screen-status");
const callFeedback = document.getElementById("call-feedback");
const statusDots = {
  voice: document.querySelector('[data-status="voice"]'),
  video: document.querySelector('[data-status="video"]'),
  screen: document.querySelector('[data-status="screen"]'),
};

const toggleStatus = (type, active, text) => {
  const dot = statusDots[type];
  if (dot) {
    dot.classList.toggle("active", active);
  }
  if (type === "voice") {
    voiceStatus.textContent = text;
  }
  if (type === "video") {
    videoStatus.textContent = text;
  }
  if (type === "screen") {
    screenStatus.textContent = text;
  }
};

const updateFeedback = (message) => {
  callFeedback.textContent = message;
};

voiceBtn.addEventListener("click", () => {
  toggleStatus("voice", true, "Listening");
  updateFeedback("Voice chat engaged. Myra is ready for your commands.");
});

videoBtn.addEventListener("click", () => {
  toggleStatus("video", true, "Connecting");
  updateFeedback("Video call starting. Myra is preparing the visual feed.");
});

voiceToggle.addEventListener("click", () => {
  const active = voiceStatus.textContent !== "Listening";
  toggleStatus("voice", active, active ? "Listening" : "Offline");
  updateFeedback(
    active ? "Voice channel open. Myra is actively listening." : "Voice channel closed."
  );
});

videoToggle.addEventListener("click", () => {
  const active = videoStatus.textContent !== "Live";
  toggleStatus("video", active, active ? "Live" : "Idle");
  updateFeedback(
    active ? "Video stream live. You can start screen sharing." : "Video stream ended."
  );
});

screenToggle.addEventListener("change", (event) => {
  const active = event.target.checked;
  toggleStatus("screen", active, active ? "Sharing" : "Disabled");
  updateFeedback(
    active
      ? "Screen sharing enabled. Myra can guide you on-screen."
      : "Screen sharing disabled."
  );
});

fileUpload.addEventListener("change", (event) => {
  const fileName = event.target.files[0]?.name;
  if (fileName) {
    fileStatus.textContent = `Uploaded ${fileName}. Myra is ready to review it.`;
  } else {
    fileStatus.textContent = "";
  }
});
