let IS_PROD = true;
const server = IS_PROD ?
    "https://building-a-video-conferencing-2.onrender.com" :

    "http://localhost:8000"


export default server;